"""Add P-Q curves read from a maker catalogue's vector charts to existing records, by endpoint match.
usage: add_pq_catalog.py recs.json catalog.pdf catalog_url qscale qunit out.json [pages_window]
  qscale: multiply chart x by this to get m3/h (60 for m3/min, 1.699011 for CFM); y must be Pa (pscale 1) or inH2O (set env PSCALE).
For each record (airflow_max_m3h, pressure_max_Pa): pages whose text contains the model number, plus the next page;
every full curve on those pages whose free-air end is within 4 % and shut-off end within 8 % of the record's values;
the closest wins. Records already carrying a pq_curve are left alone."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import pymupdf, pq_vector as P
recs = json.load(open(sys.argv[1])); doc = pymupdf.open(sys.argv[2]); url = sys.argv[3]
qs = float(sys.argv[4]); qunit = sys.argv[5]; out = sys.argv[6]; win = int(sys.argv[7]) if len(sys.argv) > 7 else 1
ps = float(os.environ.get("PSCALE", "1")); punit = os.environ.get("PUNIT", "Pa")
text = [p.get_text() for p in doc]
cache = {}
def curves(i):
    if i not in cache:
        cache[i] = [c for ch in P.charts(doc[i]) for c in ch["curves"] if P.full(c)] if 0 <= i < len(doc) else []
    return cache[i]
n = 0; errs = []; miss = []
for r in recs:
    if r.get("pq_curve") or not r.get("airflow_max_m3h") or not r.get("pressure_max_Pa"):
        continue
    key = re.sub(r"\(.*?\)", "", r["name"]).strip()
    pages = [i for i, t in enumerate(text) if key in t]
    # variant suffixes printed in brackets, e.g. San Ace ribless "9GA0312P3K001(1)" = 9GA0312P3K0011: also search the base
    if len(key) > 6:
        pages += [i for i, t in enumerate(text) if key[:-1] in t and i not in pages]
    if not pages:
        miss.append(r["name"] + " (not in catalogue)"); continue
    q, p = r["airflow_max_m3h"] / qs, r["pressure_max_Pa"] / ps
    best = None
    for i in sorted({j for i in pages for j in range(i, i + win + 1)}):
        for c in curves(i):
            p0, q1 = P.ends(c)
            eq, ep = abs(q1 - q) / q, abs(p0 - p) / p
            if eq <= 0.04 and ep <= 0.08 and (best is None or eq + ep < best[0]):
                best = (eq + ep, eq, ep, i, c)
    if not best:
        miss.append(r["name"] + f" (pages {[i + 1 for i in pages]})"); continue
    _, eq, ep, i, c = best
    pts = P.sample(c)
    r["pq_curve"] = [[round(x * qs, 2 if x * qs < 10 else 1), round(y * ps, 1)] for x, y in pts]
    if not any(s["url"] == url for s in r["sources"]):
        r["sources"].append({"url": url, "kind": "catalog", "accessed": "2026-12-15"})
    r["field_src"]["pq_curve"] = [s["url"] for s in r["sources"]].index(url)
    r["flags"] += ["from_drawing:pq_curve"] + (["converted_units:pq_curve"] if qs != 1 or ps != 1 else [])
    r["notes"] += (f" P-Q curve read from the vector chart path on catalogue page {i + 1} (axes {qunit} vs {punit}); the curve whose "
                   f"ends match this model's rated values (free air within {eq:.1%}, shut-off within {ep:.1%}), i.e. the rated-voltage / "
                   f"100 % PWM curve; sampled at its first point then 12.5 % steps of free air, converted to [m3/h, Pa].")
    errs.append((eq, ep)); n += 1
json.dump(recs, open(out, "w"), indent=1)
print(f"{n} curves added of {len(recs)}; mean err q {sum(a for a,_ in errs)/max(1,len(errs)):.4f} p {sum(b for _,b in errs)/max(1,len(errs)):.4f}; missing {len(miss)}")
print("missing sample:", miss[:25])
