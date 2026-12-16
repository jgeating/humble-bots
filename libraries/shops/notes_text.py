"""Shop notes for readers: the same cutting as vendors/reader_text.py, with the shop collectors' own working notes.

    clean(r)  rewrites r["notes"] and r["blurb"]; what was cut goes to r["work_notes"], which the page does not show

"in_house: partial (own plants plus partners)" is a fact written as a code: it is put into words first, "in_house:
unknown" says nothing and goes. Then whole notes and sentences about collecting are cut: machine-list reading notes
("machines-2: ..."), directory inputs, geocoding, "prior knowledge - verify", "not read". Nothing else changes
(vendors' check() runs on every text).
"""
import json
import os
import re
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "vendors"))
import reader_text as RT  # noqa: E402

SHOP_WORK = re.compile(RT.WORK.pattern + r"|\bmachines-\d+:|\binput:|\bgovernmentbidders:|geocod|nominatim|"
                       r"lat/lon|\bgeo city|prior knowledge|\bverify\b|\bnot read\b|left null|webfetch|"
                       r"\(not created\)|contact page 404|\bconfirm on\b|\bin_house: unknown", re.I)
WHOLE = re.compile(r"\s*(?:machines-\d+|input|governmentbidders):", re.I)
IN_HOUSE = {"true": "Makes parts in its own plants", "false": "Routes work to partner shops",
            "partial": "Makes some parts in its own plants and routes the rest to partners"}


def _words(text):
    """in_house codes into words; the bracketed detail after them stays."""
    return re.sub(r"\bin_house: (true|false|partial)\b", lambda m: IN_HOUSE[m[1]], text)


def clean(r):
    sink = []
    old = RT.WORK
    RT.WORK = SHOP_WORK
    try:
        for k in ("blurb", "notes"):
            if isinstance(r.get(k), str):
                before = _words(r[k])
                notes = before.split(" | ")        # a whole note about reading a list or a directory goes whole
                sink += [n for n in notes if WHOLE.match(n)]
                r[k] = RT._clean(" | ".join(n for n in notes if not WHOLE.match(n)), sink) or None
                assert RT.check(before, r[k]), f"notes_text changed more than a note in {r.get('name')} {k}"
    finally:
        RT.WORK = old
    r["work_notes"] = sink or None
    return r


def load_rewrites(path):
    """notes_rewrite.json: {shop id: note for readers}, hand-written where cutting cannot make a note readable."""
    return json.load(open(path)) if os.path.exists(path) else {}


def rewrite(r, table):
    """A hand-written note replaces the cut one; the note it replaces goes to work_notes, never shown."""
    new = table.get(r.get("id"))
    if new is None:
        return r
    if r.get("notes"):
        r["work_notes"] = (r.get("work_notes") or []) + [r["notes"]]
    r["notes"] = new or None
    return r
