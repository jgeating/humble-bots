"""P-Q curves from vector PDF charts whose frame is drawn as grid lines and whose tick labels may be outlined glyphs.

Extends pq_vector.py (which needs a rectangle frame and real text labels) to the common datasheet layouts:
  - frame and grid = axis-aligned line segments (dashed grids are merged), any number of charts per page;
  - tick labels = page text when the PDF has it, else OCR (RapidOCR) of the page rendered at 300 dpi, and when that runs
    labels together, each label cut out and read alone (blob_words); each label is pinned to the grid line it sits on,
    so the axis map is exact up to the label value;
  - curves = stroked or thin filled non-axis-aligned subpaths inside the frame (polylines or Beziers), point markers
    dropped, pieces joined to the nearest chain end of the same colour.
Units come from the chart's own axis titles (upright text or OCR); else the caller picks them from the table ratio.

charts(page, ocr=None) -> [{"rect", "fx", "fy", "xunit", "yunit", "label_src", "curves": [[(q, p), ...]]}]
No table value is used to build the axis map; tables only pick the curve and gate it (pick()).
Used by pq_fill.py. Checked 2026-12-16 on Xinruilian, Qualtek, Delta, Jamicon, Comair, Same Sky, Sunon sheets.
"""
import re

import pymupdf

import pq_vector as P

QU = {"m3/min": 60.0, "CFM": 1.699011, "m3/h": 1.0, "l/min": 0.06, "l/s": 3.6}
PU = {"Pa": 1.0, "mmH2O": 9.80665, "inH2O": 249.0889, "kPa": 1000.0}
NUMRE = re.compile(r"^-?\d+(\.\d+)?$")


def num(t):
    t = t.strip().replace(" ", "").replace("O", "0").replace("o", "0").replace("l", "1").replace("I", "1")
    t = t.strip("-–—_~|").rstrip(".").lstrip("+")
    if re.fullmatch(r"\d{1,3},\d{3}", t):
        t = t.replace(",", "")
    t = t.replace(",", ".")
    return float(t) if NUMRE.match(t) else None


def xunit(t):
    t = (t or "").upper().replace(" ", "").replace("³", "3").replace("^", "")
    if "CFM" in t or "FT3/MIN" in t:
        return "CFM"
    if "M3/MIN" in t or "M3MIN" in t or "CMM" in t:
        return "m3/min"
    if "M3/H" in t or "M3H" in t or "CMH" in t:
        return "m3/h"
    if "L/MIN" in t or "LPM" in t:
        return "l/min"
    if "L/S" in t:
        return "l/s"
    return None


def yunit(t):
    t = (t or "").upper().replace(" ", "").replace("₂", "2")
    if "MMH2" in t or "MMAQ" in t or "MM-H2" in t or "MMWG" in t or "MMWATER" in t:
        return "mmH2O"
    if "INCHH2" in t or "INH2" in t or "INCH-H2" in t or "INCHAQ" in t or "INWG" in t or "INCHWATER" in t or '"H2O' in t:
        return "inH2O"
    if "KPA" in t:
        return "kPa"
    if "(PA)" in t or t.endswith("PA") or "[PA]" in t or "PA)" in t:
        return "Pa"
    return None


# ---------- line segments, grids, frames ----------

