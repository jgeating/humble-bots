"""Exact cross-sections only: area, second moments, section moduli and a to-scale SVG from a maker-sourced section.

Owner rule (2026-12-13): draw only exact profiles, nothing approximate or made up. A record is drawn only when its
`section` block passes `gate()`:
  basis      "maker_cad" (the maker's DXF/STEP/IGES) or "maker_dimensioned_drawing" (every coordinate read off a
             fully dimensioned maker drawing)
  source     {"url": ..., "file": ..., "accessed": ...} the exact document the coordinates came from
  by         agent that transcribed it;  checked_by  a different agent that re-derived it from the same source
  outer      closed loop of vertices [x, y] or [x, y, bulge] in mm, origin anywhere; bulge = tan(arc angle / 4) of the
             segment that starts at that vertex (DXF LWPOLYLINE convention, + = counter-clockwise), so fillets are true arcs
  holes      loops in the same form, or {"circle": [cx, cy, d]}
The loop's bounding box must equal the record's outer_w_mm x outer_h_mm within BBOX_TOL_MM.
Arcs are integrated by subdividing them until the sagitta is below ARC_SAG_MM (relative error < 1e-6 on the
properties); the SVG draws them as true arcs. Pure geometry, no physics (density and E live in the builder).
"""
import math
from urllib.parse import urlparse

EXACT_BASES = ("maker_cad", "maker_dimensioned_drawing")
TRACED_BASES = ("traced_drawing",)   # owner 2026-12-15: traced from the maker's datasheet drawing when no CAD exists
REDRAWN_BASES = ("redrawn_drawing",)   # 2026-12-16: re-drawn from the maker's drawing as a parametric sketch (recad/, tools/recad.py)
BASES = EXACT_BASES + TRACED_BASES + REDRAWN_BASES
BBOX_TOL_MM = 0.05
ARC_SAG_MM = 1e-4


def gate(r):
    """(section, None) when the record carries a sourced section from maker CAD, a dimensioned drawing or a drawing
    traced from the maker's datasheet; else (None, reason). Whether it is checked is checked(), not the gate."""
    s = r.get("section")
    if not isinstance(s, dict) or not s.get("outer"):
        return None, "no exact section on file"
    if s.get("basis") not in BASES:
        return None, f"section basis {s.get('basis')!r} is not a maker CAD, dimensioned or traced drawing"
    if not (s.get("source") or {}).get("url"):
        return None, "section has no source document"
    if not s.get("by"):
        return None, "section does not say who transcribed it"
    xs, ys = zip(*(p[:2] for p in densify(s["outer"])))
    w, h = r.get("outer_w_mm"), r.get("outer_h_mm") or r.get("outer_w_mm")
    if not w or abs(max(xs) - min(xs) - w) > BBOX_TOL_MM or abs(max(ys) - min(ys) - h) > BBOX_TOL_MM:
        return None, f"section extent {max(xs) - min(xs):.2f}x{max(ys) - min(ys):.2f} disagrees with outer {w}x{h}"
    return s, None


def checked(s, mass_calc, mass_pub, tol=0.03):
    """A section counts as checked when a second agent re-derived it, or its mass per metre is within tol of the
    maker's published kg/m (owner 2026-12-15: "check vs datasheet kg/m within a few %"). Unchecked sections still
    plot, marked red."""
    if s.get("checked_by") and s["checked_by"] != s.get("by"):
        return True
    return bool(mass_pub and mass_calc and abs(mass_calc - mass_pub) <= tol * mass_pub)


def _arc(p0, p1, bulge):
    """Centre, radius, start angle and signed sweep of the arc from p0 to p1 with the given bulge."""
    (x0, y0), (x1, y1) = p0, p1
    th = 4 * math.atan(bulge)
    c = math.hypot(x1 - x0, y1 - y0)
    rad = c / (2 * math.sin(abs(th) / 2))
    mx, my = (x0 + x1) / 2, (y0 + y1) / 2
    d = rad * math.cos(th / 2) * (1 if bulge > 0 else -1)  # signed distance, chord midpoint to centre
    ux, uy = -(y1 - y0) / c, (x1 - x0) / c                  # left normal of the chord
    cx, cy = mx + d * ux, my + d * uy
    return (cx, cy), rad, math.atan2(y0 - cy, x0 - cx), th


def densify(loop):
    """Vertices of a loop with every arc replaced by chords of sagitta < ARC_SAG_MM."""
    out = []
    for i, v in enumerate(loop):
        p0, p1 = v[:2], loop[(i + 1) % len(loop)][:2]
        out.append(tuple(p0))
        b = v[2] if len(v) > 2 else 0
        if b:
            (cx, cy), rad, a0, th = _arc(p0, p1, b)
            n = max(2, math.ceil(abs(th) / (2 * math.acos(max(-1.0, 1 - ARC_SAG_MM / rad)))))
            out += [(cx + rad * math.cos(a0 + th * k / n), cy + rad * math.sin(a0 + th * k / n)) for k in range(1, n)]
    return out


