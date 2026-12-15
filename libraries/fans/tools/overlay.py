"""Overlay sampled P-Q points (red dots) on the rendered catalogue chart, for a visual check.
usage: overlay.py pdf page out.png [chart_index]"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pymupdf, pq_vector as P
d = pymupdf.open(sys.argv[1]); p = d[int(sys.argv[2]) - 1]
charts0 = P.charts(p)
for ch in charts0:
    (a, b), (c, e) = ch["x"], ch["y"]
    for cv in ch["curves"]:
        if not P.full(cv): continue
        for q, pr in P.sample(cv):
            x = (q - a) / b; y = (pr - c) / e
            p.draw_circle((x, y), 1.6, color=(1, 0, 0), fill=(1, 0, 0))
chs = P.charts(p)
R = pymupdf.Rect(*chs[0]["rect"])
for ch in chs: R |= pymupdf.Rect(*ch["rect"])
R = pymupdf.Rect(R.x0 - 35, R.y0 - 10, R.x1 + 10, R.y1 + 20)
p.get_pixmap(clip=R, dpi=200).save(sys.argv[3])