def _segments(draws, tol=0.3):
    """Axis-aligned segments: H [(y, x0, x1)], V [(x, y0, y1)] from lines, rectangle edges and hairline fills."""
    H, V = [], []
    for dr in draws:
        for it in dr["items"]:
            if it[0] == "l" and dr["type"] in ("s", "fs"):   # filled 'l' paths are glyph outlines, not lines
                a, b = it[1], it[2]
                if abs(a.y - b.y) < tol and abs(a.x - b.x) > tol:
                    H.append((round((a.y + b.y) / 2, 1), min(a.x, b.x), max(a.x, b.x)))
                elif abs(a.x - b.x) < tol and abs(a.y - b.y) > tol:
                    V.append((round((a.x + b.x) / 2, 1), min(a.y, b.y), max(a.y, b.y)))
            elif it[0] == "re":
                R = it[1]
                if R.height < 1.5 and R.width > 3:
                    H.append((round((R.y0 + R.y1) / 2, 1), R.x0, R.x1))
                elif R.width < 1.5 and R.height > 3:
                    V.append((round((R.x0 + R.x1) / 2, 1), R.y0, R.y1))
                elif R.width > 3 and R.height > 3:   # stroked frame or filled plot background
                    H += [(R.y0, R.x0, R.x1), (R.y1, R.x0, R.x1)]
                    V += [(R.x0, R.y0, R.y1), (R.x1, R.y0, R.y1)]
    return _merge(H), _merge(V)


def _merge(segs, ctol=0.6, gap=14):
    """Collinear pieces (dashes) -> lines [(c, a, b)]; pieces closer than gap pt join."""
    out = []
    for c, a, b in sorted(segs):
        for L in out[::-1][:40]:
            if abs(L[0] - c) <= ctol and a <= L[2] + gap and b >= L[1] - gap:
                L[1], L[2] = min(L[1], a), max(L[2], b); break
        else:
            out.append([c, a, b])
    return [tuple(L) for L in out]


def frames(page, H, V, wmin=50, wmax=450, ttol=2.5, over=15):
    """Plot boxes: horizontal lines sharing their ends (ticks may overhang by up to `over` pt) closed by vertical lines
    at both ends; stacked charts with the same width are split where no vertical line joins two horizontals."""
    cands = sorted({(round(a), round(b)) for _, a, b in H if wmin <= b - a <= wmax})
    out = []
    for a, b in cands:
        ys = sorted({y for y, a2, b2 in H if a - over <= a2 <= a + ttol and b - ttol <= b2 <= b + over})
        if len(ys) < 2:
            continue
        edge = lambda x0, ya, yb: any(abs(x - x0) <= ttol and c0 <= ya + ttol and c1 >= yb - ttol for x, c0, c1 in V)
        groups = [[ys[0]]]
        for y in ys[1:]:
            if edge(a, groups[-1][-1], y) and edge(b, groups[-1][-1], y):
                groups[-1].append(y)
            else:
                groups.append([y])
        for g in groups:
            if len(g) < 2 or not 40 <= g[-1] - g[0] <= wmax:
                continue
            y0, y1 = g[0], g[-1]
            vx = sorted({round(x, 1) for x, c0, c1 in V if a - ttol <= x <= b + ttol and y0 - over <= c0 <= y0 + ttol
                         and y1 - ttol <= c1 <= y1 + over})
            if len(vx) < 2:
                continue
            R = pymupdf.Rect(vx[0], y0, vx[-1], y1)
            if any(abs(R.x0 - o["rect"].x0) < 2 and abs(R.y0 - o["rect"].y0) < 2 and abs(R.x1 - o["rect"].x1) < 2
                   and abs(R.y1 - o["rect"].y1) < 2 for o in out):
                continue
            out.append({"rect": R, "gx": vx, "gy": g})
    return out


# ---------- tick labels ----------

def _ocr_words(page, clip, ocr, dpi=300):
    """[(x0, y0, x1, y1, text)] in PDF points, read by OCR from the page rendered at dpi (upright and rotated text)."""
    import numpy as np
    import cv2
    pix = page.get_pixmap(dpi=dpi, clip=clip, colorspace=pymupdf.csGRAY)
    g = np.frombuffer(pix.samples, np.uint8).reshape(pix.h, pix.w).copy()
    g = cv2.copyMakeBorder(g, 16, 16, 16, 16, cv2.BORDER_CONSTANT, value=255)
    s = 72.0 / dpi
    out = []
    for rot in (0,):   # upright only: rotated axis titles give way to the table-ratio unit pick (pq_fill.unit_for)
        img = g if rot == 0 else cv2.rotate(g, cv2.ROTATE_90_CLOCKWISE)
        r = ocr(cv2.cvtColor(img, cv2.COLOR_GRAY2BGR), use_det=True, use_cls=False, use_rec=True)
        if r is None or r.boxes is None:
            continue
        Hh = g.shape[0]
        for b, t in zip(r.boxes, r.txts):
            b = np.asarray(b, float)
            if rot == 90:
                b = np.stack([b[:, 1], Hh - 1 - b[:, 0]], 1)
            x0, y0 = b.min(0) - 16; x1, y1 = b.max(0) - 16
            w = (clip.x0 + x0 * s, clip.y0 + y0 * s, clip.x0 + x1 * s, clip.y0 + y1 * s, t, rot)
            if rot == 0 or num(t) is None:   # rotated pass: keep only axis titles, not numbers read sideways
                out += _split(w)
    return out


