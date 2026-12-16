"""Trace P-Q curves off a raster chart (scan, JPG, or a vector page rendered to pixels).

    ch = trace(gray, ocr, opts)   -> {"box", "fx", "fy", "xlab", "ylab", "curves": [[(q, p), ...]], "why"}
    ends(c) -> (p at q=0, q at p=0) in chart units;  pick(curves, q, p) -> (curve, eq, ep) closest to a table row
    sample(c) -> 9 points [[q, p]]: shut-off, 12.5 % steps of free air, free air

1. Lines: dark pixels opened with long horizontal / vertical kernels (dashed grids are closed first) give the
   frame, the grid and the axes. The plot box is the hull of the long lines.
2. Axes: OCR (RapidOCR) reads every number; y labels = the column of numbers nearest the box on its left (dual-unit
   charts carry a second column further out), x labels = the row nearest the box below it. Each label is pinned to
   the grid line or axis it sits on when one is within half a label height (label centres are a few pixels off their
   ticks); value = a + b * pixel by least squares, the worst label dropped while the fit is poor (OCR misreads).
3. Curves: dark pixels inside the box minus grid lines, axes and every OCR text box, skeletonised; connected pieces
   are joined end to end when the gap is small and the direction fits; pieces shorter than 12 % of the box dropped.
   Pixels -> chart units through the axis fits.
No table value is used to calibrate; tables are only for picking the rated curve and the end check (pick()).
"""
import re

import cv2
import numpy as np

DEBUG = None
NUM = re.compile(r"^-?\d+(\.\d+)?$")


def _num(t):
    t = t.strip().replace(" ", "").replace("O", "0").replace("o", "0").replace("l", "1").replace("I", "1")
    t = t.strip("-–—_~|").rstrip(".").lstrip("+")   # tick marks read as dashes
    if re.fullmatch(r"\d{1,3},\d{3}", t):
        t = t.replace(",", "")
    t = t.replace(",", ".")
    return float(t) if NUM.match(t) else None


def ocr_boxes(gray, ocr, rot=0):
    """[(text, value or None, x0, y0, x1, y1)] in gray's pixel frame. rot=90 reads text running bottom-to-top."""
    img = gray if rot == 0 else cv2.rotate(gray, cv2.ROTATE_90_CLOCKWISE)
    r = ocr(cv2.cvtColor(img, cv2.COLOR_GRAY2BGR), use_det=True, use_cls=True, use_rec=True)
    out = []
    if r is None or r.boxes is None:
        return out
    H, W = gray.shape
    for b, t, s in zip(r.boxes, r.txts, r.scores):
        b = np.asarray(b, float)
        if rot == 90:   # rotated (x', y') -> original: x = y', y = H - 1 - x'
            b = np.stack([b[:, 1], H - 1 - b[:, 0]], 1)
        x0, y0 = b.min(0); x1, y1 = b.max(0)
        m = re.match(r"^\s*(-?\d+(?:[.,]\d+)?)\s+(\(?[A-Za-z].*)$", t)
        if m and _num(t) is None and rot == 0:   # "1.5 (m3/min)": a tick label run together with the unit
            cut = x0 + (x1 - x0) * (len(m.group(1)) + 0.3) / len(t)
            out.append((m.group(1), _num(m.group(1)), float(x0), float(y0), float(cut), float(y1), float(s), rot))
            out.append((m.group(2), None, float(cut), float(y0), float(x1), float(y1), float(s), rot))
            continue
        out.append((t, _num(t), float(x0), float(y0), float(x1), float(y1), float(s), rot))
    return out


def _split_tokens(words):
    """'10 12 14 16' -> four words with boxes cut by character position (upright text only)."""
    out = []
    for w in words:
        t = w[0]
        toks = [(m.start(), m.group()) for m in re.finditer(r"\S+", t)]
        if w[7] != 0 or len(toks) < 2 or not all(_num(x) is not None for _, x in toks):
            out.append(w); continue
        n = len(t); x0, x1 = w[2], w[4]
        for st, x in toks:
            a = x0 + (x1 - x0) * st / n; b = x0 + (x1 - x0) * (st + len(x)) / n
            out.append((x, _num(x), a, w[3], b, w[5], w[6], w[7]))
    return out


def _bands(ink, mingap):
    idx = np.flatnonzero(ink)
    if not len(idx):
        return []
    br = np.flatnonzero(np.diff(idx) > mingap)
    return list(zip(np.r_[idx[0], idx[br + 1]].tolist(), np.r_[idx[br], idx[-1]].tolist()))


