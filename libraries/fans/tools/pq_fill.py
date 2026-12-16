"""Fill P-Q curves for one maker's records from their vector datasheet PDFs (pq_hybrid), as fill records for a drop.

usage: python -I pq_fill.py <maker substring> <vendor-files dir> <out.json> [--ov DIR] [--ids a,b] [--gate 0.10]
                             [--catalog FILE URL] [--shard i/n]

Reads ../data/fans.json. For every record without a pq_curve, its datasheet PDF (a source URL ending in .pdf, found in
<vendor-files dir>/<vendor_id>/ by file name, or through that folder's SOURCES.json) is read page by page; every chart
gives curves in its own axis units. The curve whose free-air and shut-off ends match the record's rated airflow and
pressure within the gate (both) is sampled at 9 points and converted to [m3/h, Pa]. Ambiguous picks are skipped;
on a chart with several curves the gate is 5 % (pq_hybrid.pick). --catalog: one maker catalogue for every record,
read only on the pages that print the model name (and the page after).
Axis units come from the chart's own titles; when a title is unreadable the unit (one of the usual few, factors 1.7 to
25 apart) is the one that brings the curve end within 15 % of the table, and the note says so.
"""
import argparse, glob, json, os, re, sys, time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import pymupdf  # noqa: E402
import pq_hybrid as Hy  # noqa: E402
import pq_vector as P  # noqa: E402


def local_files(vf, vendor_id):
    d = os.path.join(vf, vendor_id or "")
    loc = {os.path.basename(f): f for f in glob.glob(os.path.join(d, "*"))}
    try:
        s = json.load(open(os.path.join(d, "SOURCES.json")))
    except (OSError, ValueError):
        s = []
    items = s if isinstance(s, list) else s.get("files", s)
    if isinstance(items, dict):
        items = [dict(file=k, **(v if isinstance(v, dict) else {"url": v})) for k, v in items.items()]
    for it in items:
        if isinstance(it, dict) and it.get("url"):
            fn = os.path.basename(it.get("file") or it.get("path") or it["url"])
            if os.path.exists(os.path.join(d, fn)):
                loc[it["url"]] = os.path.join(d, fn)
    return loc


def unit_for(v_chart, v_table, units, named):
    """The axis unit: the chart's own title when it brings the curve end near the table; else (title unread or
    misread by OCR) the unit among the few in use that does (factors 1.7-25 apart, so at most one can)."""
    if named in units and abs(v_chart * units[named] / v_table - 1) < 0.15:
        return named, units[named], "title"
    best = min(units.items(), key=lambda kv: abs(v_chart * kv[1] / v_table - 1))
    return (best[0], best[1], "table") if abs(v_chart * best[1] / v_table - 1) < 0.15 else (None, None, None)