def _split(w):
    """'0 3 6 9' -> one word per number, box cut by character position; '6 (CFM)' -> number + rest."""
    t = w[4].strip()
    toks = [(m.start(), m.group()) for m in re.finditer(r"\S+", t)]
    if len(toks) < 2:
        return [w[:5]]
    n = len(t); x0, x1 = w[0], w[2]
    return [(x0 + (x1 - x0) * st / n, w[1], x0 + (x1 - x0) * (st + len(x)) / n, w[3], x) for st, x in toks]


def _bands(v, gap):
    """Runs of True in v separated by at least gap False entries -> [(start, end)]."""
    import numpy as np
    idx = np.flatnonzero(v)
    if not len(idx):
        return []
    br = np.flatnonzero(np.diff(idx) > gap)
    return list(zip(np.r_[idx[0], idx[br + 1]].tolist(), np.r_[idx[br], idx[-1]].tolist()))


def _rec(g, ocr, x0, y0, x1, y1):
    """Recognise one label blob alone (no detection), scaled to the recogniser's text height."""
    import cv2
    c = g[max(0, y0):y1, max(0, x0):x1]
    if c.size == 0:
        return None
    f = 40.0 / max(c.shape[0], 1)
    c = cv2.resize(c, None, fx=f, fy=f, interpolation=cv2.INTER_AREA if f < 1 else cv2.INTER_CUBIC)
    c = cv2.copyMakeBorder(c, 10, 10, 10, 10, cv2.BORDER_CONSTANT, value=255)
    r = ocr(cv2.cvtColor(c, cv2.COLOR_GRAY2BGR), use_det=False, use_cls=False, use_rec=True)
    return r.txts[0] if r is not None and r.txts else None


def blob_words(page, R, ocr, dpi=300):
    """Tick labels read one at a time: the column of ink nearest the box on its left is cut into labels at white rows,
    the first row of ink below the box into labels at white columns; each label is recognised alone. For thin or
    light stroked glyphs (CAD plots) where whole-strip OCR runs neighbouring labels together."""
    import numpy as np
    clip = pymupdf.Rect(R.x0 - 80, R.y0 - 12, R.x1 + 20, R.y1 + 45) & page.rect
    pix = page.get_pixmap(dpi=dpi, clip=clip, colorspace=pymupdf.csGRAY)
    g = np.frombuffer(pix.samples, np.uint8).reshape(pix.h, pix.w).copy()
    ink = g < 225
    s = 72.0 / dpi
    X0, Y0, X1, Y1 = [int(round(v)) for v in ((R.x0 - clip.x0) / s, (R.y0 - clip.y0) / s, (R.x1 - clip.x0) / s, (R.y1 - clip.y0) / s)]
    pt = lambda v: int(round(v / s))
    back = lambda x0, y0, x1, y1, t: (clip.x0 + x0 * s, clip.y0 + y0 * s, clip.x0 + x1 * s, clip.y0 + y1 * s, t)
    out = []
    xb = X0 - pt(1.5)
    for c, d in sorted(_bands(ink[Y0:Y1 + 1, :xb].any(0), pt(2.5)), reverse=True):   # columns, nearest the box first
        if d - c < pt(2.5):
            continue
        ya = max(0, Y0 - pt(8)); col = ink[ya:Y1 + pt(8), c:d + 1]
        got = []
        for a, b in _bands(col.any(1), pt(1.0)):
            if pt(2.5) <= b - a <= pt(14):
                t = _rec(g, ocr, c - pt(1), ya + a - pt(1), d + pt(1.5), ya + b + pt(1.5))
                if t and num(t) is not None:
                    got.append(back(c, ya + a, d, ya + b, t))
        if len(got) >= 3:
            out += got; break
    ya = Y1 + pt(1.5); strip = ink[ya:ya + pt(40), max(0, X0 - pt(15)):X1 + pt(15)]
    for a, b in _bands(strip.any(1), pt(1.0)):   # rows, nearest the box first
        if b - a < pt(2.5):
            continue
        got = []
        for c, d in _bands(strip[a:b + 1].any(0), max(pt(2.5), int(0.5 * (b - a)))):
            x = max(0, X0 - pt(15)) + c
            t = _rec(g, ocr, x - pt(1), ya + a - pt(1), x + (d - c) + pt(1.5), ya + b + pt(1.5))
            if t and num(t) is not None:
                got.append(back(x, ya + a, x + d - c, ya + b, t))
        if len(got) >= 3:
            out += got; break
    return out


