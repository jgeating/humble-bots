"""The build steps every benchmark library repeats, so a library's builder holds only its schema and its physics.

A builder (see template/build_LIB.py) defines NUM_FIELDS, TEXT_FIELDS, PLAUSIBLE, a clean(raw, drop) that calls
clean_base, a dup_key(r), a merge_dup(base, new) that calls rec.merge, and a derive(r); then it calls, in order:

    drops = rec.load_drops([<lib>/drops/*.json], REPO)
    rows, problems = ingest(drops, clean, dup_key, merge_dup)
    unique_ids(rows); problems += spotcheck(rows, <lib>/reviews)
    ... per row: rec.implausible, derive, cited_but_null, rec.tier ...
    write(<lib dir>, "<name>", "<rows key>", rows, meta, registry_rows)   # data/, explorer/, viewer files

Nothing here changes a value a drop filed: problems are reported, findings become flags.
"""
import argparse
import datetime
import glob
import json
import os
import re
import shutil
import sys

from . import records as rec

COMMON = os.path.dirname(os.path.abspath(__file__))
VIEWER = ("scatter.js", "scatter.css", "mobile.css", "mobile.js")  # copied beside every library page; common/explorer/ is the truth


def clean_base(raw, drop, num_fields, required, id_parts, fx=None, price=None):
    """The part of clean() every library shares: numbers coerced, required fields checked, id slugged from id_parts,
    sources normalised and tagged with the drop, flags/drops lists started; optional currency conversion.
    price = (usd_field, unit_required or None). Returns (row, problems); row is None when a required field is missing."""
    r = dict(raw)
    for f in num_fields:
        if f in r:
            r[f] = rec.num(r[f])
    miss = [f for f in required if not (r.get(f) if isinstance(f, str) else any(r.get(x) for x in f))]
    if miss:
        return None, ["missing " + ", ".join(f if isinstance(f, str) else "/".join(f) for f in miss)]
    r["id"] = rec.slug(r.get("id") or "_".join(str(next((r[x] for x in (p if isinstance(p, tuple) else (p,)) if r.get(x)), ""))
                                               for p in id_parts))
    probs = []
    if fx and price:
        usd, unit = price
        cur, p = (r.get("price_currency_orig") or "").upper(), rec.num(r.get("price_orig"))
        if r.get(usd) is None and p and cur in fx and cur != "USD" and (unit is None or (r.get("price_unit") or "") == unit):
            r[usd] = round(p * fx[cur], 2)
            r.setdefault("flags", []).append(f"price_converted_{cur.lower()}")
    srcs = r.get("sources") or []
    if not srcs:
        probs.append("no sources")
    r["sources"] = [s if isinstance(s, dict) else {"url": str(s)} for s in srcs]
    for s in r["sources"]:
        s.setdefault("drop", drop)
    r["flags"] = list(r.get("flags") or [])
    r["drops"] = [drop]
    return r, probs


def enum(r, field, allowed, default, aliases=None):
    """Normalise a category-like text field to one of allowed (after aliases); unknown -> default + a problem."""
    v = (r.get(field) or "").lower().replace("-", "_").replace(" ", "_").replace("/", "_") or default
    v = (aliases or {}).get(v, v)
    if v is not None and v not in allowed:
        r[field] = default
        return [f"{field} '{v}' -> {default}"]
    r[field] = v
    return []


def ingest(drops, clean, dup_key, merge_dup, label=lambda raw: raw.get("id") or raw.get("name") or "?"):
    """Clean every record of every drop and fold duplicates (same dup_key) into the first one seen."""
    rows, problems, by_key = [], [], {}
    for d in drops:
        if "error" in d:
            problems.append(f"{d['path']}: {d['error']}")
            continue
        for raw in d.get("records", []):
            r, pr = clean(raw, d["drop"])
            problems += [f"{d['path']}: {label(raw)}: {x}" for x in pr]
            if r is None:
                continue
            k = dup_key(r)
            if k in by_key:
                merge_dup(by_key[k], r)
            else:
                by_key[k] = r
                rows.append(r)
    return rows, problems


