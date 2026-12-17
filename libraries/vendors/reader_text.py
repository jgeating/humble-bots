"""Keep collectors' working notes out of what readers see.

Drops mix facts ("AU extruder", "sells OpenBuilds V-slot") with notes about the collecting itself ("403 on fetch",
"search snippet", "not verified"). split(r) deletes the sentences or " | "-separated notes that are about collecting
from blurb, notes and audience_basis.note and keeps them in r["work_notes"], which the page does not show.

A text with nothing to remove stays byte for byte as it was; from any other text only the matching pieces are cut,
every other character is kept in order (check() proves it at build time). " | " between notes is kept: the page
splits on it.
"""
import re

WORK = re.compile(r"fetch|snippet|not opened|blocked|\b40[346]\b(?=\s*(?:[;,)|]|$|on |to ))|\b429\b|rate.limit|robots\.txt|search summary|"
                  r"not (?:verified|read|readable|seen)|cloudflare|captcha|page not read|could not (?:be )?(?:read|open)|"
                  r"country guess|no own site found|per search|found in search|unconfirmed|scratch|\bdrop\b(?!-|\s+ship)|unreachable|"
                  r"\b(?:TLS|cert|certificate) error|^\s*timeout\W*$|^\s*unsourced\W*$|returned 4\d\d|"
                  r"(?:rendered|returned) empty|^\s*not (?:in results|searched)|^\s*country from|"
                  r"^\s*claims manufacturer|^\s*search:|so not out|\binferred\b|listed on the brand's own partner page|only (?:the )?title|readable|country not stated|own website not found|^\s*lead\W*$|from '[^']+' listing|^\s*weak\W*$|brand list (?:from|taken)|from (?:the )?brand's partner page|"
                  r"search-index|brand filters? only|not checked on (?:its|their) own site", re.I)
BRACKET = re.compile(r"\s*\([^()]*\)")
ABBR = r"(?<!\bInc)(?<!\bCo)(?<!\bLtd)(?<!\bCorp)(?<!\bSt)(?<!\bNo)(?<!\be\.g)(?<!\bi\.e)(?<!\bvs)(?<!\bapprox)"
END = re.compile(ABBR + r"\.(?=\s+[A-Z(\"'])|;(?=\s)")   # a sentence ends at ". X", a clause at "; "; notes are split at " | " first


def _pieces(text):
    """(start, end) spans of sentences / notes, separators included at their end, covering the text exactly."""
    out, i = [], 0
    for m in END.finditer(text):
        out.append((i, m.end()))
        i = m.end()
    out.append((i, len(text)))
    return [(a, b) for a, b in out if a < b]


def _clean(text, sink):
    if not isinstance(text, str) or not WORK.search(text):
        return text                       # nothing to remove: untouched
    notes = []
    for note in text.split(" | "):
        keep = []
        for a, b in _pieces(note):
            piece = note[a:b]
            if WORK.search(piece):         # cut only the bracket when that is where the remark is, else the piece
                less = BRACKET.sub(lambda m: "" if WORK.search(m[0]) else m[0], piece)
                if WORK.search(less) or not re.search(r"\w", less):
                    sink.append(piece.strip(" |;."))
                    continue
                sink += [m.strip() for m in BRACKET.findall(piece) if WORK.search(m)]
                piece = less
            keep.append(piece)
        out = "".join(keep).strip()
        if len(keep) and out != note.strip():
            out = re.sub(r"[;,]\s*$", "", out).strip()   # no dangling separator where the last piece went
        if out:
            notes.append(out)
    out = " | ".join(notes)
    return out or None


def check(before, after):
    """True when `after` is `before` with whole pieces deleted and nothing else changed."""
    if before == after or after is None:
        return True
    it = iter(before)                      # every kept character appears in order in the original
    return all(ch in it for ch in after)


def split(r):
    sink = []
    for k in ("blurb", "notes"):
        if k in r:
            before = r[k]
            r[k] = _clean(before, sink)
            assert check(before, r[k]), f"reader_text changed more than a note in {r.get('name')} {k}"
    ab = r.get("audience_basis")
    if isinstance(ab, dict) and ab.get("note"):
        before = ab["note"]
        ab["note"] = _clean(before, sink) or ""
        assert check(before, ab["note"] or None), f"reader_text changed more than a note in {r.get('name')} audience"
    r["work_notes"] = sink or None
    return r
