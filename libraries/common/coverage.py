"""Search coverage per space and the stop rule, read from a library's COVERAGE.md.

summarize(drops, coverage_md) -> dict for meta["coverage"]. Spaces are the `| id | what |` rows; unsearchable
ones are rows whose reason is `login wall`.
"""
import re


def spaces(coverage_md):
    txt = open(coverage_md, encoding="utf-8").read()
    return re.findall(r"^\| ([a-z0-9-]+) \| (.+?) \|$", txt, re.M)


def unsearchable(coverage_md):
    txt = open(coverage_md, encoding="utf-8").read()
    return set(re.findall(r"^\| ([a-z0-9-]+) \| login wall \|$", txt, re.M))


def summarize(drops, coverage_md):
    rows = {sid: {"space": sid, "what": what[:90], "nights": [], "records": 0, "fields": 0, "sat_nights": set()}
            for sid, what in spaces(coverage_md) if sid not in ("id", "unsearchable")}
    for d in drops:
        date = d.get("date") or (d.get("drop") or "")[-8:]
        for c in d.get("coverage") or []:
            s = rows.setdefault(c.get("space") or "?", {"space": c.get("space") or "?", "what": "(new space)", "nights": [],
                                                         "records": 0, "fields": 0, "sat_nights": set()})
            nr, nf = c.get("new_records") or 0, c.get("new_fields") or 0
            s["nights"].append({"date": date, "author": d.get("author"), "new_records": nr, "new_fields": nf,
                                "saturated": bool(c.get("saturated"))})
            s["records"] += nr
            s["fields"] += nf
            if c.get("saturated") and nr == 0 and nf == 0:
                s["sat_nights"].add(date)
    out, locked = [], unsearchable(coverage_md)
    for s in rows.values():
        dates = sorted({n["date"] for n in s["nights"]})
        out.append({"space": s["space"], "what": s["what"], "nights": len(dates), "last": dates[-1] if dates else None,
                    "records": s["records"], "fields": s["fields"],
                    "status": "unsearchable" if s["space"] in locked else
                    "exhausted" if len(s["sat_nights"]) >= 2 else "searched" if dates else "not searched"})
    out.sort(key=lambda s: ({"not searched": 0, "searched": 1, "exhausted": 2, "unsearchable": 3}[s["status"]], s["nights"]))
    n_ex = sum(s["status"] == "exhausted" for s in out)
    n_sp = sum(s["status"] != "unsearchable" for s in out)
    return {"spaces": out, "n_spaces": n_sp, "n_exhausted": n_ex, "n_unsearchable": len(out) - n_sp,
            "rule": "stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md)"}
