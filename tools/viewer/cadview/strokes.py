"""Read a sketch back into mm: strokes drawn over a picture -> point sets in view-plane and world mm.

    python -m cadview strokes sketch.png [front.json] [--underlay front.png] [--min-px 40]

sketch.png: best the ink on its own (transparent background), as sketch mode saves it (sketches.py). Each save also
writes <sketch>.pad.json naming the view sidecar and underlay, so for those the view and underlay can be
left out. A flattened image works too when the
underlay is given: strokes are the pixels that differ from it and are saturated or darker than the render.
Writes <sketch>_strokes.json (one entry per connected stroke, grouped by ink colour) and <sketch>_strokes.png
(the strokes numbered on the underlay) so the agent can say "stroke 7, the red loop round J2" without guessing.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage

INKS = {"red": (220, 40, 40), "blue": (40, 80, 220), "green": (40, 160, 60), "black": (20, 20, 20),
        "orange": (240, 140, 30), "purple": (140, 60, 180)}


def ink_name(rgb) -> str:
    return min(INKS, key=lambda k: sum((a - b) ** 2 for a, b in zip(INKS[k], rgb)))


def stroke_mask(sketch: Image.Image, underlay: Image.Image | None) -> np.ndarray:
    a = np.asarray(sketch.convert("RGBA")).astype(int)
    if a[..., 3].min() < 250:                                    # a transparent sketch layer
        return a[..., 3] > 60
    rgb = a[..., :3]
    if underlay is None:
        raise SystemExit("flattened sketch: pass --underlay so strokes can be told from the render")
    u = np.asarray(underlay.convert("RGB").resize(sketch.size)).astype(int)
    diff = np.abs(rgb - u).sum(-1)
    sat = rgb.max(-1) - rgb.min(-1)
    return (diff > 90) & ((sat > 60) | (rgb.sum(-1) < u.sum(-1) - 120))


def from_pad(sketch_p: Path) -> tuple[Path | None, Path | None]:
    """View sidecar and underlay named by the sketchpad's <sketch>.pad.json, if there is one."""
    pad = sketch_p.with_suffix(".pad.json")
    if not pad.exists():
        return None, None
    d = json.loads(pad.read_text())
    own = sketch_p.with_suffix(".underlay.png")              # the sheet's own copy: the picture as drawn over (and moved)
    vj = (sketch_p.parent / d["view_json"]).resolve() if d.get("view_json") else None
    return vj, own if own.exists() else ((sketch_p.parent / d["underlay"]).resolve() if d.get("underlay") else None)


def moves(sketch_p: Path, view: dict) -> list[dict]:
    """Lasso moves in the sketchpad (a region of picture and ink dragged), from <sketch>.pad.json, in mm."""
    pad = sketch_p.with_suffix(".pad.json")
    if not pad.exists():
        return []
    ops = [s for s in json.loads(pad.read_text()).get("strokes", []) if s.get("move")]
    W, H = view["width_px"], view["height_px"]
    scale = view.get("to_scale")
    s = view["px_per_mm"] if scale else 1.0
    cu, cv = view["center_uv_mm"] if scale else (W / 2, H / 2)
    out = []
    for k, op in enumerate(ops, 1):
        P = np.array(op["poly"], float)
        um, vm = cu + (P[:, 0] - W / 2) / s, cv - (P[:, 1] - H / 2) / s
        du, dv = op["dx"] / s, -op["dy"] / s
        m = {"id": k, "from_bbox_uv_mm": [round(float(um.min()), 1), round(float(vm.min()), 1),
                                          round(float(um.max()), 1), round(float(vm.max()), 1)],
             "delta_uv_mm": [round(du, 1), round(dv, 1)]}
        if scale:
            d = du * np.array(view["right"]) + dv * np.array(view["up"])
            m["delta_world_mm"] = np.round(d, 1).tolist()
        out.append(m)
    return out


