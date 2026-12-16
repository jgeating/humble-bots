"""Keep collectors' working notes out of what readers see.

Drops mix facts ("AU extruder", "sells OpenBuilds V-slot") with notes about the collecting itself ("403 on fetch",
"search snippet", "not verified"). split(r) moves the second kind from blurb, notes and audience_basis.note into
r["work_notes"], which the page does not show; the readable rest stays where it was.
"""
import re

WORK = re.compile(r"fetch|snippet|not opened|blocked|\b40[34]\b|\b429\b|rate.limit|robots\.txt|search summary|"
                  r"not (?:verified|read|readable|seen)|cloudflare|captcha|page not read|could not (?:be )?(?:read|open)|"
                  r"country guess|no own site found|per search|found in search|unconfirmed|scratch|drop\b", re.I)
SPLIT = re.compile(r"\s*(?:\||;|(?<=[.)])\s+(?=[A-Z(]))\s*")


def _clean(text, sink):
    if not isinstance(text, str) or not text.strip():
        return text
    keep = []
    for part in SPLIT.split(text):
        part = part.strip(" ,")
        if not part:
            continue
        if WORK.search(part):
            sink.append(part)
        else:
            keep.append(part)
    out = "; ".join(keep)
    return out or None


def split(r):
    sink = []
    for k in ("blurb", "notes"):
        if k in r:
            r[k] = _clean(r[k], sink)
    ab = r.get("audience_basis")
    if isinstance(ab, dict) and ab.get("note"):
        ab["note"] = _clean(ab["note"], sink) or ""
    r["work_notes"] = sink or None
    return r