def crop_words(gray, ocr, x0, y0, x1, y1, rot=0, pad=12):
    """OCR one region on its own (a white margin around it) -> words in gray's frame."""
    H, W = gray.shape
    x0, y0, x1, y1 = max(0, int(x0)), max(0, int(y0)), min(W, int(x1)), min(H, int(y1))
    if x1 - x0 < 4 or y1 - y0 < 4:
        return []
    c = cv2.copyMakeBorder(gray[y0:y1, x0:x1], pad, pad, pad, pad, cv2.BORDER_CONSTANT, value=255)
    ws = ocr_boxes(c, ocr, rot)
    return _split_tokens([(w[0], w[1], w[2] - pad + x0, w[3] - pad + y0, w[4] - pad + x0, w[5] - pad + y0, w[6], w[7]) for w in ws])


def rec_blob(gray, ocr, x0, y0, x1, y1, rot=0):
    """Recognise one label blob (no detection step) -> word tuple in gray's frame."""
    c = gray[max(0, y0):y1, max(0, x0):x1]
    if c.size == 0:
        return None
    if rot == 90:
        c = cv2.rotate(c, cv2.ROTATE_90_CLOCKWISE)
    h = c.shape[0]
    if h < 28:   # the recogniser wants text about 32-48 px high
        f = 36.0 / max(h, 1)
        c = cv2.resize(c, None, fx=f, fy=f, interpolation=cv2.INTER_CUBIC)
    c = cv2.copyMakeBorder(c, 8, 8, 8, 8, cv2.BORDER_CONSTANT, value=255)
    r = ocr(cv2.cvtColor(c, cv2.COLOR_GRAY2BGR), use_det=False, use_cls=False, use_rec=True)
    if r is None or not r.txts:
        return None
    t = r.txts[0]
    return _post((t, _num(t), float(x0), float(y0), float(x1), float(y1), float(r.scores[0]), rot))


def _post(w):
    """Split '6 (m3/min)' into number + unit and '100 120 140' into numbers (boxes cut by character position)."""
    t = w[0]
    if w[1] is not None or w[7] != 0:
        return [w]
    m = re.match(r"^\s*(-?\d+(?:[.,]\d+)?)\s*(\(.*|[A-Za-z].*)$", t)
    if m and _num(m.group(1)) is not None:
        cut = w[2] + (w[4] - w[2]) * (len(m.group(1)) + 0.3) / len(t)
        return [(m.group(1), _num(m.group(1)), w[2], w[3], cut, w[5], w[6], 0), (m.group(2), None, cut, w[3], w[4], w[5], w[6], 0)]
    return _split_tokens([w])


def _blobs(ink, along, gap):
    """Split ink into blobs: bands along one axis (gap px of white), then bands across within each."""
    out = []
    for a, b in _bands(ink.any(1 - along), gap[0]):
        sub = ink[a:b + 1, :] if along == 0 else ink[:, a:b + 1]
        for c, d in _bands(sub.any(along), gap[1]):
            out.append((a, b, c, d))   # along==0: rows a..b, cols c..d
    return out


def label_words(gray, ocr, box, rot_y=False, label_gap=0.22, ylab_side="left", ink_thr=170, which="xy"):
    """Tick labels read one by one: the strip left of the box is cut into columns (white gaps), each column into
    labels (white rows); the strip below into rows, each row into labels; every label is recognised alone. Whole-
    image OCR runs neighbouring labels of two unit columns together ('1.0250' = '1.0' + '250')."""
    H, W = gray.shape
    x0, y0, x1, y1 = box
    ink = gray < ink_thr
    out = []
    ya, yb = int(max(0, y0 - 0.05 * H)), int(min(H, y1 + 0.05 * H))
    if ylab_side == "left":
        xa, xb = int(max(0, x0 - label_gap * W)), int(x0) - 3
    else:
        xa, xb = int(x1) + 4, int(min(W, x1 + label_gap * W))
    if xb - xa > 4 and "y" in which:
        st = ink[ya:yb, xa:xb]
        core = ink[int(y0):int(y1) + 1, xa:xb]   # columns found from the box's own height (x labels below stay out)
        for c, d in _bands(core.any(0), max(5, int(0.014 * W))):            # columns
            col = st[:, c:d + 1]
            for a, b in _bands(col.any(1), max(4, int(0.45 * (d - c))) if rot_y else 2):   # labels down the column
                if b - a < 3 or d - c < 2:
                    continue
                if rot_y and b - a > 0.25 * H:
                    continue
                w = rec_blob(gray, ocr, xa + c - 2, ya + a - 2, xa + d + 3, ya + b + 3, 90 if rot_y else 0)
                out += w or []
    ya, yb = int(y1) + 3, int(min(H, y1 + label_gap * H))
    xa, xb = int(max(0, x0 - 0.06 * W)), int(min(W, x1 + 0.25 * W))
    if yb - ya > 4 and "x" in which:
        st = ink[ya:yb, xa:xb]
        for a, b in _bands(st.any(1), 2):            # rows
            if b - a < 4:
                continue
            row = st[a:b + 1, :]
            for c, d in _bands(row.any(0), max(4, int(0.45 * (b - a)))):
                w = rec_blob(gray, ocr, xa + c - 2, ya + a - 2, xa + d + 3, ya + b + 3)
                out += w or []
    return out