def run(sketch_p: Path, view_p: Path | None = None, underlay_p: Path | None = None, min_px: int = 40) -> dict:
    pv, pu = from_pad(sketch_p)
    view_p, underlay_p = view_p or pv, underlay_p or pu
    if view_p is None:
        raise SystemExit("give the view's .json sidecar (no sketchpad .pad.json beside this sketch)")
    view = json.loads(view_p.read_text())
    sk = Image.open(sketch_p)
    if sk.size != (view["width_px"], view["height_px"]):
        print(f"warning: sketch is {sk.size[0]}x{sk.size[1]} px, underlay {view['width_px']}x{view['height_px']}: "
              "rescaled, scale is approximate", file=sys.stderr)
        sk = sk.resize((view["width_px"], view["height_px"]))      # the sketch app may have rescaled the canvas
    und = Image.open(underlay_p) if underlay_p else None
    mask = stroke_mask(sk, und)
    lab, n = ndimage.label(ndimage.binary_dilation(mask, iterations=2))
    rgb = np.asarray(sk.convert("RGB")).astype(int)
    W, H = view["width_px"], view["height_px"]
    if view.get("to_scale"):
        s, (cu, cv) = view["px_per_mm"], view["center_uv_mm"]
        u, v, look = (np.array(view[k]) for k in ("right", "up", "look"))
        depth = float(np.dot(view["plane_point_mm"], look))
    else:                                    # a perspective shot: orientation only, positions stay in pixels
        s, cu, cv, u, v, look, depth = 1.0, W / 2, H / 2, None, None, None, 0.0
    out = []
    for i in range(1, n + 1):
        ys, xs = np.nonzero((lab == i) & mask)
        if len(xs) < min_px:
            continue
        um, vm = cu + (xs - W / 2) / s, cv - (ys - H / 2) / s
        step = max(1, len(xs) // 400)
        pts_uv = np.c_[um, vm][::step]
        world = pts_uv[:, :1] * u + pts_uv[:, 1:] * v + depth * look if u is not None else None
        col = rgb[ys, xs].mean(0)
        out.append({"id": len(out) + 1, "ink": ink_name(col), "pixels": int(len(xs)),
                    "bbox_uv_mm": [round(float(um.min()), 1), round(float(vm.min()), 1),
                                   round(float(um.max()), 1), round(float(vm.max()), 1)],
                    "centroid_uv_mm": [round(float(um.mean()), 1), round(float(vm.mean()), 1)],
                    "points_uv_mm": np.round(pts_uv, 1).tolist(), "points_world_mm": np.round(world, 1).tolist() if world is not None else None})
    res = {"sketch": sketch_p.name, "view": view["view"], "to_scale": view["to_scale"], "px_per_mm": view["px_per_mm"],
           "model": view.get("model"),
           "note": ("u = right, v = up on the view plane; depth along the view is unknown (set at the view plane)"
                    if view.get("to_scale") else "perspective shot: u, v are pixels (u from the left edge, v up from the bottom edge), no mm"),
           "strokes": out}
    res["moves"] = moves(sketch_p, view)
    stem = sketch_p.with_suffix("")
    Path(f"{stem}_strokes.json").write_text(json.dumps(res, indent=1))
    base = (und or Image.new("RGB", sk.size, "white")).convert("RGB").resize(sk.size)
    over = Image.alpha_composite(base.convert("RGBA"), sk.convert("RGBA"))
    d = ImageDraw.Draw(over)
    try:
        f = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", max(14, int(3 * s)))
    except OSError:
        f = ImageFont.load_default()
    for st in out:
        x = W / 2 + (st["centroid_uv_mm"][0] - cu) * s
        y = H / 2 - (st["centroid_uv_mm"][1] - cv) * s
        d.text((x, y), str(st["id"]), fill=(0, 0, 0, 255), font=f, stroke_width=3, stroke_fill=(255, 255, 0, 255))
    over.convert("RGB").save(f"{stem}_strokes.png")
    return res



def main(argv=None):
    ap = argparse.ArgumentParser(prog="python -m cadview strokes")
    ap.add_argument("sketch", type=Path)
    ap.add_argument("view", type=Path, nargs="?", help="the view's .json sidecar (default: from <sketch>.pad.json)")
    ap.add_argument("--underlay", type=Path)
    ap.add_argument("--min-px", type=int, default=40)
    a = ap.parse_args(argv)
    r = run(a.sketch, a.view, a.underlay, a.min_px)
    for mv in r.get("moves", []):
        print(f"move {mv['id']:>2} region u {mv['from_bbox_uv_mm'][0]}..{mv['from_bbox_uv_mm'][2]} "
              f"v {mv['from_bbox_uv_mm'][1]}..{mv['from_bbox_uv_mm'][3]} moved by {mv['delta_uv_mm']} (u, v) "
              f"{'world ' + str(mv['delta_world_mm']) if 'delta_world_mm' in mv else 'px'}")
    for st in r["strokes"]:
        print(f"stroke {st['id']:>2} {st['ink']:<6} bbox u {st['bbox_uv_mm'][0]}..{st['bbox_uv_mm'][2]} "
              f"v {st['bbox_uv_mm'][1]}..{st['bbox_uv_mm'][3]} mm")