def unique_ids(rows):
    seen = set()
    for r in rows:
        while r["id"] in seen:
            r["id"] += "_b"
        seen.add(r["id"])


def spotcheck(rows, reviews_dir, ids=lambda r: r.get("ids") or [r["id"]]):
    """Spot-check findings from reviews/*_spotcheck_flags.json ride on the record as flags; the data stays as filed.
    File format: {"flags": {"<record id>": ["spotcheck:..."]}, "patterns": {"<regex on id>": ["spotcheck:..."]}}."""
    spot, pats = {}, {}
    for f in sorted(glob.glob(os.path.join(reviews_dir, "*_spotcheck_flags.json"))):
        j = json.load(open(f, encoding="utf-8"))
        for rid, fl in j.get("flags", {}).items():
            spot.setdefault(rid, []).extend(fl)
        for rx, fl in j.get("patterns", {}).items():
            pats.setdefault(rx, []).extend(fl)
    for r in rows:
        r["flags"] += [f for i in ids(r) for f in spot.pop(i, [])] + [f for rx, fl in pats.items() if re.search(rx, r["id"]) for f in fl]
    return [f"spot-check flag for unknown id {rid}" for rid in spot]


def cited_but_null(r):
    """A field_src entry whose value the drop left null moves to field_src_null and is flagged (linkcheck --strict)."""
    for f in [f for f in (r.get("field_src") or {}) if "." not in f and r.get(f) is None]:
        r.setdefault("field_src_null", {})[f] = r["field_src"].pop(f)
        r["flags"].append(f"cited_but_null:{f}")


def drops_meta(drops):
    return [{"drop": d.get("drop"), "path": d["path"], "n": len(d.get("records", [])), "author": d.get("author"),
             "date": d.get("date"), "blocked": d.get("blocked", []), "leads": d.get("leads", [])} for d in drops]


def today():
    return datetime.date.today().isoformat()


def registry(rows, num_fields, keys, note, extra=None, more_missing=None):
    """data/registry.json body: what is already ingested and which numbers each record still lacks (for sweeps).
    extra(r) -> dict of more keys per record; more_missing(r) -> list of non-numeric gaps (e.g. ["joints"])."""
    return {"built": today(), "n": len(rows), "note": note,
            "records": [dict({k: r.get(k) for k in keys}, **(extra(r) if extra else {}),
                             missing=[k for k in num_fields if r.get(k) is None] + (more_missing(r) if more_missing else []))
                        for r in rows]}


def copy_viewer(explorer_dir, files=VIEWER):
    os.makedirs(explorer_dir, exist_ok=True)
    for f in files:
        shutil.copy(os.path.join(COMMON, "explorer", f), os.path.join(explorer_dir, f))


def write(lib_dir, name, rows_key, rows, meta, reg, explorer_rows=None):
    """data/<name>.json (indented, diffable), data/registry.json, explorer/<name>.json (compact) and the viewer."""
    out, expl = os.path.join(lib_dir, "data"), os.path.join(lib_dir, "explorer")
    os.makedirs(out, exist_ok=True)
    json.dump({"meta": meta, rows_key: rows}, open(os.path.join(out, name + ".json"), "w"), ensure_ascii=False, indent=0)
    json.dump(reg, open(os.path.join(out, "registry.json"), "w"), ensure_ascii=False, indent=0)
    copy_viewer(expl)
    if explorer_rows is None:
        shutil.copy(os.path.join(out, name + ".json"), os.path.join(expl, name + ".json"))
    else:
        json.dump({"meta": meta, rows_key: explorer_rows}, open(os.path.join(expl, name + ".json"), "w"), ensure_ascii=False)


def report(summary, problems, check):
    print(summary)
    for p in problems[:40]:
        print("  !", p)
    return 1 if (check and problems) else 0


def main(build):
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="exit 1 on any schema problem")
    sys.exit(build(ap.parse_args().check))
