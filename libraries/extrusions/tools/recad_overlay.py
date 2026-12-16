"""Read a maker's raster drawing in mm, and lay a re-CAD over it.

    python3 recad_overlay.py grid    <drawing.png> <W> <H> [--crop x0 y0 x1 y1] [--out grid.png]
        finds the solid profile (dark fill), prints px/mm in x and y, and writes the drawing enlarged with a mm grid
        whose origin is the envelope centre: read undimensioned features straight off it in mm.
    python3 recad_overlay.py overlay <recad/<id>.json> <drawing.png> [--crop ...] [--out overlay.png] [--save]
        rasterises the compiled section onto the drawing's profile box and reports the mismatch:
        reports the mismatch beyond TOL_MM of our outline as a share of our area (the shape error; mismatch inside the
        band is the maker's line weight) and the 99th-percentile distance of any mismatch from our outline.
        Picture: grey = both, blue = maker only, red = ours only.
        --save writes those numbers and the sketch hash into the file's compiled.checks.overlay.

Needs numpy, scipy, Pillow (all in the geometry venv). The drawing must show the profile as a dark solid fill (most
maker sheets do); thin dimension and leader lines are removed by a morphological opening, white dimension lines drawn
across the fill are healed by a closing first. Raw drawings stay outside the repository.
"""
import json
import sys

import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage as ndi

UP = 4   # work at 4x for sub-pixel edges
TOL_MM = 0.5   # a maker's line weight on a 5-6 px/mm drawing is about 0.2-0.3 mm: mismatch inside this band is ink, not shape


def _args(argv):
    crop, out, rest, i = None, None, [], 0
    while i < len(argv):
        if argv[i] == "--crop":
            crop = tuple(int(v) for v in argv[i + 1:i + 5]); i += 5
        elif argv[i] == "--out":
            out = argv[i + 1]; i += 2
        else:
            rest.append(argv[i]); i += 1
    return rest, crop, out


def load(path, crop):
    im = Image.open(path).convert("L")
    if crop:
        im = im.crop(crop)
    return im.resize((im.width * UP, im.height * UP), Image.BICUBIC)


def profile_mask(g, close_px=2, open_px=3):
    """Dark solid fill of the profile: threshold, heal white lines across it, drop thin dark lines, keep the largest part."""
    b = np.asarray(g) < 128
    disk = lambda r: (lambda y, x: x * x + y * y <= r * r)(*np.ogrid[-r:r + 1, -r:r + 1])
    if close_px:
        b = ndi.binary_closing(b, disk(close_px * UP))
    b = ndi.binary_opening(b, disk(open_px * UP))
    lab, n = ndi.label(b)
    if not n:
        raise SystemExit("no dark profile found: is the profile drawn as a solid fill?")
    big = 1 + int(np.argmax(ndi.sum(b, lab, range(1, n + 1))))
    m = lab == big
    ys, xs = np.nonzero(m)
    return m, (xs.min(), ys.min(), xs.max() + 1, ys.max() + 1)