def words_near(page, R, ocr=None, pad=(70, 30, 70, 40)):
    """Words around one plot box: the PDF's own text if it has numbers there, else OCR. -> (words, source)."""
    clip = pymupdf.Rect(R.x0 - pad[0], R.y0 - pad[1], R.x1 + pad[2], R.y1 + pad[3]) & page.rect
    ws = [w[:5] for w in page.get_text("words") if pymupdf.Rect(w[:4]).intersects(clip)]
    if sum(1 for w in ws if num(w[4]) is not None) >= 6:
        return ws, "text"
    if ocr is None:
        return ws, "none"
    return _ocr_words(page, clip, ocr), "ocr"


def _pin_fit(labels, grid, e0, e1):
    """labels [(value, coord)] -> (a, b) with value = a + b * coord. Each label is pinned to the nearest grid line
    (or frame edge) within 45 % of the grid pitch; the worst label is dropped while the fit is poor (OCR misreads)."""
    lines = sorted(set(list(grid) + [e0, e1]))
    pitch = min((b - a for a, b in zip(lines, lines[1:]) if b - a > 1), default=abs(e1 - e0))
    pts = []
    for v, c in labels:
        g = min(lines, key=lambda L: abs(L - c))
        pts.append((v, g if abs(g - c) < 0.45 * pitch else c))
    pts = sorted(set(pts))
    while len(pts) >= 3:
        f = P._fit1(pts)
        if f:
            return f, len(pts)
        a, b = _lsq(pts)
        pts.remove(max(pts, key=lambda p: abs(a + b * p[1] - p[0])))
    return None, 0


def _lsq(pts):
    n = len(pts); sx = sum(c for _, c in pts); sy = sum(v for v, _ in pts)
    sxx = sum(c * c for _, c in pts); sxy = sum(c * v for v, c in pts)
    den = n * sxx - sx * sx or 1e-9
    b = (n * sxy - sx * sy) / den
    return (sy - b * sx) / n, b


