#!/usr/bin/env python3
"""Fetch the datasheets / CAD files / DXFs the records already link to, save them in the private archive, log them.

    python3 common/tools/cache_files.py --lib fans --kind datasheet --limit 200
    python3 common/tools/cache_files.py --lib actuators --kind cad
    python3 common/tools/cache_files.py --lib extrusions --kind dxf --dry      # list what it would fetch

No model is involved: this is plain HTTP, so it costs no credits. Agents (and the costly models) are only for
finding a file nobody links to yet, and for reading it.

Candidates are URLs in a record's sources / links / drawing that look like the kind (PDF for datasheets, STEP /
IGES / DXF / zip with CAD in the name for CAD); each URL is fetched once per library even when many records share it.
A file is kept only when its first bytes prove the type (%PDF, ISO-10303, a DXF SECTION, a zip). Saved to
$VENDOR_FILES/<vendor_id>/<lib>/<name> (default ../geats/vendor-files beside this repo, as common/fetch.sh) with a
SOURCES.json line; the public ledger <lib>/data/files.json gets the url, status, sha256 and size, never a local path.
One request at a time per host, 1.5 s apart; hosts in parallel. Polite UA, no logins, no cookies.
"""
import argparse
import concurrent.futures as cf
import datetime
import glob
import hashlib
import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
LIBS = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, LIBS)
from common import files  # noqa: E402

DATA = {"actuators": ("actuators/data/actuators.json", "actuators"), "arms": ("arms/data/arms.json", "arms"),
        "fans": ("fans/data/fans.json", "fans"), "extrusions": ("extrusions/data/extrusions.json", "profiles"),
        "gearboxes": ("gearboxes/data/gearboxes.json", "gearboxes"),
        "linear_transmissions": ("linear_transmissions/data/linear_transmissions.json", "linear_transmissions"),
        "motors": ("actuators/data/motors_compact.json", None)}
PATTERNS = {"datasheet": re.compile(r"\.pdf(\?|#|$)", re.I),
            "cad": re.compile(r"\.(step|stp|igs|iges|x_t|sldprt)(\?|$)|(cad|3d|step)[^/]*\.zip(\?|$)", re.I),
            "dxf": re.compile(r"\.(dxf|dwg)(\?|$)|dxf[^/]*\.zip(\?|$)", re.I)}
MAGIC = {"datasheet": (b"%PDF",), "cad": (b"ISO-10303", b"PK\x03\x04", b"IGES", b"**PRO"),
         "dxf": (b"  0\r\nSECTION", b"  0\nSECTION", b"0\r\nSECTION", b"0\nSECTION", b"PK\x03\x04", b"AC10")}
MAX = 80 << 20
UA = "Mozilla/5.0 (compatible; parts-library-archiver/1.0)"


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", (s or "").lower()).strip("-") or "unknown"


def rows(lib):
    f, k = DATA[lib]
    j = json.load(open(os.path.join(LIBS, f), encoding="utf-8"))
    return j if k is None else j[k]


def urls_of(r):
    out = [s.get("url") for s in r.get("sources") or [] if isinstance(s, dict)]
    lk = r.get("links") or {}
    if isinstance(lk, dict):
        out += [v for v in lk.values() if isinstance(v, str)]
        out += [d.get("url") for d in lk.get("distributors") or [] if isinstance(d, dict)]
    if isinstance(r.get("drawing"), dict):
        out.append(r["drawing"].get("url"))
    out.append(r.get("url"))
    return [u for u in out if isinstance(u, str) and u.startswith("http")]


def candidates(lib, kind):
    """{url: (vendor_id, [rids])} for this kind, minus URLs the ledger already settled."""
    led = files.load(lib)
    out = {}
    for r in rows(lib):
        vid = slug(r.get("vendor_id") or r.get("vendor") or r.get("supplier"))
        for u in urls_of(r):
            if PATTERNS[kind].search(u) and not any(e["kind"] == kind for e in led["by_url"].get(u, [])):
                out.setdefault(u, (vid, []))[1].append(r.get("id"))
    return out


LEAD_STATUS = {"login": "login", "form": "rfq", "page": "blocked", "none": "none"}


def from_leads(lib, kind, path, by):
    """Direct files -> candidates {url: (vendor_id, ids)}; gated or absent makers -> one ledger entry per maker."""
    cand, gated = {}, []
    for l in json.load(open(path, encoding="utf-8")):
        if l.get("library") != lib or l.get("kind") != kind:
            continue
        vid = slug(l.get("maker"))
        ids = sorted({i for f in l.get("files") or [] for i in f.get("ids") or []} | set(l.get("ids") or []))
        if l["status"] == "direct":
            for f in l.get("files") or []:
                cand.setdefault(f["url"], (vid, []))[1].extend(f.get("ids") or [])
        elif l["status"] in LEAD_STATUS:
            rid = ids or [r["id"] for r in rows(lib) if slug(r.get("vendor") or r.get("supplier")) == vid]
            e = {"kind": kind, "status": LEAD_STATUS[l["status"]], "rid": rid, "vendor_id": vid, "date": today(), "by": by}
            if l.get("page"):
                e["url"] = l["page"]
            gated.append(e)
    files.add(lib, gated)
    print(f"{len(gated)} makers logged without a file")
    return cand