def grid(path, W, H, crop=None, out=None):
    g = load(path, crop)
    m, (x0, y0, x1, y1) = profile_mask(g)
    sx, sy = (x1 - x0) / W, (y1 - y0) / H
    print(f"profile box {x0 / UP:.1f},{y0 / UP:.1f} .. {x1 / UP:.1f},{y1 / UP:.1f} px; px/mm x {sx / UP:.3f}, y {sy / UP:.3f}"
          f" (ratio {sx / sy:.4f}: more than 1 % off 1 means the picture is stretched, scale x and y apart)")
    cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    im = g.convert("RGB")
    d = ImageDraw.Draw(im)
    font = ImageFont.load_default(size=13 * UP)
    for k in range(-int(W), int(W) + 1):
        col = (255, 0, 0) if k % 5 == 0 else (255, 190, 190)
        X = cx + k * sx
        d.line([(X, 0), (X, im.height)], fill=col, width=2 if k % 10 == 0 else 1)
        if k % 5 == 0:
            d.text((X, 4), str(k), fill=(200, 0, 0), font=font, anchor="mt")   # label centred on its line
    for k in range(-int(H), int(H) + 1):
        col = (0, 0, 255) if k % 5 == 0 else (190, 190, 255)
        Y = cy - k * sy
        d.line([(0, Y), (im.width, Y)], fill=col, width=2 if k % 10 == 0 else 1)
        if k % 5 == 0:
            d.text((4, Y), str(k), fill=(0, 0, 200), font=font, anchor="lm")
    im.resize((im.width // 2, im.height // 2), Image.LANCZOS).save(out or "grid.png")
    return sx / UP, sy / UP


def overlay(recad_path, path, crop=None, out=None, save=False):
    doc = json.load(open(recad_path))
    c = doc["compiled"]
    g = load(path, crop)
    m, (x0, y0, x1, y1) = profile_mask(g)
    xs = [p[0] for p in c["outer"]]; ys = [p[1] for p in c["outer"]]
    W, H = max(xs) - min(xs), max(ys) - min(ys)
    sx, sy = (x1 - x0) / W, (y1 - y0) / H
    T = lambda x, y: (x0 + (x - min(xs)) * sx, y1 - (y - min(ys)) * sy)
    ours = Image.new("1", g.size, 0)
    d = ImageDraw.Draw(ours)
    d.polygon([T(x, y) for x, y in c["outer"]], fill=1)
    for h in c["holes"]:
        if isinstance(h, dict):
            cx, cy, dd = h["circle"]
            (X, Y), r = T(cx, cy), dd / 2
            d.ellipse([X - r * sx, Y - r * sy, X + r * sx, Y + r * sy], fill=0)
        else:
            d.polygon([T(x, y) for x, y in h], fill=0)
    o = np.asarray(ours, dtype=bool)
    mo, om = (m & ~o).sum(), (o & ~m).sum()
    edge = o ^ ndi.binary_erosion(o)
    dist = ndi.distance_transform_edt(~edge) / ((sx + sy) / 2)            # mm from our outline
    bad = (m ^ o) & (dist > TOL_MM)
    dev = dist[m ^ o]
    res = {"xor": round(float((mo + om) / o.sum()), 4), "xor_beyond_tol": round(float(bad.sum() / o.sum()), 4),
           "tol_mm": TOL_MM, "dev_p99_mm": round(float(np.percentile(dev, 99)) if dev.size else 0.0, 2),
           "maker_over_ours": round(float(m.sum() / o.sum()), 4), "px_per_mm": round(float(sx / UP), 2), "hash": c["hash"]}
    print(f"{doc['id']}: mismatch beyond {TOL_MM} mm = {res['xor_beyond_tol']:.1%} of our area (all mismatch {res['xor']:.1%}, "
          f"line weight included); 99 % of mismatch within {res['dev_p99_mm']} mm; maker fill / ours {res['maker_over_ours']:.3f}; "
          f"{res['px_per_mm']} px/mm")
    rgb = np.full(m.shape + (3,), 255, np.uint8)
    rgb[m & o] = (170, 170, 170)
    rgb[m & ~o] = (30, 90, 230)
    rgb[o & ~m] = (230, 40, 40)
    img = Image.fromarray(rgb)
    img = img.resize((img.width // 2, img.height // 2), Image.LANCZOS)
    img.save(out or "overlay.png")
    if save:
        doc["compiled"]["checks"]["overlay"] = res
        json.dump(doc, open(recad_path, "w"), indent=1)
        open(recad_path, "a").write("\n")
    return res


if __name__ == "__main__":
    rest, crop, out = _args(sys.argv[1:])
    if rest and rest[0] == "grid":
        grid(rest[1], float(rest[2]), float(rest[3]), crop, out)
    elif rest and rest[0] == "overlay":
        overlay(rest[1], rest[2], crop, out, "--save" in rest)
    else:
        print(__doc__)
