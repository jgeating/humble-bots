"""JLC placement: the rotation/offset correction table, and the CPL-vs-PCB check for bom_lint.

Correction table (JSON, one per project), keyed by KiCad footprint name:
    {"footprints": {"SOT-23": {"rotation": 180, "offset": [0, 0], "source": "..."}, ...},
     "overrides":  {"LED_0603_1608Metric|C2286": {"rotation": 180, ...}}}      # one LCSC part on a footprint
Meaning (the matthewlai/JLCKicadTools convention, also used by kicad-jlcpcb-tools and KiBot):
    CPL rotation = KiCad rotation + rotation            (degrees, CCW seen from the top)
    CPL X/Y      = KiCad X/Y - Rot(CPL rotation) * offset   (mm, Y up as in the CPL)
where offset is where JLC's footprint origin sees KiCad's origin, in JLC's unrotated footprint frame.
Bottom side: only parts with no correction (rotation 0, offset 0) are supported; a corrected part on
the bottom raises, because JLC's bottom-side angle convention has not been verified for this board.

  g-PLACE  every CPL row against a fresh `kicad-cli pcb export pos` (--pos): side, X/Y within 0.05 mm
           and rotation within 0.5 deg after the correction (--rotations).  WARN for a top-side part
           with 3+ pads, or a diode/LED, whose footprint has no table entry.
"""
import csv
import json
import math
import pathlib

POS_TOL, ROT_TOL = 0.05, 0.5


def load_table(path):
    return json.loads(pathlib.Path(path).read_text()) if path else {"footprints": {}, "overrides": {}}


def entry(table, footprint, lcsc=""):
    """The correction for one part: an LCSC override first, then the footprint, else None."""
    return (table.get("overrides", {}).get(f"{footprint}|{lcsc}")
            or table.get("footprints", {}).get(footprint))


def jlc_placement(table, footprint, lcsc, x, y, rot, side):
    """KiCad pos (x, y Y-up, rot, side) -> JLC CPL (x, y, rot)."""
    e = entry(table, footprint, lcsc) or {}
    c = float(e.get("rotation", 0))
    ox, oy = (float(v) for v in e.get("offset", (0, 0)))
    if side.lower() == "bottom" and (c % 360 or ox or oy):
        raise ValueError(f"{footprint}: bottom-side correction not supported (rotation {c}, offset {ox},{oy})")
    r = (rot + c) % 360
    t = math.radians(r)
    return x - (ox * math.cos(t) - oy * math.sin(t)), y - (ox * math.sin(t) + oy * math.cos(t)), r


def read_pos(path):
    """kicad-cli `pcb export pos --format csv --units mm` -> {ref: dict(x, y, rot, side, package)}."""
    out = {}
    with open(path, encoding="utf-8-sig") as f:
        for r in csv.DictReader(f):
            out[r["Ref"].strip('"')] = dict(x=float(r["PosX"]), y=float(r["PosY"]), rot=float(r["Rot"]) % 360,
                                            side=r["Side"].strip('"').lower(), package=r["Package"].strip('"'))
    return out


def _angle_diff(a, b):
    return abs((a - b + 180) % 360 - 180)


def check_placement(lint):
    if not lint.pos:
        return
    lcsc = {ref: row["lcsc"] for row in lint.bom for ref in row["refs"]}
    bad = {"side": [], "xy": [], "rot": [], "missing": []}
    for ref, row in lint.cpl.items():
        p = lint.pos.get(ref)
        if not p:
            bad["missing"].append((ref, "not in the PCB position export"))
            continue
        side = (row.get("Layer") or "").strip().lower()
        if side != p["side"]:
            bad["side"].append((ref, f"CPL side {row.get('Layer')} but the PCB has it on the {p['side']}"))
            continue
        try:
            ex, ey, er = jlc_placement(lint.rotations, p["package"], lcsc.get(ref, ""), p["x"], p["y"], p["rot"], p["side"])
        except ValueError as e:
            bad["rot"].append((ref, str(e)))
            continue
        cx, cy, cr = float(row["Mid X"]), float(row["Mid Y"]), float(row["Rotation"])
        if abs(cx - ex) > POS_TOL or abs(cy - ey) > POS_TOL:
            bad["xy"].append((ref, f"CPL at ({cx:g}, {cy:g}) but the PCB (+ correction) puts it at ({ex:.3f}, {ey:.3f})"))
        if _angle_diff(cr, er) > ROT_TOL:
            e = entry(lint.rotations, p["package"], lcsc.get(ref, "")) or {}
            bad["rot"].append((ref, f"CPL rotation {cr:g} but PCB {p['rot']:g} + correction {e.get('rotation', 0)} "
                                    f"({p['package']}) = {er:g}"))
    for kind, items in bad.items():
        if len(items) > 12:          # e.g. a whole CPL mirrored: one finding, not hundreds
            names = " ".join(r for r, _ in items[:40]) + (" ..." if len(items) > 40 else "")
            lint.add("FAIL", "g-PLACE", f"{len(items)} parts", f"{kind}: {items[0][1]} ({items[0][0]}); all: {names}")
        else:
            for ref, msg in items:
                lint.add("FAIL", "g-PLACE", ref, msg)
    check_coverage(lint, lcsc)


def check_coverage(lint, lcsc):
    if lint.rotations is None:
        return
    pads = lint.pad_counts or {}
    for ref, row in lint.cpl.items():
        p = lint.pos.get(ref)
        if not p or p["side"] != "top" or entry(lint.rotations, p["package"], lcsc.get(ref, "")):
            continue
        if pads.get(ref, 0) >= 3 or ref.startswith("D"):
            lint.add("WARN", "g-PLACE", ref, f"top-side polarised/multi-pin footprint {p['package']} has no JLC "
                     "rotation entry: its CPL angle is KiCad's raw angle")
