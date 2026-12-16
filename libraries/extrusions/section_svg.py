"""House-style drawing of a re-drawn section: hatched fill, thin outline, overall width and height, bore diameter, a
two-line caption that names the maker drawing it was re-drawn from and its check. No maker branding.

    house(r, s, status, px_per_mm=2.0) -> SVG text
Same fixed scale as section.svg (2 px per mm) so sizes still compare across the gallery. Arcs and circles are true arcs.
"""
from urllib.parse import urlparse

from section import _path, densify

INK, FILL, HATCH = "#1f2d3d", "#c9d4e0", "#7f91a6"


def _circle_path(cx, cy, r):
    return f"M{cx - r:.2f},{cy:.2f} a{r:.2f},{r:.2f} 0 1,0 {2 * r:.2f},0 a{r:.2f},{r:.2f} 0 1,0 {-2 * r:.2f},0Z"


def _arrow(x, y, dx, dy):
    """Small filled arrowhead at (x, y) pointing along (dx, dy) (unit, axis-aligned)."""
    a, b = 4.5, 1.8
    px, py = -dy, dx
    return (f'<path d="M{x:.2f},{y:.2f} L{x - a * dx + b * px:.2f},{y - a * dy + b * py:.2f} '
            f'L{x - a * dx - b * px:.2f},{y - a * dy - b * py:.2f}Z" fill="{INK}"/>')


def _num(v):
    return f"{round(v, 2):g}"


def house(r, s, status, px_per_mm=2.0):
    pts = densify(s["outer"])
    x0, x1 = min(x for x, _ in pts), max(x for x, _ in pts)
    y0, y1 = min(y for _, y in pts), max(y for _, y in pts)
    w, h, k = x1 - x0, y1 - y0, px_per_mm
    ml, mt, mr, mb = 10, 10, 30, 24
    cap = 28
    W = max(w * k + ml + mr, 240)
    ox = (W - (w * k + ml + mr)) / 2 + ml          # centre the section when the caption sets the width
    H = mt + h * k + mb + cap
    X = lambda x: ox + (x - x0) * k
    Y = lambda y: mt + (y1 - y) * k
    holes = s.get("holes") or []
    d = _path(s["outer"], X, Y, k)
    d += "".join(_circle_path(X(hh["circle"][0]), Y(hh["circle"][1]), hh["circle"][2] / 2 * k) if isinstance(hh, dict)
                 else _path(hh, X, Y, k) for hh in holes)
    hatch = (f'<pattern id="hh-x45" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
             f'<rect width="5" height="5" fill="{FILL}"/><line x1="0" y1="0" x2="0" y2="5" stroke="{HATCH}" stroke-width="0.7"/></pattern>')
    out = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W:.0f}" height="{H:.0f}" viewBox="0 0 {W:.0f} {H:.0f}" '
           f'font-family="sans-serif" font-size="9" fill="{INK}">', f"<defs>{hatch}</defs>",
           f'<path d="{d}" fill="url(#hh-x45)" fill-rule="evenodd" stroke="{INK}" stroke-width="0.8"/>']
    # overall width, below
    yd = Y(y0) + 12
    out.append(f'<g stroke="{INK}" stroke-width="0.5"><line x1="{X(x0):.2f}" y1="{Y(y0) + 2:.2f}" x2="{X(x0):.2f}" y2="{yd + 3:.2f}"/>'
               f'<line x1="{X(x1):.2f}" y1="{Y(y0) + 2:.2f}" x2="{X(x1):.2f}" y2="{yd + 3:.2f}"/>'
               f'<line x1="{X(x0):.2f}" y1="{yd:.2f}" x2="{X(x1):.2f}" y2="{yd:.2f}"/></g>')
    out += [_arrow(X(x0), yd, -1, 0), _arrow(X(x1), yd, 1, 0),
            f'<text x="{(X(x0) + X(x1)) / 2:.2f}" y="{yd - 2:.2f}" text-anchor="middle">{_num(w)}</text>']
    # overall height, right
    xd = X(x1) + 12
    out.append(f'<g stroke="{INK}" stroke-width="0.5"><line x1="{X(x1) + 2:.2f}" y1="{Y(y1):.2f}" x2="{xd + 3:.2f}" y2="{Y(y1):.2f}"/>'
               f'<line x1="{X(x1) + 2:.2f}" y1="{Y(y0):.2f}" x2="{xd + 3:.2f}" y2="{Y(y0):.2f}"/>'
               f'<line x1="{xd:.2f}" y1="{Y(y1):.2f}" x2="{xd:.2f}" y2="{Y(y0):.2f}"/></g>')
    ym = (Y(y0) + Y(y1)) / 2
    out += [_arrow(xd, Y(y1), 0, -1), _arrow(xd, Y(y0), 0, 1),
            f'<text x="{xd - 2:.2f}" y="{ym:.2f}" text-anchor="middle" transform="rotate(-90 {xd - 2:.2f} {ym:.2f})">{_num(h)}</text>']
    # bore: the largest circular hole
    circ = [hh["circle"] for hh in holes if isinstance(hh, dict)]
    if circ:
        cx, cy, dd = max(circ, key=lambda c: c[2])
        if dd * k > 34:
            out.append(f'<text x="{X(cx):.2f}" y="{Y(cy) + 3:.2f}" text-anchor="middle">Ø{_num(dd)}</text>')
    maker = s.get("maker") or (r.get("supplier") or "").split(" ")[0]
    t = '<text x="4" y="{:.0f}" font-size="10">{}</text>'
    host = urlparse((s.get("source") or {}).get("url") or "").netloc.replace("www.", "")
    out.append(t.format(H - 16, status or f"re-drawn from {maker} drawing"))   # status: calc.pic_label
    out.append(t.format(H - 4, host))   # second line: the source site, as on every other section
    return "".join(out) + "</svg>"