def axes(R, gx, gy, words):
    """x and y axis maps from the label row nearest below the box and the label column nearest left of it."""
    nums = [(num(w[4]), w) for w in words if num(w[4]) is not None]
    xw = [(v, w) for v, w in nums if w[1] > R.y1 - 1.5 and (w[1] + w[3]) / 2 < R.y1 + 22 and R.x0 - 12 < (w[0] + w[2]) / 2 < R.x1 + 12
          and w[2] > R.x0 + 1]   # not the y label at the origin
    yw = [(v, w) for v, w in nums if R.x0 - 45 < w[2] <= R.x0 + 3 and R.y0 - 9 < (w[1] + w[3]) / 2 < R.y1 + 9
          and w[1] < R.y1 - 1]   # not the x label at the origin
    if xw:
        near = min((w[1] + w[3]) / 2 for _, w in xw)
        xw = [(v, w) for v, w in xw if (w[1] + w[3]) / 2 < near + 4]
    if yw:
        near = max(w[2] for _, w in yw)
        yw = [(v, w) for v, w in yw if w[2] > near - 6]
    fx, nx = _pin_fit([(v, (w[0] + w[2]) / 2) for v, w in xw], gx, R.x0, R.x1)
    fy, ny = _pin_fit([(v, (w[1] + w[3]) / 2) for v, w in yw], gy, R.y1, R.y0)
    return fx, fy, nx, ny


def units(R, words):
    """Axis titles: the x unit from text below the box, the y unit from text left of it (nearest first)."""
    below = sorted((w for w in words if w[1] > R.y1 - 2 and num(w[4]) is None), key=lambda w: w[1])
    left = sorted((w for w in words if w[2] < R.x0 + 4 and num(w[4]) is None), key=lambda w: -w[2])
    xu = next((xunit(w[4]) for w in below if xunit(w[4])), None)
    yu = next((yunit(w[4]) for w in left if yunit(w[4])), None)
    if not xu:   # titles split over several words: read the joined row
        xu = xunit(" ".join(w[4] for w in below[:8]))
    if not yu:
        yu = yunit(" ".join(w[4] for w in left[:8]))
    return xu, yu


# ---------- curves ----------

def _subpaths(items):
    """Point lists of the connected runs of a drawing's line and Bezier items (a move starts a new run)."""
    runs, cur, last = [], [], None
    for it in items:
        if it[0] not in ("l", "c"):
            continue
        a = it[1]
        if last is not None and abs(a.x - last.x) + abs(a.y - last.y) > 0.05:
            runs.append(cur); cur = []
        if it[0] == "l":
            cur += [(it[1].x, it[1].y), (it[2].x, it[2].y)]; last = it[2]
        else:
            cur += [(it[1].x, it[1].y)] + P._bez(*it[1:5]); last = it[4]
    return [r for r in runs + [cur] if r]


def curves_in(draws, R):
    """Stroked non-axis-aligned paths inside R, joined end to end (same colour), as point lists in PDF points."""
    segs = []
    for dr in draws:
        col = dr.get("color") or dr.get("fill")   # some PDFs draw a curve as a thin filled outline
        if not dr["items"] or not col:
            continue
        if not dr["rect"].intersects(R):
            continue
        for pts in _subpaths(dr["items"]):   # one drawing may hold several curves as separate subpaths
            if len(pts) < 2 or not all(R.x0 - 4 <= x <= R.x1 + 4 and R.y0 - 4 <= y <= R.y1 + 4 for x, y in pts):
                continue
            xs = [x for x, _ in pts]; ys = [y for _, y in pts]
            if max(xs) - min(xs) < 0.5 or max(ys) - min(ys) < 0.5:
                continue
            w, h = max(xs) - min(xs), max(ys) - min(ys)
            if w < 4 and h < 4:   # a data-point marker is a small solid shape; a short piece of a line has no area
                area = abs(sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(pts, pts[1:] + pts[:1]))) / 2
                if area > 0.3 * w * h:
                    continue
            clean = sorted(set((round(x, 2), round(y, 2)) for x, y in pts))   # p is a function of q: order by q
            segs.append((tuple(round(c, 2) for c in col), dr.get("width") or 0, clean))
    chains = []
    for col, w, s in sorted(segs, key=lambda s: s[2][0][0]):
        # pieces meet or overlap a little (outlined strokes, pieces split at grid lines or labels): join each to the
        # nearest chain end of its colour (several same-colour curves run side by side)
        near = [(abs(c[2][-1][0] - s[0][0]) + abs(c[2][-1][1] - s[0][1]), c) for c in chains if c[0] == col
                and c[2][-1][0] - 3 <= s[0][0] <= c[2][-1][0] + 1.5 and abs(c[2][-1][1] - s[0][1]) < 2.5]
        if near:
            c = min(near, key=lambda t: t[0])[1]
            c[2].extend(p for p in s if p[0] > c[2][-1][0])
        else:
            chains.append([col, w, list(s)])
    # leader lines (label to curve) are 1-2 straight pieces; curves span a good part of the box
    return [c[2] for c in chains if len(c[2]) >= 4 and c[2][-1][0] - c[2][0][0] > 0.15 * R.width]