def lines(dark, frac=0.3, gap=9):
    """Long horizontal and vertical line masks (dashes bridged by gap px)."""
    H, W = dark.shape
    hk = cv2.morphologyEx(dark, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_RECT, (gap, 1)))
    hk = cv2.morphologyEx(hk, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_RECT, (max(15, int(frac * W)), 1)))
    vk = cv2.morphologyEx(dark, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_RECT, (1, gap)))
    vk = cv2.morphologyEx(vk, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_RECT, (1, max(15, int(frac * H)))))
    return hk, vk


def _centres(mask, axis):
    """Positions (rows if axis=1 sums along x) of line bands, with their extent."""
    prof = mask.sum(axis=axis) > 0
    idx = np.flatnonzero(prof)
    out = []
    for grp in np.split(idx, np.flatnonzero(np.diff(idx) > 1) + 1):
        if len(grp):
            band = mask[grp[0]:grp[-1] + 1, :] if axis == 1 else mask[:, grp[0]:grp[-1] + 1]
            nz = np.flatnonzero(band.any(axis=0 if axis == 1 else 1))
            out.append((float(grp.mean()), int(nz.min()), int(nz.max()), len(grp)))
    return out


def _fit(pairs, span_tol=0.006):
    """value = a + b * pos by consensus: every pair of labels proposes a line, the one most labels agree with
    (residual under span_tol of the value span) wins and is refitted on them. A corner '0' set off the axis or an
    OCR misread then drops out instead of tilting the scale. Needs 3 agreeing labels."""
    pairs = [(float(v), float(x)) for v, x in pairs]
    if len(pairs) < 3:
        return None
    v = np.array([p[0] for p in pairs]); x = np.array([p[1] for p in pairs])
    span = np.ptp(v)
    if span == 0 or np.ptp(x) == 0:
        return None
    best = None
    for i in range(len(pairs)):
        for j in range(i + 1, len(pairs)):
            if x[i] == x[j] or v[i] == v[j]:
                continue
            b = (v[j] - v[i]) / (x[j] - x[i]); a = v[i] - b * x[i]
            inl = np.abs(a + b * x - v) <= span_tol * span
            if best is None or inl.sum() > best.sum():
                best = inl
    if best is None or best.sum() < 3 or len(set(v[best])) < 3:
        return None
    b, a = np.polyfit(x[best], v[best], 1)
    res = np.abs(a + b * x[best] - v[best])
    if res.max() > 2 * span_tol * np.ptp(v[best]):
        return None
    return a, b, int(best.sum()), float(res.max() / np.ptp(v[best]))


def _snap(pos, lines_at, tol):
    if not lines_at:
        return pos
    d = [abs(pos - l) for l in lines_at]
    i = int(np.argmin(d))
    return lines_at[i] if d[i] <= tol else pos


def _group(items, key, tol):
    """Cluster items by key within tol -> list of lists, sorted by key."""
    out = []
    for it in sorted(items, key=key):
        if out and key(it) - key(out[-1][-1]) <= tol:
            out[-1].append(it)
        else:
            out.append([it])
    return out


