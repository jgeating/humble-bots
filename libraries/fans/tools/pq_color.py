"""Trace coloured P-Q curves off a raster chart image (one colour per curve, as on many maker web pages).

    curves, ch = color_curves(rgb, ocr)  -> [{"hue", "pts": [(q, p), ...]}], the axis fit from pq_raster.trace

The frame, grid and axis scale come from the round-2 raster tracer (tools/pq_raster.py: line detection, tick
labels read one by one by OCR and pinned to the grid). The curves are separated by colour instead of by darkness:
pixels inside the box with saturation >= 0.35 are binned by hue; each hue's largest connected piece that spans more
than 20 % of the box width is one curve, read column by column (median row of its pixels). Legend swatches and grey
curves (indistinguishable from the grid) are dropped. No table value is used to build the axes.
"""
import os
import sys

import cv2
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pq_raster as R  # noqa: E402


def _hues(h, s, v, m):
    """Hue peaks (OpenCV hue 0-179) among the saturated pixels of mask m."""
    hist = np.bincount(h[m].ravel(), minlength=180).astype(float)
    hist = np.convolve(np.r_[hist[-4:], hist, hist[:4]], np.ones(5) / 5, "same")[4:-4]
    peaks, used = [], np.zeros(180, bool)
    for i in np.argsort(hist)[::-1]:
        if hist[i] < max(30, 0.04 * hist.max()) or used[i]:
            continue
        peaks.append(int(i))
        for d in range(-9, 10):
            used[(i + d) % 180] = True
    return peaks


def color_curves(rgb, ocr, scale=2.0, min_span=0.2):
    if scale != 1:
        rgb = cv2.resize(rgb, None, fx=scale, fy=scale, interpolation=cv2.INTER_CUBIC)
    gray = cv2.cvtColor(rgb, cv2.COLOR_BGR2GRAY)
    ch = R.trace(gray, ocr, curve_thr=215)
    if "fx" not in ch:
        return [], ch
    x0, y0, x1, y1 = [int(round(v)) for v in ch["box"]]
    hsv = cv2.cvtColor(rgb, cv2.COLOR_BGR2HSV)
    h, s, v = hsv[..., 0], hsv[..., 1].astype(float) / 255, hsv[..., 2].astype(float) / 255
    inside = np.zeros(gray.shape, bool)
    inside[y0 - 2:y1 + 3, x0 - 2:x1 + 3] = True
    sat = inside & (s >= 0.35) & (v >= 0.25)
    a, b = ch["fx"][:2]; c, d = ch["fy"][:2]
    out = []
    for hue in _hues(h, s, v, sat):
        dh = np.minimum(np.abs(h.astype(int) - hue), 180 - np.abs(h.astype(int) - hue))
        m = (sat & (dh <= 9)).astype(np.uint8)
        m = cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))   # bridge grid crossings and anti-aliasing
        n, lab, st, _ = cv2.connectedComponentsWithStats(m, 8)
        keep = [k for k in range(1, n) if st[k, cv2.CC_STAT_WIDTH] > min_span * (x1 - x0)]
        if not keep:
            continue
        k = max(keep, key=lambda k: st[k, cv2.CC_STAT_AREA])
        ys, xs = np.nonzero(lab == k)
        pts = []
        for x in range(xs.min(), xs.max() + 1):
            col = ys[xs == x]
            if len(col):
                # steep stretch near free air: the column holds a long run; its lowest point is where p reaches 0
                pts.append((a + b * x, c + d * float(np.median(col))))
        lo = ys.max()   # the last column's lowest pixel is the free-air end when the curve runs down to the axis
        if pts and abs(lo - y1) <= 0.03 * (y1 - y0):
            xe = xs[ys >= lo - 1].max()
            pts.append((a + b * xe, c + d * y1))
        out.append({"hue": hue, "pts": pts})
    return out, ch


def ends(pts, ch, reach=0.03):
    """(shut-off p, free-air q) when the curve starts on the q = 0 axis and ends on the p = 0 axis, else None."""
    q = [p[0] for p in pts]; pr = [p[1] for p in pts]
    qa, pa = max(ch["xlab"][0], 0.0), max(ch["ylab"][0], 0.0)
    qspan, pspan = ch["xlab"][-1] - ch["xlab"][0], ch["ylab"][-1] - ch["ylab"][0]
    if q[0] - qa > reach * qspan or min(pr) - pa > reach * pspan:
        return None
    return pr[0], max(x for x, y in pts if y <= pa + reach * pspan)
