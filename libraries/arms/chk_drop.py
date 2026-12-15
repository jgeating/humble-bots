#!/usr/bin/env python3
"""Dry-check one arms drop without building (safe to run while others work; writes nothing).

    python3 chk_drop.py <drop.json>

For each record: MERGES-> existing id (same dup_key as build_arms.py) or NEW; clean() problems; numbers without
field_src; images entries malformed; summary flags; WILL CONFLICT when a merged value differs and the drop has no supersedes for it. Exit 1 on hard problems (bad JSON, no sources, bad images).
"""
import json, os, re, sys

REPO = os.path.abspath(os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", ".."))
sys.path.insert(0, os.path.join(REPO, "libraries", "arms"))
sys.path.insert(0, os.path.join(REPO, "libraries"))
import build_arms as B  # noqa: E402  (import does not build)
from common import records as rec  # noqa: E402

path = os.path.abspath(sys.argv[1])
d = json.load(open(path, encoding="utf-8"))
others = [x for x in rec.load_drops(B.DROP_GLOBS, REPO) if os.path.abspath(os.path.join(REPO, x.get("path", ""))) != path]
existing, olds = {}, {}
for x in others:
    for raw in x.get("records", []):
        r, _ = B.clean(dict(raw), x.get("drop", "?"))
        if r:
            existing.setdefault(B.dup_key(r), r["id"])
            olds.setdefault(B.dup_key(r), r)
hard, n_new, n_merge, n_img = 0, 0, 0, 0
for k in ("drop", "author", "date", "searched", "blocked", "leads", "coverage", "records"):
    if k not in d:
        print(f"ENVELOPE missing '{k}'"); hard += 1
seen = {}
for raw in d.get("records", []):
    r, probs = B.clean(json.loads(json.dumps(raw)), d.get("drop", "?"))
    if r is None:
        print(f"HARD {raw.get('vendor')} {raw.get('name')}: {probs}"); hard += 1; continue
    k = B.dup_key(r)
    tag = f"MERGES->{existing[k]}" if k in existing else "NEW"
    if k in seen:
        tag += f" (DUPLICATE in this drop of {seen[k]})"
    seen[k] = r["name"]
    n_merge += k in existing; n_new += k not in existing
    issues = list(probs)
    if k in olds:  # a differing value without supersedes stays a conflict: flag, it does not replace the old one
        sup = raw.get("supersedes") or {}
        for f in B.NUM_FIELDS:
            a, b = olds[k].get(f), r.get(f)
            if a is not None and b is not None and a != b and f not in sup:
                issues.append(f"WILL CONFLICT {f}: {a} -> {b} (add supersedes:{{{f}: reviews/<file>}} if this corrects it)")
    if not raw.get("category"):
        issues.append("no category")
    fs = raw.get("field_src") or {}
    for f in B.NUM_FIELDS:
        if raw.get(f) is not None and f not in fs:
            issues.append(f"no field_src:{f}")
    for f, i in fs.items():
        if not isinstance(i, int) or i >= len(raw.get("sources") or []):
            issues.append(f"bad field_src index {f}:{i}"); hard += 1
    for im in raw.get("images") or []:
        if not (isinstance(im, dict) and str(im.get("url", "")).startswith("http") and str(im.get("page", "")).startswith("http")):
            issues.append(f"BAD image entry {im}"); hard += 1
    n_img += bool(raw.get("images"))
    summ = any(B.SUMMARY_ONLY.search(str(f)) for f in raw.get("flags") or [])
    print(f"{tag:45s} {r['vendor'][:18]:18s} {r['name'][:28]:28s} img={len(raw.get('images') or [])} "
          f"R={raw.get('reach_mm')} P={raw.get('payload_kg')} {'summary' if summ else 'read'} {'; '.join(issues)}")
print(f"\n{len(d.get('records', []))} records: {n_merge} merge into existing, {n_new} new, {n_img} with images; hard problems {hard}")
sys.exit(1 if hard else 0)