def trace(gray, ocr, dark_thr=None, rot_y=False, curve_thr=None, min_piece=0.12, label_gap=0.22, boxes=None,
          grid_gap=9, line_frac=0.3, ylab_side="left", text_pad=2, keep_text=(), thin=None):
    """gray: uint8 image of one chart (axes and labels included). Returns dict (see module doc) or {"why": ...}."""
    H, W = gray.shape
    thr = dark_thr or min(170, int(cv2.threshold(gray, 0, 255, cv2.THRESH_BINARY + cv2.THRESH_OTSU)[0]))
    dark = (gray < thr).astype(np.uint8)
    # grid lines are often lighter or anti-aliased: find lines with a lighter threshold (below the background)
    bg = float(np.median(gray))
    lthr = int(min(bg - 25, thr + 50))
    hk, vk = lines((gray < lthr).astype(np.uint8), line_frac, grid_gap)
    hl = [l for l in _centres(hk, 1) if l[2] - l[1] > line_frac * W]
    vl = [l for l in _centres(vk, 0) if l[2] - l[1] > line_frac * H]
    hl_all, vl_all = list(hl), list(vl)
    if not hl or not vl:
        return {"why": "no frame lines"}
    # the box: grid lines and frame edges all end on it, so take the median extent of the long lines (a separate
    # second-unit axis drawn outside the frame then does not move it)
    x0 = float(np.median([l[1] for l in hl])); x1 = float(np.median([l[2] for l in hl]))
    y0 = float(np.median([l[1] for l in vl])); y1 = float(np.median([l[2] for l in vl]))
    # tick marks drawn outside the frame stretch the line extents: pin each edge to the axis line nearest to it
    near = lambda pos, ls, tol: min((l[0] for l in ls if abs(l[0] - pos) <= tol), key=lambda v: abs(v - pos), default=pos)
    x0 = near(x0, vl, 0.04 * W); x1 = near(x1, vl, 0.04 * W)
    y0 = near(y0, hl, 0.04 * H); y1 = near(y1, hl, 0.04 * H)
    hl = [l for l in hl if y0 - 3 <= l[0] <= y1 + 3]
    if x1 - x0 < 0.2 * W or y1 - y0 < 0.2 * H:
        return {"why": "frame too small"}
    words = boxes if boxes is not None else ocr_boxes(gray, ocr)   # whole chart: text to blank out of the curves
    def cleaned(x0, y0, x1, y1):
        """Lines erased so they do not upset the label OCR: whole lines outside the box (a second-unit axis), the
        stretch inside it for the frame and grid."""
        c = gray.copy()
        for pos, a_, b_, wd in vl_all:
            ys = (a_, b_ + 1) if not (x0 - 4 <= pos <= x1 + 4) else (int(y0) - 2, int(y1) + 3)
            c[max(0, ys[0]):ys[1], max(0, int(pos - wd / 2 - 1)):int(pos + wd / 2 + 2)] = 255
        for pos, a_, b_, wd in hl_all:
            xs = (a_, b_ + 1) if not (y0 - 4 <= pos <= y1 + 4) else (int(x0) - 2, int(x1) + 3)
            c[max(0, int(pos - wd / 2 - 1)):int(pos + wd / 2 + 2), max(0, xs[0]):xs[1]] = 255
        return c
    lws = label_words(cleaned(x0, y0, x1, y1), ocr, (x0, y0, x1, y1), rot_y, label_gap, ylab_side, which="x")
    nums = [w for w in lws if w[1] is not None]
    vall = sorted(l[0] for l in vl)
    hpos = sorted(l[0] for l in hl); vpos = sorted(l[0] for l in vl if x0 - 3 <= l[0] <= x1 + 3)
    fy = fx = None
    # x labels: the row of numbers nearest the box below it
    xw = [w for w in nums if w[3] >= y1 - 3 and w[3] - y1 < label_gap * H and x0 - 0.05 * W < (w[2] + w[4]) / 2 < x1 + 0.05 * W]
    rows = _group(xw, key=lambda w: w[3], tol=0.02 * H)
    for row in sorted(rows, key=lambda r: np.mean([w[3] for w in r])):
        lw = np.median([w[4] - w[2] for w in row]) if row else 0
        pairs = [(w[1], _snap((w[2] + w[4]) / 2, vpos, 0.35 * lw + 1)) for w in row]
        fx = _fit(pairs) if len(pairs) >= 3 else None
        if fx and fx[1] > 0:
            xlab = sorted(w[1] for w in row)
            ry = np.mean([(w[3] + w[5]) / 2 for w in row])
            xunit = " ".join(w[0] for w in lws if w[1] is None and abs((w[3] + w[5]) / 2 - ry) < 0.6 * (w[5] - w[3]) + 2
                             and w[2] > x1 - 0.1 * W)
            xrow = sorted(rows, key=lambda r: np.mean([w[3] for w in r])).index(row)
            break
        fx = None
    # a second-unit axis line drawn left of the plot can pose as the frame: when q = 0 falls on a vertical line
    # inside the box, that line is the left edge
    if fx:
        xz = -fx[0] / fx[1]
        cand = [v for v in vall if abs(v - xz) <= 0.012 * W]
        if cand and cand[0] > x0 + 4:
            x0 = cand[0]
    # y labels: read after the left edge is settled; rot_y="auto" reads them both ways and keeps the reading whose
    # fitted column sits nearest the box
    cl = cleaned(x0, y0, x1, y1)
    if DEBUG:
        cv2.imwrite(DEBUG, cl)
    cands = []
    for rot in ((False, True) if rot_y == "auto" else (bool(rot_y),)):
        ylw = label_words(cl, ocr, (x0, y0, x1, y1), rot, label_gap, ylab_side, which="y")
        ynums = [w for w in ylw if w[1] is not None]
        yw = [w for w in ynums if w[4] <= x0 + 3 and x0 - w[4] < label_gap * W and y0 - 0.04 * H < (w[3] + w[5]) / 2 < y1 + 0.04 * H]
        if ylab_side == "right":
            yw = [w for w in ynums if w[2] >= x1 - 3 and w[2] - x1 < label_gap * W and y0 - 0.04 * H < (w[3] + w[5]) / 2 < y1 + 0.04 * H]
        cols = _group(yw, key=lambda w: w[4] if ylab_side == "left" else -w[2], tol=0.02 * W)
        order = sorted(cols, key=lambda c: -np.mean([w[4] for w in c])) if ylab_side == "left" else cols
        for k, col in enumerate(order):
            lh = np.median([w[5] - w[3] for w in col]) if col else 0
            pairs = [(w[1], _snap((w[3] + w[5]) / 2, hpos, 0.6 * lh + 1)) for w in col]
            f = _fit(pairs) if len(pairs) >= 3 else None
            if f and f[1] < 0:
                edge = np.mean([w[4] for w in col]) if ylab_side == "left" else -np.mean([w[2] for w in col])
                cands.append((-edge, -f[2], f, sorted(w[1] for w in col), k, rot, ylw))
                break
    if cands:
        cands.sort(key=lambda c: (round(c[0] / (0.02 * W)), c[1]))
        _, _, fy, ylab, ycol, yrot, ylw = cands[0]
        lws += ylw
    if not fx or not fy:
        return {"why": "axis labels not read" + (" (x)" if not fx else "") + (" (y)" if not fy else ""),
                "box": (x0, y0, x1, y1), "words": words, "lw": lws}
    # curve pixels: darker than curve_thr inside the box, minus grid lines / axes / text
    cthr = curve_thr or thr
    cm = (gray < cthr).astype(np.uint8)
    raw = cm.copy()
    cm = _erase_lines(cm, hk, vk)
    xi0, xi1, yi0, yi1 = int(x0) + 2, int(x1) - 2, int(y0) + 2, int(y1) - 2
    box = np.zeros_like(cm); box[yi0:yi1 + 1, xi0:xi1 + 1] = 1
    bw, bh = x1 - x0, y1 - y0
    # stroke width of the curves (75th percentile of short vertical dark runs off the grid)
    if thin is None:
        hs = [e - s_ + 1 for x in range(xi0, xi1 + 1, 3) for s_, e in _runs((cm * box)[:, x]) if e - s_ < 12]
        t = float(np.percentile(hs, 75)) if hs else 1
        thin = int(round(0.6 * t)) if t >= 3.5 else 0
    if thin and thin >= 2:
        # thick curves: an opening drops grid lines, leaders and arrows (all thinner) and keeps the curve whole where
        # it runs along a grid line
        op = _erase_lines(cv2.morphologyEx(raw, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (thin, thin))), hk, vk)
        if (op * box).sum() >= 0.5 * (cm * box).sum():   # keep the opening only when the curves survive it
            cm = op
        else:
            thin = 0
    for w in words:
        if w[0].strip() in keep_text:
            continue
        a, b, c, d = int(w[2]) - text_pad, int(w[3]) - text_pad, int(w[4]) + text_pad, int(w[5]) + text_pad
        cm[max(0, b):d, max(0, a):c] = 0
    cm = cm * box
    cm = cv2.morphologyEx(cm, cv2.MORPH_CLOSE, np.ones((3, 3), np.uint8))
    keep = track(cm, xi0, xi1, yi0, yi1, min_piece)
    X = lambda x: fx[0] + fx[1] * x
    Y = lambda y: fy[0] + fy[1] * y
    curves = [[(float(X(x)), float(Y(y))) for x, y in p] for p in keep]
    return {"box": (x0, y0, x1, y1), "fx": fx, "fy": fy, "xlab": xlab, "ylab": ylab, "curves": curves,
            "xrow": xrow, "ycol": ycol, "xunit": xunit,
            "px": keep, "thr": thr, "thin": thin, "words": words, "lw": lws, "q_axis": (X(x0), X(x1)), "p_axis": (Y(y1), Y(y0))}


