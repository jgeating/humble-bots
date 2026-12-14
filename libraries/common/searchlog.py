"""SEARCHED.md: what every search so far covered, so the next agent does not repeat it. Built from the drops, never edited.

write(lib_dir, drops, coverage_md, noun) renders, per library:
  1. each search space: status (from coverage.summarize), drops, authors, last date, pages read, queries, records
  2. spaces never searched (the next places to look)
  3. blocked hosts, merged across drops, split into "site refused" (never retried another way) and "our network"
     (sandbox / proxy policy: may be retried from a session with open network)
  4. per space, every drop's queries and its own notes, newest first, so a new effort sees how far each went
Hand-written strategy and the stop rule stay in COVERAGE.md; this file is the record of what was actually done.
"""
import os
import re
from collections import defaultdict
from urllib.parse import urlparse

from . import coverage as cov, makers

OURS = re.compile(r"network policy|sandbox|egress|proxy|not resolvable|allowed_domains|search tool policy|budget", re.I)


def _host(s):
    m = re.search(r"https?://[^\s'\"),;]+", s)
    if m:
        return urlparse(m.group(0)).netloc.replace("www.", "")
    m = re.match(r"\s*([a-z0-9.-]+\.[a-z]{2,})(?![a-z0-9-])", s, re.I)
    return m.group(1).lower().replace("www.", "") if m else s.split(":")[0].strip()[:40]


def _blocked(drops):
    out = defaultdict(lambda: {"why": [], "dates": set(), "drops": set()})
    for d in drops:
        for b in d.get("blocked") or []:
            if isinstance(b, dict):
                txt = " ".join(str(b.get(k) or "") for k in ("url", "host", "status", "why", "note", "reason"))
                host = b.get("host") or _host(b.get("url") or txt)
            else:
                txt, host = str(b), _host(str(b))
            host = str(host).strip().rstrip(":").lower().replace("www.", "")
            h = out[host]
            h["why"].append(re.sub(r"https?://\S+", "", txt).strip(" :;-")[:140])
            h["dates"].add(d.get("date") or "")
            h["drops"].add(d.get("drop") or "")
    return out


def _queries(c):
    """(count, list) of a coverage entry's queries; some drops give only a count."""
    q = c.get("queries")
    return (q, []) if isinstance(q, int) else (len(q or []), list(q or []))


def _cell(s):
    return str(s).replace("|", "/").replace("\n", " ")


def render(drops, coverage_md, noun):
    summ = cov.summarize(drops, coverage_md)
    per = defaultdict(list)
    for d in drops:
        for c in d.get("coverage") or []:
            if isinstance(c, dict):
                per[c.get("space") or "?"].append((d.get("date") or "", d.get("author") or "?", d.get("drop") or "", c))
    L = [f"# What has been searched for {noun}",
         "",
         "Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. "
         "Read this before any new search: pick a space marked *not searched* or *searched* with few pages, "
         "and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).",
         "", f"{len(drops)} drops · {summ['n_spaces']} searchable spaces, {summ['n_exhausted']} exhausted · stop rule: {summ['rule']}.",
         "", "## Spaces", "",
         "| space | status | drops | by | last | pages read | queries | new records | saturated last time |",
         "|---|---|---|---|---|---|---|---|---|"]
    for s in summ["spaces"]:
        runs = per.get(s["space"], [])
        last = max(runs, key=lambda x: x[0])[3] if runs else {}
        L.append(f"| {s['space']} | {s['status']} | {len(runs)} | {', '.join(sorted({r[1] for r in runs})) or '–'} | "
                 f"{s['last'] or '–'} | {sum(r[3].get('pages_read') or 0 for r in runs)} | "
                 f"{sum(_queries(r[3])[0] for r in runs)} | {s['records']} | "
                 f"{'yes' if last.get('saturated') else 'no' if runs else '–'} |")
    todo = [s["space"] for s in summ["spaces"] if s["status"] == "not searched"]
    L += ["", "## Not searched yet", "", ", ".join(todo) if todo else "Every listed space has at least one search."]
    L += makers.lines(drops)
    bl = _blocked(drops)
    for title, ours in (("Blocked by the site (recorded, never retried another way)", False),
                        ("Blocked by our own network or tools (may be retried from a session with open network)", True)):
        rows = [(h, v, [w for w in v["why"] if bool(OURS.search(w)) == ours]) for h, v in sorted(bl.items())]
        L += ["", f"## {title}", "", "| host | why (latest) | when | drops |", "|---|---|---|---|"]
        L += [f"| {_cell(h)} | {_cell(ws[-1])} | {', '.join(sorted(x for x in v['dates'] if x))} | {len(v['drops'])} |"
              for h, v, ws in rows if ws] or ["| – | | | |"]
    L += ["", "## How far each space went", ""]
    for s in summ["spaces"]:
        runs = sorted(per.get(s["space"], []), key=lambda x: x[0], reverse=True)
        if not runs:
            continue
        L += [f"### {s['space']} ({s['status']})", ""]
        for date, author, drop, c in runs:
            nq, q = _queries(c)
            L.append(f"- **{date} · {author} · {drop}**: {c.get('pages_read') or 0} pages, {c.get('new_records') or 0} new records, "
                     f"saturated {'yes' if c.get('saturated') else 'no'}. {_cell(c.get('notes') or '')}")
            if nq:
                L.append(f"  Queries ({nq}): " + " · ".join(_cell(x) for x in q))
        L.append("")
    return "\n".join(L) + "\n"


def write(lib_dir, drops, coverage_md, noun):
    path = os.path.join(lib_dir, "SEARCHED.md")
    open(path, "w", encoding="utf-8").write(render([d for d in drops if not d.get("error")], coverage_md, noun))
    return path
