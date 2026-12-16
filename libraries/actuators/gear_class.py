"""Gear class of an actuator for the explorer's colours and type filter (owner 2026-12-16, request 8).

    "No more QDD, instead, break planetary into single and dual stage."

Classification only: no measured value is read differently or changed. Each record gets
    derived["class"]       one of CLASSES below
    derived["stages"]      planetary stage count (1, 2, 3) or None
    derived["stages_by"]   "stated" (maker text in the record), "code" (model code P1/P2), "ratio", or None
    r["class_basis"]       one line saying why (shown in the detail panel; detail shard only)

Order of evidence for planetary stages:
  1. a stated stage count in the record's own text: name, notes, flags, specs_extra (key, value, basis),
     source notes and quotes ("two-stage planetary", "planetary_stages=2", "单级/二级行星");
  2. the model code -P1- / -P2- (ENCOS and the Atarrobot rebadges; their P2 rows also say "two-stage" in text);
  3. the ratio, only for records whose gear is planetary: a single stage tops out near 10-12:1, so <= 12:1 is one
     stage, 12-100:1 two, above 100:1 three.
Three-stage rows (a handful) share the "planetary, 2+ stage" class; derived.stages keeps the 3.
A record whose gear is not stated ('other') stays "gear not stated" whatever its ratio: the old chart called
those "QDD" or "Planetary" from the ratio alone.
"""
import re

CLASSES = ["planetary, 1 stage", "planetary, 2+ stage", "planetary, stages unknown", "strain-wave", "cycloid",
           "spur", "direct", "gear not stated", "ratio unknown"]

_ONE = re.compile(r"(?<![a-z0-9])(?:single|one|1)[\s_-]*stage(?!s)|(?:单|一)级(?:行星|减速)", re.I)
_TWO = re.compile(r"(?<![a-z0-9])(?:two|2|dual|double)[\s_-]*stage(?!s)|planetary_stages\s*=\s*(?:2|two)|(?:二|两|双)级(?:行星|减速)", re.I)
_THREE = re.compile(r"(?<![a-z0-9])(?:three|3)[\s_-]*stage(?!s)|planetary_stages\s*=\s*(?:3|three)|三级(?:行星|减速)", re.I)
_PLAN_STAGE = re.compile(r"(?:stage[\s_-]*(?:in[\s_-]*1[\s_-]*)?(?:low[\s_-]*backlash[\s_-]*)?(?:steel[\s_-]*)?(?:helical[\s_-]*)?"
                         r"planet|级行星|planetary_stages)", re.I)
_CODE = re.compile(r"-P([12])-\d")


def _texts(r):
    """(where, text) pairs the stage statement may sit in."""
    yield "name", r.get("name") or ""
    yield "notes", str(r.get("notes") or "")
    yield "flags", " | ".join(r.get("flags") or [])
    for s in r.get("specs_extra") or []:
        yield "specs_extra", f"{s.get('key')}={s.get('value')} {s.get('basis') or ''}"
    for s in r.get("sources") or []:
        yield "sources", f"{s.get('note') or ''} {s.get('quote') or ''}"


def stated_stages(r, need_planetary_word=False):
    """(stages, where, snippet) from the record's own text, or (None, None, None). Conflicting statements give None."""
    found = {}
    for where, t in _texts(r):
        for n, pat in ((1, _ONE), (2, _TWO), (3, _THREE)):
            for m in pat.finditer(t):
                near = t[max(0, m.start() - 5):m.end() + 40]
                if need_planetary_word and not _PLAN_STAGE.search(near):
                    continue
                found.setdefault(n, (where, t[max(0, m.start() - 25):m.end() + 25].strip()))
    if len(found) == 1:
        n, (where, snip) = next(iter(found.items()))
        return n, where, snip
    return None, ("conflict" if found else None), "; ".join(f"{n}: {s}" for n, (_, s) in sorted(found.items()))


def _by_ratio(n):
    return 1 if n <= 12 else 2 if n <= 100 else 3


def classify(r):
    """Return (class, stages, stages_by, basis) for one cleaned record."""
    g, n = r.get("gear"), r.get("ratio")
    if g == "direct" or (n is not None and n <= 1.01):
        return "direct", None, None, "direct drive" if g == "direct" else f"ratio {n:g}:1"
    if g == "strain_wave":
        return "strain-wave", None, None, "gear: strain_wave"
    if g == "cycloid":
        return "cycloid", None, None, "gear: cycloid"
    if g == "spur":
        return "spur", None, None, "gear: spur"
    # planetary, or not stated but the record's text says "N-stage planetary"
    st, where, snip = stated_stages(r, need_planetary_word=(g != "planetary"))
    if g != "planetary" and st is None:
        if n is None:
            return "ratio unknown", None, None, "gear type and ratio not stated"
        return "gear not stated", None, None, f"gear type not stated; ratio {n:g}:1"
    if st is not None:
        return _cls(st), st, "stated", f"{st} stage{'s' if st > 1 else ''}, stated in {where}: “{snip[:90]}”"
    m = _CODE.search(r.get("name") or "")
    if m:
        s = int(m.group(1))
        return _cls(s), s, "code", f"{s} stage{'s' if s > 1 else ''} from the model code P{s} (the maker's P2 rows say two-stage)"
    note = f" (text conflicts: {snip[:90]})" if where == "conflict" else ""
    if n is None:
        return "planetary, stages unknown", None, None, "planetary, ratio and stage count not stated" + note
    s = _by_ratio(n)
    return _cls(s), s, "ratio", f"{s} stage{'s' if s > 1 else ''} from the ratio {n:g}:1 (not stated){note}"


def _cls(stages):
    return "planetary, 1 stage" if stages == 1 else "planetary, 2+ stage"


def attach(r, d):
    """Write the class into derived dict d and the basis line into the record."""
    c, s, by, basis = classify(r)
    d["class"] = c
    if s is not None:
        d["stages"], d["stages_by"] = s, by
    r["class_basis"] = basis
