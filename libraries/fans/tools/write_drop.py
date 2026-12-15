"""Wrap records into the SCHEMA_COMMON drop envelope. usage: write_drop.py meta.json records.json [more.json ...] out.json
meta.json holds drop, author, date, searched, blocked, leads, coverage, makers (records come from the other files)."""
import json, sys
meta = json.load(open(sys.argv[1])); recs = []
for f in sys.argv[2:-1]:
    recs += json.load(open(f))
ids = set(); out = []
for r in recs:
    if r["id"] in ids: continue
    ids.add(r["id"]); out.append(r)
meta["records"] = out
for c in meta.get("coverage", []):
    c.setdefault("new_records", len(out))
json.dump(meta, open(sys.argv[-1], "w"), indent=1, ensure_ascii=False)
print(len(out), "records ->", sys.argv[-1])