def _erase_lines(cm, hk, vk, m=2):
    """Blank grid-line pixels, but only where nothing dark sits just beside the line: a curve crossing or running
    along a grid line keeps its pixels there (no gaps)."""
    cm = cm.copy()
    H, W = cm.shape
    for mask, axis in ((hk, 0), (vk, 1)):
        lm = mask > 0
        if not lm.any():
            continue
        lmd = cv2.dilate(lm.astype(np.uint8), np.ones((3, 3), np.uint8)) > 0   # the line band, one pixel fatter
        band = lmd.astype(np.uint8)
        # a pixel beside the band (m px beyond it, across the line) that is dark marks a crossing
        k = np.zeros((2 * (m + 2) + 1, 1) if axis == 0 else (1, 2 * (m + 2) + 1), np.uint8)
        if axis == 0:
            k[0, 0] = k[-1, 0] = 1
        else:
            k[0, 0] = k[0, -1] = 1
        side = cv2.dilate((cm > 0).astype(np.uint8) * (1 - band), k) > 0
        cm[lmd & ~side] = 0
    return cm


def _runs(col):
    idx = np.flatnonzero(col)
    if not len(idx):
        return []
    br = np.flatnonzero(np.diff(idx) > 1)
    st = np.r_[idx[0], idx[br + 1]]; en = np.r_[idx[br], idx[-1]]
    return list(zip(st.tolist(), en.tolist()))


