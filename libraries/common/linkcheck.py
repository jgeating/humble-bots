#!/usr/bin/env python3
"""Source and link integrity for a built library (arms, actuators or any record list with sources/field_src).

    python3 libraries/common/linkcheck.py <built.json> <records key> [--online] [--strict]

Offline checks (always): every source has an http(s) URL and an access date; every field_src index points at a
source; every numeric top-level field listed in field_src exists. --online: one GET per unique URL (HEAD is often
refused), status recorded; a 403/429/login answer is reported as `refused` and never retried another way.
Writes <library>/reviews/linkcheck.md next to the built file's library. Exit 1 with --strict on any offline error.
"""
import argparse
import collections
import json
import os
import re
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor

URL = re.compile(r"^https?://[^\s/]+\.[^\s/]+")


def offline(rows):
    errs = []
    for r in rows:
        srcs = r.get("sources") or []
        rid = r.get("id", "?")
        if not srcs:
            errs.append((rid, "no sources"))
        for i, s in enumerate(srcs):
            if not URL.match(s.get("url") or ""):
                errs.append((rid, f"source {i}: bad url {s.get('url')!r}"))
            if not s.get("accessed"):
                errs.append((rid, f"source {i}: no access date"))
        for f, i in (r.get("field_src") or {}).items():
            if not isinstance(i, int) or not 0 <= i < len(srcs):
                errs.append((rid, f"field_src {f} -> {i} out of range"))
            elif "." not in f and r.get(f) is None:
                errs.append((rid, f"field_src {f} cites a value the record does not hold"))
    return errs


def status(u):
    req = urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0 (linkcheck)"})
    try:
        with urllib.request.urlopen(req, timeout=20) as resp:
            return resp.status
    except urllib.error.HTTPError as e:
        return e.code
    except Exception as e:  # DNS, TLS, timeout
        return type(e).__name__


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("built")
    ap.add_argument("key")
    ap.add_argument("--online", action="store_true")
    ap.add_argument("--strict", action="store_true")
    a = ap.parse_args()
    rows = json.load(open(a.built, encoding="utf-8"))[a.key]
    errs = offline(rows)
    lib = os.path.dirname(os.path.dirname(os.path.abspath(a.built)))
    out = [f"# Link check: {os.path.basename(a.built)} ({len(rows)} records)", "",
           f"Offline problems: {len(errs)}.", ""]
    out += [f"- `{rid}`: {m}" for rid, m in errs[:200]]
    if a.online:
        urls = sorted({s["url"] for r in rows for s in r.get("sources") or [] if URL.match(s.get("url") or "")})
        with ThreadPoolExecutor(12) as ex:
            st = dict(zip(urls, ex.map(status, urls)))
        kind = lambda c: "ok" if c == 200 or (isinstance(c, int) and 300 <= c < 400) else "refused" if c in (401, 403, 429) else "dead" if c in (404, 410) else "error"
        tally = collections.Counter(kind(c) for c in st.values())
        out += ["", f"Online: {len(urls)} URLs: " + ", ".join(f"{k} {v}" for k, v in tally.most_common()) + ".", ""]
        out += [f"- {kind(c)} {c}: {u}" for u, c in sorted(st.items()) if kind(c) != "ok"]
    os.makedirs(os.path.join(lib, "reviews"), exist_ok=True)
    open(os.path.join(lib, "reviews", "linkcheck.md"), "w").write("\n".join(out) + "\n")
    print("\n".join(out[:4]))
    return 1 if (a.strict and errs) else 0


if __name__ == "__main__":
    sys.exit(main())
