"""Raster trace of a solid-filled section drawing (black profile on white, thin dimension lines).
trace(img_path, outer_w, outer_h, open_px=5, crop=None) -> (outer, holes) in mm, bbox scaled to outer_w x outer_h exactly.
Steps: threshold at 50 % grey, morphological opening removes dimension/extension lines thinner than open_px,
largest connected component = the profile, contours with holes (RETR_CCOMP), polygon simplification at 0.35 px."""
import cv2, numpy as np, sys, json


def trace(path, W, H, open_px=5, crop=None, eps_px=0.35, min_hole_px=30, close_px=3):
    g = cv2.imread(path, cv2.IMREAD_GRAYSCALE)
    if crop:
        x0, y0, x1, y1 = crop
        g = g[y0:y1, x0:x1]
    g = cv2.resize(g, None, fx=4, fy=4, interpolation=cv2.INTER_CUBIC)   # sub-pixel boundary from the antialiased edge
    b = (g < 128).astype(np.uint8)
    if close_px:   # white dimension lines drawn across the black profile split it: close them first
        b = cv2.morphologyEx(b, cv2.MORPH_CLOSE, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (close_px * 4, close_px * 4)))
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (open_px * 4, open_px * 4))
    b = cv2.morphologyEx(b, cv2.MORPH_OPEN, k)
    n, lab, st, _ = cv2.connectedComponentsWithStats(b, 8)
    big = 1 + int(np.argmax(st[1:, cv2.CC_STAT_AREA]))
    m = (lab == big).astype(np.uint8)
    cs, hier = cv2.findContours(m, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    hier = hier[0]
    oi = max((i for i in range(len(cs)) if hier[i][3] < 0), key=lambda i: cv2.contourArea(cs[i]))
    ox, oy, ow, oh = cv2.boundingRect(cs[oi])
    sx, sy = W / ow, H / oh
    def conv(c):
        c = cv2.approxPolyDP(c, eps_px * 4, True)[:, 0, :].astype(float)
        return [[round((x - ox) * sx, 4), round((oy + oh - y) * sy, 4)] for x, y in c]   # y up
    outer = conv(cs[oi])
    holes = [conv(cs[i]) for i in range(len(cs)) if hier[i][3] == oi and cv2.contourArea(cs[i]) > min_hole_px * 16]
    # bbox of the polygon must equal W x H exactly: snap extremes
    xs, ys = [p[0] for p in outer], [p[1] for p in outer]
    fx, fy = W / (max(xs) - min(xs)), H / (max(ys) - min(ys))
    x0, y0 = min(xs), min(ys)
    f = lambda L: [[round((x - x0) * fx, 4), round((y - y0) * fy, 4)] for x, y in L]
    return f(outer), [f(h) for h in holes], {"px_per_mm": round(1 / sx, 3), "sx_sy_ratio": round(sx / sy, 4)}


if __name__ == "__main__":
    o, h, info = trace(sys.argv[1], float(sys.argv[2]), float(sys.argv[3]), int(sys.argv[4]) if len(sys.argv) > 4 else 5)
    print(json.dumps(info), len(o), len(h))