def track(cm, xi0, xi1, yi0, yi1, min_piece=0.12, gap=0.06):
    """Follow curves column by column, left to right. Each track predicts its next y from its recent slope and takes
    the dark run that covers (or sits nearest) the prediction; a run much taller than the stroke is a steep stretch and
    adds its top and bottom; a track survives gaps (grid lines, text holes) up to gap * box width. Runs no track takes
    start new tracks. Returns pixel polylines [(x, y), ...] longer than min_piece of the box."""
    bw, bh = xi1 - xi0, yi1 - yi0
    cols = {x: _runs(cm[:, x]) for x in range(xi0, xi1 + 1)}
    hs = [e - s + 1 for r in cols.values() for s, e in r]
    t = float(np.median(hs)) if hs else 2.0       # stroke thickness
    tol = max(3.0, 2.0 * t)
    tracks = []    # dict(pts=[(x,y)], y=float, last=x, alive=bool)
    for x in range(xi0, xi1 + 1):
        runs = cols[x]
        used = set()
        for tr in tracks:
            if not tr["alive"]:
                continue
            if x - tr["last"] > gap * bw:
                tr["alive"] = False; continue
            pts = tr["pts"]
            k = [p for p in pts[-12:] if p[0] < x - 0]
            sl = 0.0
            if len(k) >= 2 and k[-1][0] > k[0][0]:
                sl = (k[-1][1] - k[0][1]) / (k[-1][0] - k[0][0])
            pred = tr["y"] + sl * (x - tr["last"])
            best = None
            for i, (s0, e0) in enumerate(runs):
                d = 0 if s0 - tol <= pred <= e0 + tol else min(abs(pred - s0), abs(pred - e0))
                d2 = 0 if s0 - tol <= tr["y"] <= e0 + tol else min(abs(tr["y"] - s0), abs(tr["y"] - e0))
                dd = min(d, d2 + 0.5 * tol)
                if dd <= tol + 0.5 * (x - tr["last"]) and (best is None or dd < best[0]):
                    best = (dd, i)
            if best is None:
                continue
            s0, e0 = runs[best[1]]
            used.add(best[1])
            if 2.5 * t < e0 - s0 + 1 <= 6 * t and s0 <= pred <= e0 and abs(sl) < 1.5:
                # a data-point marker (diamond, dot) on a shallow curve: go straight through it
                yc = min(max(pred, s0 + t / 2), e0 - t / 2)
                pts.append((x, yc)); tr["y"] = yc
            elif e0 - s0 + 1 > 2.5 * t:          # steep: enter at the end nearest the track, leave at the far end
                a_, b_ = s0 + t / 2, e0 - t / 2
                if abs(tr["y"] - b_) < abs(tr["y"] - a_):
                    a_, b_ = b_, a_
                pts += [(x, a_), (x, b_)]; tr["y"] = b_
            else:
                yc = (s0 + e0) / 2
                pts.append((x, yc)); tr["y"] = yc
            tr["last"] = x
            if tr["y"] >= yi1 - 1.0:   # reached the p = 0 axis: the curve is complete
                tr["alive"] = False
        for i, (s0, e0) in enumerate(runs):
            if i not in used:
                yc = (s0 + e0) / 2 if e0 - s0 + 1 <= 2.5 * t else s0 + t / 2
                pts = [(x, yc)] if e0 - s0 + 1 <= 2.5 * t else [(x, s0 + t / 2), (x, e0 - t / 2)]
                tracks.append({"pts": pts, "y": pts[-1][1], "last": x, "alive": True})
    # join a track that starts where another one stopped (an arrowhead or a label hole broke the curve)
    tracks.sort(key=lambda tr: tr["pts"][0][0])
    joined = []
    for tr in tracks:
        sx, sy = tr["pts"][0]
        for a in joined:
            ex, ey = a["pts"][-1]
            k = [p for p in a["pts"][-15:]]
            sl = (k[-1][1] - k[0][1]) / (k[-1][0] - k[0][0]) if len(k) > 1 and k[-1][0] > k[0][0] else 0
            x_a0 = a["pts"][0][0]
            if sx > ex:
                ok = sx - ex <= gap * bw and abs(sy - (ey + sl * (sx - ex))) <= tol + 0.3 * (sx - ex)
            else:   # overlap: B must start on A (A may have wandered off along an arrow before it stopped)
                near_ = sorted(a["pts"], key=lambda p: abs(p[0] - sx))[:3]
                ok = sx > x_a0 + 2 and bool(near_) and abs(near_[0][0] - sx) <= gap * bw and \
                    min(abs(p[1] - sy) for p in near_) <= tol + 0.5 * abs(near_[0][0] - sx)
            if ok:
                a["pts"] = [p for p in a["pts"] if p[0] < sx] + tr["pts"]; break
        else:
            joined.append(tr)
    tracks = joined
    out = []
    for tr in tracks:
        p = np.array(tr["pts"], float)
        if np.ptp(p[:, 0]) > min_piece * bw or np.ptp(p[:, 1]) > min_piece * bh:
            out.append(p)
    # the same curve followed twice (two seeds): drop a track that lies on a longer one
    out.sort(key=len, reverse=True)
    res = []
    for p in out:
        dup = False
        for q in res:
            qy = np.interp(p[:, 0], q[:, 0], q[:, 1], left=np.nan, right=np.nan)
            ok = ~np.isnan(qy)
            if ok.mean() > 0.8 and np.mean(np.abs(qy[ok] - p[ok, 1]) < tol) > 0.8:
                dup = True; break
        if not dup:
            res.append(p)
    return res


