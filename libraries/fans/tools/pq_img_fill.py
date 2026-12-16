"""Fill P-Q curves from raster chart images (maker web pages), as fill records for a drop.

usage: python -I pq_img_fill.py <map.json> <out.json> [--ov DIR] [--gate 0.10] [--accessed YYYY-MM-DD]

map.json: [{"id": <record id in ../data/fans.json>, "image": <local file>, "url": <image URL>, "page": <page URL>}]
Each image is traced once with pq_color (curves separated by colour; axes from the tick labels by OCR, no table value
used). A record takes the curve whose free-air and shut-off ends both match its rated airflow and pressure within the
gate, when no second curve fits about as well. Axis units: the one of the usual few that brings the ends within 15 %
of the table (they are 1.7-25x apart). Output: id + pq_curve [[m3/h, Pa]] x 9, source, flags, notes.
"""
import argparse, json, os, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import cv2  # noqa: E402
import numpy as np  # noqa: E402
import pq_color as C  # noqa: E402
from pq_fill import rnd, unit_for  # noqa: E402
from pq_hybrid import PU, QU  # noqa: E402

FRACS = (0.125, 0.25, 0.375, 0.5, 0.625, 0.75, 0.875)


def sample(pts, p0, q1):
    q = np.array([p[0] for p in pts]); p = np.array([p[1] for p in pts])
    out = [[0.0, p0]]
    for f in FRACS:
        out.append([f * q1, float(np.interp(f * q1, q, p))])
    return out + [[q1, 0.0]]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("map"); ap.add_argument("out"); ap.add_argument("--ov"); ap.add_argument("--gate", type=float, default=0.10)
    ap.add_argument("--accessed", default=time.strftime("%Y-%m-%d"))
    a = ap.parse_args()
    import logging
    from rapidocr import RapidOCR
    logging.getLogger("RapidOCR").setLevel(logging.ERROR)
    ocr = RapidOCR(params={"Global.log_level": "error"})
    fans = {r["id"]: r for r in json.load(open(os.path.join(HERE, "..", "data", "fans.json")))["fans"]}
    cache, out, why = {}, [], {}
    for m in json.load(open(a.map)):
        r = fans.get(m["id"])
        if not r or r.get("pq_curve") or not r.get("airflow_max_m3h") or not r.get("pressure_max_Pa"):
            continue
        if m["image"] not in cache:
            img = cv2.imread(m["image"])
            cache[m["image"]] = C.color_curves(img, ocr) if img is not None else ([], {"why": "unreadable"})
        curves, ch = cache[m["image"]]
        sc = []
        for c in curves:
            e = C.ends(c["pts"], ch)
            if not e:
                continue
            xu, xs, _ = unit_for(e[1], r["airflow_max_m3h"], QU, None)
            yu, ys, _ = unit_for(e[0], r["pressure_max_Pa"], PU, None)
            if not xu or not yu:
                continue
            eq, ep = e[1] * xs / r["airflow_max_m3h"] - 1, e[0] * ys / r["pressure_max_Pa"] - 1
            sc.append((max(abs(eq), abs(ep)), eq, ep, c, e, (xu, xs), (yu, ys)))
        sc.sort(key=lambda t: t[0])
        gate = a.gate if len(curves) == 1 else min(a.gate, 0.05)   # several curves: a missed one's neighbour must not pass
        if not sc or sc[0][0] > gate:
            why.setdefault(ch.get("why") or ("no curve" if not curves else "no curve within gate"), []).append(r["name"]); continue
        if len(sc) > 1 and sc[1][0] <= gate and sc[1][0] < 2 * sc[0][0] + 0.01:
            why.setdefault("ambiguous", []).append(r["name"]); continue
        _, eq, ep, c, (p0, q1), (xu, xs), (yu, ys) = sc[0]
        pts = [[rnd(q * xs), rnd(max(0.0, p) * ys)] for q, p in sample(c["pts"], p0, q1)]
        out.append({"id": r["id"], "vendor": r["vendor"], "name": r["name"], "vendor_id": r["vendor_id"], "seller_role": r.get("seller_role"),
                    "pq_curve": pts, "sources": [{"url": m["url"], "kind": "product", "accessed": a.accessed}], "field_src": {"pq_curve": 0},
                    "flags": ["from_drawing:pq_curve", "traced:pq_curve"] + (["converted_units:pq_curve"] if xs != 1 or ys != 1 else []),
                    "notes": (f"P-Q curve traced from the maker's raster chart image (linked from {m.get('page') or 'the product page'}) with the "
                              f"colour tracer (fans/tools/pq_color.py: axes from {len(ch['xlab'])} x and {len(ch['ylab'])} y tick labels read by OCR, "
                              f"curves separated by colour; {len(curves)} coloured curve(s) on the chart, the one whose ends match this model's rated "
                              f"values taken). Axes {xu} vs {yu} (units from the table ratio). Check against the table: free-air end {eq:+.1%}, "
                              f"shut-off end {ep:+.1%} (gate {gate:.0%}{' on a multi-curve chart' if len(curves) > 1 else ''}). 9 points: shut-off, 12.5 % steps of free air, free air; converted to [m3/h, Pa]."),
                    "_err": [eq, ep], "_file": os.path.basename(m["image"])})
        if a.ov:
            os.makedirs(a.ov, exist_ok=True)
            img = cv2.resize(cv2.imread(m["image"]), None, fx=2, fy=2, interpolation=cv2.INTER_CUBIC)
            fa, fb = ch["fx"][:2]; fc, fd = ch["fy"][:2]
            for q, p in sample(c["pts"], p0, q1):
                cv2.circle(img, (int(round((q - fa) / fb)), int(round((p - fc) / fd))), 6, (0, 0, 255), 2)
            cv2.imwrite(os.path.join(a.ov, r["id"] + ".png"), img)
    json.dump(out, open(a.out, "w"), indent=1, ensure_ascii=False)
    print(f"{len(out)} filled; " + "; ".join(f"{k} {len(v)}" for k, v in why.items()))
    if out:
        e = sorted(max(abs(v) for v in o["_err"]) for o in out)
        print(f"  worst-end error median {e[len(e) // 2]:.2%}, p90 {e[int(0.9 * (len(e) - 1))]:.2%}, max {e[-1]:.2%}")


if __name__ == "__main__":
    main()
