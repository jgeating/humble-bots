"""Read P-Q curves from the vector paths of a fan catalogue chart (PyMuPDF).

charts(page) -> [{"rect": [x0,y0,x1,y1], "x": (a,b), "y": (a,b), "curves": [[(q, p), ...], ...]}]
  - chart frame = a stroked/filled rectangle 60-300 pt wide with numeric tick labels below and to the left;
  - axis scale = least-squares fit of tick-label value vs label centre (no assumption that the frame top is a tick);
  - curves = stroked paths fully inside the frame (Bezier sampled), joined end to end, grid lines dropped.
match(curves, q_free, p_shut) -> the curve whose ends agree with the table's free-air and shut-off values.
sample(curve, n) -> [[q, p]] at 0, 1/n .. 1 of the curve's own free-air end (shut-off first, free air last).
Units are the chart's own (whatever its labels say); convert afterwards.
"""
import re

NUM = re.compile(r"^-?\d+(\.\d+)?$")


def _bez(p0, p1, p2, p3, n=10):
    out = []
    for i in range(1, n + 1):
        t = i / n; u = 1 - t
        out.append((u**3*p0.x + 3*u*u*t*p1.x + 3*u*t*t*p2.x + t**3*p3.x,
                     u**3*p0.y + 3*u*u*t*p1.y + 3*u*t*t*p2.y + t**3*p3.y))
    return out


def _fit(pairs):
    """value = a + b * coord; drops a corner '0' label set off the axis (common in catalogues) if that fits better."""
    f = _fit1(pairs)
    if f is None and any(v == 0 for v, _ in pairs):
        f = _fit1([p for p in pairs if p[0] != 0])
    return f


def _fit1(pairs):
    """value = a + b * coord, least squares; needs 3+ labels (2 if that is all)."""
    if len(pairs) < 2:
        return None
    n = len(pairs); sx = sum(c for _, c in pairs); sy = sum(v for v, _ in pairs)
    sxx = sum(c * c for _, c in pairs); sxy = sum(c * v for v, c in pairs)
    den = n * sxx - sx * sx
    if abs(den) < 1e-9:
        return None
    b = (n * sxy - sx * sy) / den; a = (sy - b * sx) / n
    res = max(abs(a + b * c - v) for v, c in pairs)
    span = max(v for v, _ in pairs) - min(v for v, _ in pairs)
    return (a, b) if span > 0 and res < 0.02 * span else None


def _snap(f, labels, e0, e1, tol=0.04):
    """Label centres sit a little off their ticks; the frame edges are exact. When the fitted value at an edge is
    within tol of the label span of a label value, pin that edge to it (both edges pinned -> exact two-point map)."""
    if not f:
        return None
    vals = sorted({v for v, _ in labels}); span = vals[-1] - vals[0]
    pin = []
    for e in (e0, e1):
        v = f[0] + f[1] * e
        near = min(vals, key=lambda u: abs(u - v))
        pin.append(near if abs(near - v) < tol * span else None)
    if pin[0] is not None and pin[1] is not None and pin[0] != pin[1]:
        b = (pin[1] - pin[0]) / (e1 - e0); return (pin[0] - b * e0, b)
    if pin[0] is not None:
        return (pin[0] - f[1] * e0, f[1])
    if pin[1] is not None:
        return (pin[1] - f[1] * e1, f[1])
    return f


def frames(page, wmin=60, wmax=320, hmin=50, hmax=320):
    out = []
    for dr in page.get_drawings():
        for it in dr["items"]:
            if it[0] == "re":
                R = it[1]
                if wmin < R.width < wmax and hmin < R.height < hmax:
                    if not any(abs(R.x0 - o.x0) < 1 and abs(R.y0 - o.y0) < 1 and abs(R.x1 - o.x1) < 1 for o in out):
                        out.append(R)
    return out


