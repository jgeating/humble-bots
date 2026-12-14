"""Makers found through AliExpress (stage 1) and whether each was looked up directly (stage 2), for SEARCHED.md.

Two sources, merged by normalised maker name:
  - explicit: a drop's top-level `makers` list (prompts/aliexpress_two_stage.md):
      {"name", "found_via": "aliexpress", "listings": [url], "store": "...",
       "stage2": {"status": "done|partial|blocked|no_site|pending", "sites": [url], "got": "datasheet, drawing, CAD", "notes": "..."}}
  - derived: any record whose sources include an AliExpress URL names its vendor / supplier / maker. Its stage 2 is
    "direct source on file" when some record of that maker cites a non-marketplace page, else "not chased".
"""
import re
from collections import defaultdict
from urllib.parse import urlparse

MARKET = re.compile(r"aliexpress|alibaba|made-in-china|1688|taobao|tmall|amazon|ebay|tradekey|globalsources|indiamart|temu", re.I)
GENERIC = re.compile(r"^(unbranded|unknown|generic|no brand|aliexpress)", re.I)


def _urls(r):
    for s in r.get("sources") or []:
        u = s.get("url") if isinstance(s, dict) else s
        if isinstance(u, str):
            yield u


def _key(name):
    return re.sub(r"[^a-z0-9]", "", name.lower().split("(")[0])


def collect(drops):
    m = defaultdict(lambda: {"name": "", "first": "", "listings": set(), "direct": False, "stage2": None, "by": set()})
    for d in drops:
        date = d.get("date") or ""
        for r in d.get("records") or []:
            if not isinstance(r, dict):
                continue
            name = str(r.get("vendor") or r.get("supplier") or r.get("maker") or "").strip()
            if not name or GENERIC.match(name):
                continue
            urls = list(_urls(r))
            e = m[_key(name)]
            e["name"] = e["name"] or name
            if any(not MARKET.search(urlparse(u).netloc) for u in urls):
                e["direct"] = True
            ali = [u for u in urls if "aliexpress" in u]
            if ali:
                e["listings"].update(ali)
                e["first"] = min(filter(None, [e["first"], date])) if e["first"] else date
        for x in d.get("makers") or []:
            if not isinstance(x, dict) or not x.get("name"):
                continue
            e = m[_key(x["name"])]
            e["name"] = e["name"] or x["name"]
            e["listings"].update(x.get("listings") or [])
            e["first"] = min(filter(None, [e["first"], date])) if e["first"] else date
            s2 = x.get("stage2") or {}
            if s2 and (e["stage2"] is None or date >= e["stage2"][0]):
                e["stage2"] = (date, s2)
            e["by"].add(d.get("author") or "?")
    return {k: v for k, v in m.items() if v["listings"] or v["stage2"]}


def lines(drops):
    m = collect(drops)
    out = ["", "## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)", "",
           "Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on "
           "its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD "
           "([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.", "",
           "| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |", "|---|---|---|---|---|---|---|"]
    order = {"not chased": 0, "pending": 0, "blocked": 1, "no_site": 1, "partial": 2, "direct source on file": 3, "done": 4}
    rows = []
    for e in m.values():
        s2 = e["stage2"][1] if e["stage2"] else {}
        status = s2.get("status") or ("direct source on file" if e["direct"] else "not chased")
        sites = ", ".join(urlparse(u).netloc.replace("www.", "") for u in s2.get("sites") or []) or "–"
        rows.append((order.get(status, 0), e["name"].lower(), f"| {e['name']} | {e['first'] or '–'} | {len(e['listings'])} | {status} | "
                     f"{sites} | {str(s2.get('got') or '–').replace('|', '/')} | {', '.join(sorted(e['by'])) or '–'} |"))
    out += [r[2] for r in sorted(rows)] or ["| – | | | | | | |"]
    n_todo = sum(r[0] == 0 for r in rows)
    out += ["", f"{len(rows)} makers seen on AliExpress; {n_todo} not yet chased directly."]
    return out