def charts(page, ocr=None):
    draws = page.get_drawings()
    H, V = _segments(draws)
    out = []
    for f in sorted(frames(page, H, V), key=lambda f: f["rect"].width * f["rect"].height):   # inner boxes first
        R = f["rect"]
        if any(R.contains(o["rect"]) and o["curves"] for o in out):   # a panel around a plot already read
            continue
        raw = curves_in(draws, R)
        if not raw:
            continue
        words, src = words_near(page, R, ocr)
        fx, fy, nx, ny = axes(R, f["gx"], f["gy"], words)
        if src == "ocr" and (not fx or not fy or nx < 3 or ny < 3):   # labels run together: read them one by one
            bw = blob_words(page, R, ocr)
            fx2, fy2, nx2, ny2 = axes(R, f["gx"], f["gy"], bw)
            if not fx or nx < 3:
                fx, nx = fx2, nx2
            if not fy or ny < 3:
                fy, ny = fy2, ny2
            src = "ocr-blobs"
        if not fx or not fy or nx < 3 or ny < 3 or fx[1] <= 0 or fy[1] >= 0:
            out.append({"rect": R, "why": f"axis labels: x {nx}, y {ny} ({src})", "curves": []})
            continue
        xu, yu = units(R, words)
        cs = [[(fx[0] + fx[1] * x, fy[0] + fy[1] * y) for x, y in c] for c in raw]
        out.append({"rect": R, "fx": fx, "fy": fy, "xunit": xu, "yunit": yu, "label_src": src, "nx": nx, "ny": ny,
                    "curves": [c for c in cs if P.full(c, eq=0.06, ep=0.08)], "raw": raw})
    # a panel box around a plot box finds the same curves: keep the innermost box that has an axis map
    ok = [c for c in out if c.get("fx")]
    return [c for c in out if not any(o is not c and c["rect"].contains(o["rect"]) and o["rect"] != c["rect"]
                                      and len(o["curves"]) >= len(c["curves"]) for o in ok)]


def pick(curves, q, p, gate=0.10, gate_multi=0.05):
    """(curve, eq, ep) whose ends best match the table's free-air q and shut-off p, both within gate, and clearly better
    than the runner-up (else None: ambiguous). On a chart with several curves the gate tightens to gate_multi: speed
    variants sit 8-20 % apart, so a 10 % gate could take the neighbour of a curve the reader missed."""
    if len({P.ends(c) for c in curves}) > 1:
        gate = min(gate, gate_multi)
    sc = []
    for c in curves:
        p0, q1 = P.ends(c)
        eq, ep = (q1 - q) / q, (p0 - p) / p   # signed: + = the curve end is above the table value
        sc.append((max(abs(eq), abs(ep)), eq, ep, c))
    sc.sort(key=lambda t: t[0])
    if not sc or sc[0][0] > gate:
        return None
    if len(sc) > 1 and sc[1][0] <= gate and sc[1][0] < 2 * sc[0][0] + 0.01 and P.ends(sc[1][3]) != P.ends(sc[0][3]):
        d = abs(P.ends(sc[1][3])[1] - P.ends(sc[0][3])[1]) / q + abs(P.ends(sc[1][3])[0] - P.ends(sc[0][3])[0]) / p
        if d > 0.02:   # two different curves fit about equally well
            return None
    return sc[0][3], sc[0][1], sc[0][2]
