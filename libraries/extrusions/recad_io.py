"""Re-drawn sections (recad/<id>.json, written by tools/recad.py) as sections the build can use, without shapely.

    sketch_hash(doc)  -> the stamp tools/recad.py writes; the build refuses compiled loops whose sketch changed since
    load(dir)         -> {record id: (section, problems)}; section is None when the file cannot be used
Only <dir>/*.json is read: recad/draft/ holds sketches that do not match their drawing yet (overlay beyond tolerance).
A section is "approx" when any parameter was measured off the picture (source "scaled") rather than printed on it.
"""
import glob
import hashlib
import json
import os


def sketch_hash(doc):
    keep = {k: doc.get(k) for k in ("id", "params", "sketch", "fillet")}
    return hashlib.sha256(json.dumps(keep, sort_keys=True).encode()).hexdigest()[:16]


def load(folder):
    out = {}
    for f in sorted(glob.glob(os.path.join(folder, "*.json"))):
        doc = json.load(open(f))
        c, rel = doc.get("compiled") or {}, "recad/" + os.path.basename(f)
        probs = list(c.get("problems") or [])
        if not c.get("outer"):
            probs.append("not compiled: run tools/recad.py")
        elif c.get("hash") != sketch_hash(doc):
            probs.append("sketch changed since it was compiled: run tools/recad.py")
        sec = None if probs else {
            "basis": "redrawn_drawing", "source": doc["source"], "by": doc["by"], "checked_by": doc.get("checked_by"),
            "maker": doc.get("maker"), "outer": c["outer"], "holes": c["holes"], "file": rel,
            "checks": c.get("checks", {}), "reference": doc.get("reference"),
            "approx": any(isinstance(v, list) and len(v) > 1 and v[1] == "scaled" for v in (doc.get("params") or {}).values())}
        out[doc["id"]] = (sec, [f"recad:{p}" for p in probs])
    return out