def rnd(v):
    return round(v, 3) if v < 1 else round(v, 2) if v < 10 else round(v, 1)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("maker"); ap.add_argument("vf"); ap.add_argument("out")
    ap.add_argument("--ov"); ap.add_argument("--ids"); ap.add_argument("--gate", type=float, default=0.10)
    ap.add_argument("--accessed", default=time.strftime("%Y-%m-%d"))
    ap.add_argument("--shard", default="0/1", help="i/n: this process takes every n-th record from i (run n at once)")
    ap.add_argument("--catalog", nargs=2, metavar=("FILE", "URL"))
    a = ap.parse_args()
    import logging
    from rapidocr import RapidOCR
    logging.getLogger("RapidOCR").setLevel(logging.ERROR)
    ocr = RapidOCR(params={"Global.log_level": "error"})
    fans = json.load(open(os.path.join(HERE, "..", "data", "fans.json")))["fans"]
    ids = set(a.ids.split(",")) if a.ids else None
    recs = [r for r in fans if a.maker.lower() in (r.get("maker") or r["vendor"]).lower() and not r.get("pq_curve")
            and r.get("airflow_max_m3h") and r.get("pressure_max_Pa") and (ids is None or r["id"] in ids)]
    si, sn = map(int, a.shard.split("/"))
    recs = [r for k, r in enumerate(recs) if k % sn == si]
    cache, locs, out, why, texts = {}, {}, [], {}, {}

    def page_charts(f, i):
        if (f, i) not in cache:
            pg = pymupdf.open(f)[i]
            cache[(f, i)] = [ch for ch in Hy.charts(pg, ocr) if ch["curves"]]
        return cache[(f, i)]

    def pages_of(f, name):
        if f not in texts:
            texts[f] = [re.sub(r"[^A-Z0-9]", "", pg.get_text().upper()) for pg in pymupdf.open(f)]
        if not a.catalog:
            return range(min(30, len(texts[f])))
        key = re.sub(r"[^A-Z0-9]", "", re.sub(r"\(.*?\)", "", name).upper())
        hit = [i for i, t in enumerate(texts[f]) if key and key in t]
        return sorted({j for i in hit for j in (i, i + 1) if j < len(texts[f])})

    for r in recs:
        if r["vendor_id"] not in locs:
            locs[r["vendor_id"]] = local_files(a.vf, r["vendor_id"])
        loc = locs[r["vendor_id"]]
        if a.catalog:
            urls, loc = [a.catalog[1]], {a.catalog[1]: a.catalog[0]}
        else:
            urls = [s["url"] for s in r["sources"] if s["url"].lower().split("?")[0].endswith(".pdf")]
        hit = None
        for u in urls:
            f = loc.get(u) or loc.get(os.path.basename(u.split("?")[0]))
            if not f:
                why.setdefault("no local file", []).append(r["name"]); continue
            for pno, ch in [(i + 1, ch) for i in pages_of(f, r["name"]) for ch in page_charts(f, i)]:
                q_tab, p_tab = r["airflow_max_m3h"], r["pressure_max_Pa"]
                # chart units: try the named unit, else the table's ratio, per curve end
                for c in ch["curves"]:
                    p0, q1 = P.ends(c)
                    xu, xs, xh = unit_for(q1, q_tab, Hy.QU, ch["xunit"])
                    yu, ys, yh = unit_for(p0, p_tab, Hy.PU, ch["yunit"])
                    if xu and yu:
                        break
                else:
                    continue
                got = Hy.pick(ch["curves"], q_tab / xs, p_tab / ys, a.gate)
                if got and (hit is None or max(abs(got[1]), abs(got[2])) < max(abs(hit[1][1]), abs(hit[1][2]))):
                    hit = (u, got, pno, ch, (xu, xs, xh), (yu, ys, yh), f)
        if not hit:
            if urls and all((loc.get(u) or loc.get(os.path.basename(u))) for u in urls):
                why.setdefault("no curve within gate", []).append(r["name"])
            continue
        u, (c, eq, ep), pno, ch, (xu, xs, xh), (yu, ys, yh), f = hit
        pts = [[rnd(q * xs), rnd(p * ys)] for q, p in P.sample(c)]
        src = {"ocr": "tick labels read by OCR from the page rendered at 300 dpi", "ocr-blobs": "tick labels read one by one by OCR "
               "from the page rendered at 300 dpi"}.get(ch["label_src"], "tick labels from the PDF text")
        uh = "units from the chart's axis titles" if xh == yh == "title" else \
            f"units {'from the axis title' if xh == 'title' else 'from the table ratio'} (x), {'from the axis title' if yh == 'title' else 'from the table ratio'} (y)"
        out.append({"id": r["id"], "vendor": r["vendor"], "name": r["name"], "vendor_id": r["vendor_id"], "seller_role": r.get("seller_role"),
                    "pq_curve": pts, "sources": [{"url": u, "kind": "catalog" if a.catalog else "datasheet", "accessed": a.accessed}], "field_src": {"pq_curve": 0},
                    "flags": ["from_drawing:pq_curve"] + (["converted_units:pq_curve"] if xs != 1 or ys != 1 else []),
                    "notes": (f"P-Q curve vector-extracted from the chart path on PDF page {pno} (axes {xu} vs {yu}; {src}, each label pinned to its "
                              f"grid line; {uh}; {len(ch['curves'])} full curve(s) on the chart, the one whose ends match this model's rated values "
                              f"taken). Check against the table: free-air end {eq:+.1%}, shut-off end {ep:+.1%} (gate {a.gate if len(ch['curves']) == 1 else min(a.gate, 0.05):.0%}). 9 points: "
                              f"shut-off, 12.5 % steps of free air, free air; converted to [m3/h, Pa]."),
                    "_err": [eq, ep], "_file": os.path.basename(f), "_page": pno})
        if a.ov:
            ov_dir = a.ov; os.makedirs(ov_dir, exist_ok=True)
            overlay(hit, os.path.join(ov_dir, re.sub(r"\W", "_", r["id"]) + ".png"))
    json.dump(out, open(a.out, "w"), indent=1, ensure_ascii=False)
    print(f"{a.maker}: {len(recs)} records without a curve, {len(out)} filled; "
          + "; ".join(f"{k} {len(v)}" for k, v in why.items()))
    if out:
        e = sorted(max(abs(v) for v in o["_err"]) for o in out)
        print(f"  worst-end error median {e[len(e) // 2]:.2%}, p90 {e[int(0.9 * (len(e) - 1))]:.2%}, max {e[-1]:.2%}")


def overlay(hit, path):
    """Red dots: the 9 sampled points, drawn back through the axis map onto the rendered chart."""
    u, (c, _, _), pno, ch, _, _, f = hit
    pg = pymupdf.open(f)[pno - 1]
    (a0, b0), (c0, d0) = ch["fx"], ch["fy"]
    for q, p in P.sample(c):
        pg.draw_circle(((q - a0) / b0, (p - c0) / d0), 1.4, color=(1, 0, 0), fill=(1, 0, 0))
    R = ch["rect"]
    pg.get_pixmap(dpi=220, clip=pymupdf.Rect(R.x0 - 60, R.y0 - 25, R.x1 + 60, R.y1 + 35) & pg.rect).save(path)


if __name__ == "__main__":
    main()