def ends(c, p_axis=None, q_axis=None, reach=0.04):
    """(shut-off p at q=0, free-air q at p=0). The curve's own ends, extended straight to the axis when they stop
    within reach (fraction of the axis span) of it; None for an end that stops short."""
    c = sorted(c)
    qs = np.array([q for q, _ in c]); ps = np.array([p for _, p in c])
    qspan = (q_axis[1] - q_axis[0]) if q_axis else np.ptp(qs)
    pspan = (p_axis[1] - p_axis[0]) if p_axis else np.ptp(ps)
    qa = max(q_axis[0], 0.0) if q_axis else 0.0   # the q = 0 line (some frames start left of it)
    pa = max(p_axis[0], 0.0) if p_axis else 0.0
    # shut-off: the curve's own first point when it starts on the q axis, else a line through the points in the
    # first 3 % of the span, read at the axis
    p0 = None
    if qs[0] - qa <= 0.006 * qspan:
        p0 = float(np.median(ps[qs <= qs[0] + 0.001 * qspan]))
    elif qs[0] - qa <= reach * qspan:
        m = qs <= qs[0] + 0.03 * qspan
        p0 = float(np.polyval(np.polyfit(qs[m], ps[m], 1), qa)) if np.ptp(qs[m]) > 0 else float(np.median(ps[m]))
        p0 = min(max(p0, float(ps[m].min())), float(ps[m].max()) + 0.02 * pspan)
    # free air: the farthest point on the p axis when the curve reaches it, else the lowest 3 % extended to it
    q1 = None
    lo = ps.min()
    if lo - pa <= 0.008 * pspan:
        q1 = float(qs[ps <= lo + 0.004 * pspan].max())
    elif lo - pa <= reach * pspan:
        m = ps <= lo + 0.03 * pspan
        q1 = float(np.polyval(np.polyfit(ps[m], qs[m], 1), pa)) if np.ptp(ps[m]) > 0 else float(qs[m].max())
        q1 = min(max(q1, float(qs[m].max())), float(qs[m].max()) + reach * qspan)
    return p0, q1