def charts(page, words=None):
    words = words or [w for w in page.get_text("words") if NUM.match(w[4].replace(",", ""))]
    draws = page.get_drawings()
    res = []
    for R in frames(page):
        xl = [(float(w[4]), (w[0] + w[2]) / 2) for w in words
              if R.y1 - 1 < (w[1] + w[3]) / 2 < R.y1 + 14 and R.x0 - 10 < (w[0] + w[2]) / 2 < R.x1 + 10]
        yl = [(float(w[4]), (w[1] + w[3]) / 2) for w in words
              if R.x0 - 30 < w[2] <= R.x0 + 2 and R.y0 - 8 < (w[1] + w[3]) / 2 < R.y1 + 8]
        # dual-unit charts (m3/min + CFM below, Pa + inH2O left): keep only the label row / column nearest the frame
        xw = [w for w in words if R.y1 - 1 < (w[1] + w[3]) / 2 < R.y1 + 14 and R.x0 - 10 < (w[0] + w[2]) / 2 < R.x1 + 10]
        if xw:
            near = min((w[1] + w[3]) / 2 for w in xw)
            xl = [(float(w[4]), (w[0] + w[2]) / 2) for w in xw if (w[1] + w[3]) / 2 < near + 3]
        yw = [w for w in words if R.x0 - 30 < w[2] <= R.x0 + 2 and R.y0 - 8 < (w[1] + w[3]) / 2 < R.y1 + 8]
        if yw:
            near = max(w[2] for w in yw)
            yl = [(float(w[4]), (w[1] + w[3]) / 2) for w in yw if w[2] > near - 4]
        fx, fy = _snap(_fit(xl), xl, R.x0, R.x1), _snap(_fit(yl), yl, R.y1, R.y0)
        if not fx or not fy:
            continue
        segs = []
        for dr in draws:
            if dr["type"] not in ("s", "fs") or not dr["items"]:
                continue
            pts = []
            for it in dr["items"]:
                if it[0] == "l":
                    pts += [(it[1].x, it[1].y), (it[2].x, it[2].y)]
                elif it[0] == "c":
                    pts += [(it[1].x, it[1].y)] + _bez(*it[1:5])
            if len(pts) < 2 or not all(R.x0 - 1 <= x <= R.x1 + 1 and R.y0 - 1 <= y <= R.y1 + 1 for x, y in pts):
                continue
            xs = [x for x, _ in pts]; ys = [y for _, y in pts]
            if max(xs) - min(xs) < 1 or max(ys) - min(ys) < 1:   # horizontal / vertical grid line
                continue
            # dedupe consecutive points, keep drawing order
            clean = [pts[0]] + [p for a, p in zip(pts, pts[1:]) if abs(p[0]-a[0]) + abs(p[1]-a[1]) > 1e-3]
            if clean[0][0] > clean[-1][0]:
                clean = clean[::-1]
            segs.append((dr.get("width") or 0, clean))
        # leader lines from curve labels are drawn thinner than the curves: keep the heaviest strokes only
        wmax = max((w for w, _ in segs), default=0)
        segs = [c for w, c in segs if w >= 0.6 * wmax]
        curves = []
        for s in sorted(segs, key=lambda s: s[0][0]):
            for c in curves:
                if abs(c[-1][0] - s[0][0]) < 0.8 and abs(c[-1][1] - s[0][1]) < 0.8:
                    c.extend(s[1:]); break
            else:
                curves.append(list(s))
        X = lambda x: fx[0] + fx[1] * x
        Y = lambda y: fy[0] + fy[1] * y
        raw = [c for c in curves if len(c) >= 3]
        cs = [[(X(x), Y(y)) for x, y in c] for c in raw]
        # curve-number labels: small integers strictly inside the frame, each tied to the nearest curve
        labels = {}
        for w in words:
            cx, cy = (w[0] + w[2]) / 2, (w[1] + w[3]) / 2
            if R.x0 + 1 < cx < R.x1 - 1 and R.y0 + 1 < cy < R.y1 - 1 and re.match(r"^\d{1,2}$", w[4]) and raw:
                d = [min((x - cx) ** 2 + (y - cy) ** 2 for x, y in c) ** 0.5 for c in raw]
                i = min(range(len(d)), key=d.__getitem__)
                labels.setdefault(int(w[4]), (d[i], i))
                if d[i] < labels[int(w[4])][0]:
                    labels[int(w[4])] = (d[i], i)
        res.append({"rect": [R.x0, R.y0, R.x1, R.y1], "x": fx, "y": fy, "xlabels": sorted(v for v, _ in xl),
                    "ylabels": sorted(v for v, _ in yl), "curves": cs,
                    "labels": {k: {"curve": i, "dist_pt": round(dd, 1)} for k, (dd, i) in labels.items()}})
    return res