def fetch(url, kind):
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "*/*"})
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            body = resp.read(MAX + 1)
    except urllib.error.HTTPError as e:
        return ("blocked" if e.code in (401, 403, 429) else "gone"), None, f"HTTP {e.code}"
    except Exception as e:  # noqa: BLE001  network trouble is a result, not a crash
        return "error", None, type(e).__name__
    if len(body) > MAX:
        return "error", None, "larger than 80 MB"
    head = body[:64].lstrip()
    if not any(head.startswith(m) or m in body[:512] for m in MAGIC[kind]):
        return "gone", None, "not the file it claims to be (an HTML page or an error)"
    return "cached", body, None


def name_for(url):
    base = os.path.basename(urllib.parse.urlparse(url).path) or "file"
    base = re.sub(r"[^A-Za-z0-9._-]+", "_", urllib.parse.unquote(base))[-80:]
    return hashlib.sha1(url.encode()).hexdigest()[:8] + "_" + base


def store(root, vid, lib, url, body):
    d = os.path.join(root, vid, lib)
    os.makedirs(d, exist_ok=True)
    fn = name_for(url)
    with open(os.path.join(d, fn), "wb") as f:
        f.write(body)
    sha = hashlib.sha256(body).hexdigest()
    sp = os.path.join(root, vid, "SOURCES.json")
    lst = json.load(open(sp)) if os.path.exists(sp) else []
    rel = f"{lib}/{fn}"
    lst = [x for x in lst if x.get("file") != rel] + [{"file": rel, "url": url, "accessed": today(), "sha256": sha}]
    json.dump(lst, open(sp, "w"), indent=1)
    return f"{vid}/{rel}", sha


def adopt(root, lib, kind, cand, by, write=True):
    """URLs some earlier fetch already saved in the archive (any vendor's SOURCES.json): logged, not fetched again."""
    have = {}
    for sp in glob.glob(os.path.join(root, "*", "SOURCES.json")):
        try:
            lst = json.load(open(sp))
        except ValueError:
            continue
        vid = os.path.basename(os.path.dirname(sp))
        for x in lst if isinstance(lst, list) else []:
            f = os.path.join(root, vid, x.get("file") or "")
            if x.get("url") in cand and os.path.isfile(f):
                have[x["url"]] = {"kind": kind, "url": x["url"], "status": "cached", "vendor_id": vid,
                                  "file": f"{vid}/{x['file']}", "sha256": x.get("sha256"), "bytes": os.path.getsize(f),
                                  "date": x.get("accessed") or today(), "by": by}
    if have and write:
        files.add(lib, list(have.values()))
        for u in have:
            cand.pop(u)
    print(f"{len(have)} already in the archive, logged")
    return len(have)


def today():
    return datetime.date.today().isoformat()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--lib", required=True, choices=sorted(DATA))
    ap.add_argument("--kind", required=True, choices=sorted(PATTERNS))
    ap.add_argument("--limit", type=int, default=0, help="at most this many URLs (0 = all)")
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("--by", default="cache_files")
    ap.add_argument("--leads", help="a search agent's leads file: [{library, maker, status, kind, files: [{url, ids}], "
                    "page, note}]; direct files are fetched, the rest logged per record (login / rfq / blocked / none)")
    a = ap.parse_args()
    root = os.environ.get("VENDOR_FILES") or os.path.join(os.path.dirname(os.path.dirname(LIBS)), "geats", "vendor-files")
    if not os.path.isdir(root):
        sys.exit(f"no archive at {root}: set VENDOR_FILES")
    cand = candidates(a.lib, a.kind) if not a.leads else from_leads(a.lib, a.kind, a.leads, a.by)
    adopted = adopt(root, a.lib, a.kind, cand, a.by, write=not a.dry)
    todo = list(cand.items())[: a.limit or None]
    print(f"{len(cand)} {a.kind} URLs not in the ledger; fetching {len(todo)}")
    if a.dry:
        for u, (v, ids) in todo[:50]:
            print(f"  {v:28s} {len(ids):4d} rec  {u}")
        return 0
    by_host = {}
    for u, v in todo:
        by_host.setdefault(urllib.parse.urlparse(u).netloc, []).append((u, v))
    new, counts = [], {}

    def run_host(items):
        out = []
        for i, (u, (vid, ids)) in enumerate(items):
            if i:
                time.sleep(1.5)
            st, body, why = fetch(u, a.kind)
            e = {"kind": a.kind, "url": u, "status": st, "vendor_id": vid, "date": today(), "by": a.by,
                 "rid": sorted({i for i in ids if i})}
            if st == "cached":
                e["file"], e["sha256"] = store(root, vid, a.lib, u, body)
                e["bytes"] = len(body)
            elif why:
                e["note"] = why
            out.append(e)
        return out

    with cf.ThreadPoolExecutor(8) as ex:
        for res in ex.map(run_host, by_host.values()):
            for e in res:
                counts[e["status"]] = counts.get(e["status"], 0) + 1
                if e["status"] != "error":   # network trouble on our side is retried next run, not logged
                    new.append(e)
    files.add(a.lib, new)
    print(counts)
    return 0


if __name__ == "__main__":
    sys.exit(main())