def pick(curves, q_tab, p_tab, p_axis=None, q_axis=None):
    """The curve whose ends sit closest to the table's free-air flow and shut-off pressure (chart units):
    (curve, err_q, err_p) with relative errors, or None. Ends that stop short count as missing (inf)."""
    best = None
    for c in curves:
        p0, q1 = ends(c, p_axis, q_axis)
        eq = abs(q1 - q_tab) / q_tab if q1 is not None and q_tab else float("inf")
        ep = abs(p0 - p_tab) / p_tab if p0 is not None and p_tab else float("inf")
        s = eq + ep
        if best is None or s < best[0]:
            best = (s, c, eq, ep)
    return best[1:] if best else None


def interp(c, q):
    c = sorted(c)
    for (a, pa), (b, pb) in zip(c, c[1:]):
        if a <= q <= b:
            return pa if b == a else pa + (pb - pa) * (q - a) / (b - a)
    return None


FRACS = (0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875)


def sample(c, p_axis=None, q_axis=None):
    """[[0, p0], [f*q1, p(f*q1)] ..., [q1, 0]] with p0/q1 from ends(); pressure clipped at 0."""
    p0, q1 = ends(c, p_axis, q_axis)
    cs = sorted(c)
    q1 = q1 if q1 is not None else cs[-1][0]
    p0 = p0 if p0 is not None else cs[0][1]
    pts = [[0.0, p0]] + [[f * q1, interp(cs, f * q1)] for f in FRACS] + [[q1, 0.0]]
    return [[q, max(0.0, p)] for q, p in pts if p is not None]


def grid_boxes(gray, min_lines=3, frac=0.15, thr=215, gap=9):
    """Candidate chart boxes on a whole page: clusters of long horizontal and vertical lines that end on a common
    rectangle, with at least min_lines of each inside it. Returns [(x0, y0, x1, y1, n_h, n_v, dashed_share)]."""
    H, W = gray.shape
    dark = (gray < thr).astype(np.uint8)
    hk, vk = lines(dark, frac, gap)
    hl = [l for l in _centres(hk, 1) if l[2] - l[1] > frac * W]
    vl = [l for l in _centres(vk, 0) if l[2] - l[1] > frac * H]
    out = []
    for v in vl:   # every vertical line proposes its extent as the box height
        same_v = [u for u in vl if abs(u[1] - v[1]) < 0.01 * H and abs(u[2] - v[2]) < 0.01 * H]
        if len(same_v) < min_lines:
            continue
        xs = sorted(u[0] for u in same_v)
        x0, x1, y0, y1 = xs[0], xs[-1], v[1], v[2]
        same_h = [h for h in hl if y0 - 3 <= h[0] <= y1 + 3 and h[2] - h[1] >= 0.5 * (x1 - x0)]
        if len(same_h) < min_lines:
            continue
        x0, x1 = float(np.median([h[1] for h in same_h])), float(np.median([h[2] for h in same_h]))
        same_v = [u for u in same_v if x0 - 3 <= u[0] <= x1 + 3]
        if len(same_v) < min_lines:
            continue
        # dashed share: ink fraction along each grid line (solid table rules are ~1)
        fill = [dark[int(h[0]), int(x0):int(x1)].mean() for h in same_h]
        box = (float(x0), float(y0), float(x1), float(y1), len(same_h), len(same_v), float(np.mean(np.array(fill) < 0.8)))
        if not any(abs(b[0] - box[0]) < 5 and abs(b[1] - box[1]) < 5 for b in out):
            out.append(box)
    return out