def ends(c):
    """(shut-off pressure at q~0, free-air flow at p~0) of a curve in data units."""
    c = sorted(c)
    return c[0][1], c[-1][0]


def full(c, eq=0.05, ep=0.06):
    """True when the path runs from near the q=0 axis to near the p=0 axis."""
    cs = sorted(c)
    return cs[0][0] <= eq * cs[-1][0] and cs[-1][1] <= ep * max(p for _, p in cs)


def by_rank(curves, table):
    """table: {curve_no: (q_free, p_shut)}. When the chart has exactly as many full curves as the table has curve
    numbers, pair them by free-air rank (curve numbers are drawn in speed order) and return
    {curve_no: (curve, err_q, err_p)}; else {}."""
    fc = [c for c in curves if full(c)]
    # drop exact duplicates (same path drawn twice)
    uniq = []
    for c in fc:
        e = ends(c)
        if not any(abs(e[0] - ends(u)[0]) < 1e-3 * (1 + abs(e[0])) and abs(e[1] - ends(u)[1]) < 1e-3 * (1 + e[1]) for u in uniq):
            uniq.append(c)
    if len(uniq) != len(table) or not table:
        return {}
    cs = sorted(uniq, key=lambda c: (ends(c)[1], ends(c)[0]), reverse=True)
    ts = sorted(table.items(), key=lambda kv: (kv[1][0], kv[1][1]), reverse=True)
    out = {}
    for (no, (q, p)), c in zip(ts, cs):
        p0, q1 = ends(c)
        out[no] = (c, abs(q1 - q) / q if q else 0, abs(p0 - p) / p if p else 0)
    return out


def match(curves, q_free, p_shut, tq=0.04, tp=0.08):
    """Curves whose free-air end is within tq and shut-off end within tp (relative) of the table values."""
    out = []
    for c in curves:
        cs = sorted(c)
        if not full(c):
            continue   # not a full curve from the q=0 axis to the p=0 axis
        p0, q1 = cs[0][1], cs[-1][0]
        eq, ep = abs(q1 - q_free) / q_free, abs(p0 - p_shut) / p_shut if p_shut else 0
        if eq <= tq and ep <= tp:
            out.append((eq + ep, c))
    return [c for _, c in sorted(out, key=lambda t: t[0])]


def interp(c, q):
    c = sorted(c)
    for (x0, y0), (x1, y1) in zip(c, c[1:]):
        if x0 <= q <= x1:
            return y0 if x1 == x0 else y0 + (y1 - y0) * (q - x0) / (x1 - x0)
    return None


FRACS = (0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875)


def sample(c, fracs=FRACS):
    """The path's own first point (leftmost, may sit a little right of q=0), points at fracs of its free-air end,
    and the free-air end at p=0."""
    c = sorted(c); q1 = c[-1][0]; q0 = max(c[0][0], 0.0)
    pts = [[q0, c[0][1]]] + [[f * q1, interp(c, f * q1)] for f in fracs if f * q1 > q0] + [[q1, 0.0]]
    return [p for p in pts if p[1] is not None]
