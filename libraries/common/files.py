"""The file ledger: which datasheets, CAD models, DXFs and photos were fetched or searched for, per library.

<lib>/data/files.json = {"entries": [ {kind, status, url?, rid?, vendor_id?, sha256?, bytes?, file?, date, by, note?} ]}
    kind    datasheet | cad | dxf | photo
    status  cached   the file is saved in the private archive (sha256, bytes, file = path inside the archive)
            none     searched, the maker publishes none (rid = the record searched for; note = where we looked)
            login | rfq | blocked   a person can get it (LOGIN_QUEUE.md)
            gone     the link is dead (HTTP 404/410) or is not the file it claims to be
The raw files never come into this public repository (owner 2026-12-15): only this ledger does. The archive lives
in the private vendor-files checkout (VENDOR_FILES, as common/fetch.sh), laid out <vendor_id>/<file> with one
SOURCES.json per vendor (url, accessed, sha256).

Agents add "none" / "login" / "rfq" entries with add(); common/tools/cache_files.py adds the fetched ones.
"""
import json
import os

LIBS = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
KINDS = ("datasheet", "cad", "dxf", "photo")
STATUS = ("cached", "none", "login", "rfq", "blocked", "gone")


def path(lib):
    return os.path.join(LIBS, lib, "data", "files.json")


def read(lib):
    p = path(lib)
    return json.load(open(p, encoding="utf-8")) if os.path.exists(p) else {"entries": []}


def load(lib):
    """The ledger indexed for lookups: {"entries", "by_url": {url: [e]}, "by_rid": {rid: [e]}}."""
    j = read(lib)
    by_url, by_rid = {}, {}
    for e in j["entries"]:
        if e.get("url"):
            by_url.setdefault(e["url"], []).append(e)
        for rid in ([e["rid"]] if isinstance(e.get("rid"), str) else e.get("rid") or []):
            by_rid.setdefault(rid, []).append(e)
    return {"entries": j["entries"], "by_url": by_url, "by_rid": by_rid}


def save(lib, entries):
    for e in entries:
        assert e.get("kind") in KINDS and e.get("status") in STATUS, e
        assert not str(e.get("file") or "").startswith("/"), "archive paths are relative"
    entries = sorted(entries, key=lambda e: (e["kind"], e.get("url") or "", str(e.get("rid") or "")))
    os.makedirs(os.path.dirname(path(lib)), exist_ok=True)
    with open(path(lib), "w", encoding="utf-8") as f:
        json.dump({"entries": entries}, f, ensure_ascii=False, indent=0)


def add(lib, new):
    """Add or replace entries (same kind + url, or same kind + rid when there is no url)."""
    j = read(lib)
    key = lambda e: (e["kind"], e.get("url") or "", "" if e.get("url") else json.dumps(e.get("rid")))
    keep = {key(e): e for e in j["entries"]}
    for e in new:
        keep[key(e)] = e
    save(lib, list(keep.values()))