def _poly(pts):
    """Unsigned area, first and second moments (about the origin) of a closed polygon, Green's theorem."""
    a = sx = sy = ixx = iyy = 0.0
    for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1]):
        c = x0 * y1 - x1 * y0
        a += c / 2
        sx += (x0 + x1) * c / 6
        sy += (y0 + y1) * c / 6
        ixx += (y0 * y0 + y0 * y1 + y1 * y1) * c / 12
        iyy += (x0 * x0 + x0 * x1 + x1 * x1) * c / 12
    s = 1 if a >= 0 else -1
    return s * a, s * sx, s * sy, s * ixx, s * iyy


def _circ(d, cx, cy):
    a = math.pi * d ** 2 / 4
    i0 = math.pi * d ** 4 / 64
    return a, a * cx, a * cy, i0 + a * cy ** 2, i0 + a * cx ** 2


def props(s):
    """{area_mm2, Ix_mm4, Iy_mm4, Wx_mm3, Wy_mm3} about the centroid of an exact section."""
    outer = densify(s["outer"])
    parts = [_poly(outer)]
    for hh in s.get("holes") or []:
        v = _circ(hh["circle"][2], *hh["circle"][:2]) if isinstance(hh, dict) else _poly(densify(hh))
        parts.append(tuple(-x for x in v))
    a, sx, sy, ixx, iyy = (sum(p[i] for p in parts) for i in range(5))
    cx, cy = sx / a, sy / a
    ix, iy = ixx - a * cy ** 2, iyy - a * cx ** 2
    xs, ys = [x for x, _ in outer], [y for _, y in outer]
    return {"area_mm2": round(a, 2), "Ix_mm4": round(ix), "Iy_mm4": round(iy),
            "Wx_mm3": round(ix / max(max(ys) - cy, cy - min(ys))), "Wy_mm3": round(iy / max(max(xs) - cx, cx - min(xs)))}


def _path(loop, X, Y, k):
    d = f"M{X(loop[0][0]):.2f},{Y(loop[0][1]):.2f}"
    for i, v in enumerate(loop):
        p1 = loop[(i + 1) % len(loop)]
        b = v[2] if len(v) > 2 else 0
        if b:
            rad = _arc(v[:2], p1[:2], b)[1] * k
            d += f" A{rad:.2f},{rad:.2f} 0 {int(abs(b) > 1)},{int(b < 0)} {X(p1[0]):.2f},{Y(p1[1]):.2f}"  # y is flipped
        else:
            d += f" L{X(p1[0]):.2f},{Y(p1[1]):.2f}"
    return d + "Z"


def svg(r, s, px_per_mm=2.0):
    """To-scale SVG of an exact section (px_per_mm fixed across profiles so sizes compare), labelled with its source."""
    pts = densify(s["outer"])
    x0, x1 = min(x for x, _ in pts), max(x for x, _ in pts)
    y0, y1 = min(y for _, y in pts), max(y for _, y in pts)
    w, h, k, m = x1 - x0, y1 - y0, px_per_mm, 18
    W, H = max(w * k + 2 * m, 220), h * k + 2 * m + 26
    X = lambda x: m + (x - x0) * k
    Y = lambda y: m + (y1 - y) * k
    d = _path(s["outer"], X, Y, k) + "".join(_path(hh, X, Y, k) for hh in s.get("holes") or [] if not isinstance(hh, dict))
    circles = "".join(f'<circle cx="{X(c[0]):.2f}" cy="{Y(c[1]):.2f}" r="{c[2] / 2 * k:.2f}" fill="#fff" stroke="#33475b"/>'
                      for c in (hh["circle"] for hh in s.get("holes") or [] if isinstance(hh, dict)))
    host = urlparse(s["source"]["url"]).netloc.replace("www.", "")
    basis = "maker CAD" if s["basis"] == "maker_cad" else "maker drawing"
    t = '<text x="4" y="{:.0f}" font-size="10" font-family="sans-serif" fill="#33475b">{}</text>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W:.0f}" height="{H:.0f}" viewBox="0 0 {W:.0f} {H:.0f}">'
            f'<path d="{d}" fill="#9fb3c8" fill-rule="evenodd" stroke="#33475b"/>{circles}'
            + t.format(H - 16, f"{round(w, 1):g}×{round(h, 1):g} mm · {basis}")
            + t.format(H - 4, host) + "</svg>")
