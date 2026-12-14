"""Part-identity checks for bom_lint: is the LCSC part the part the design asked for?

  b-MPN        for every non-R/C designator whose schematic names an MPN, JLC's MPN must be that part
               (packaging suffixes like (LF)(SN), /NOPB, -TR are ignored).  Catches the wrong IC in the
               right category, which b-CATEGORY cannot.
  b-DIELECTRIC a capacitor's JLC dielectric must be at least the one the design requires: named in the
               schematic (Dielectric field, value text or MPN code) or by the project rules file
               (e.g. "C0G for 1 nF and below").  Rank C0G/NP0 > X7R/X8R/X7S > X6S/X5R > Y5V.
  b-FUNCTION   a protection or rectifier diode must keep its function: TVS/ESD stays TVS/ESD, Schottky
               stays Schottky (schematic MPN/value vs JLC category and Type).

Each function takes the bom_lint.Lint instance and reports through lint.add().
"""
import json
import pathlib
import re

DIELECTRIC = {"C0G": 3, "NP0": 3, "X8R": 2, "X7R": 2, "X7S": 2, "X6S": 1, "X5R": 1, "Y5V": 0, "Z5U": 0}
NO_MPN_CHECK = ("R", "C")          # passives are re-sourced by value; b-CATEGORY and b-DIELECTRIC cover them


def mpn_core(text):
    """'BM04B-GHS-TBT(LF)(SN)' -> 'BM04BGHSTBT'; 'LP5907MFX-2.5/NOPB' -> 'LP5907MFX25'."""
    t = re.sub(r"\([^)]*\)", "", (text or "").upper()).split("/")[0]
    t = re.sub(r"-(TR|T|R7|REEL)$", "", t.strip())
    return re.sub(r"[^A-Z0-9]", "", t)


def same_part(want, have):
    a, b = mpn_core(want), mpn_core(have)
    if not a or not b or a == b:
        return True
    short, long_ = sorted((a, b), key=len)
    return len(short) >= 5 and long_.startswith(short)


def _label(refs):
    return ",".join(refs[:3]) + ("..." if len(refs) > 3 else "")


def check_mpn(lint):
    for row in lint.bom:
        r = lint.rec(row)
        if not r:
            continue
        bad = [ref for ref in row["refs"] if not ref.startswith(NO_MPN_CHECK)
               and lint.comps.get(ref, {}).get("mpn") and not same_part(lint.comps[ref]["mpn"], r.get("mpn"))]
        if bad:
            want = sorted({lint.comps[x]["mpn"] for x in bad})
            lint.add("FAIL", "b-MPN", _label(row["refs"]),
                     f"{row['lcsc']} is {r.get('mpn')} ({r.get('category')}) but the schematic names {', '.join(want)} for {_label(bad)}")


# ---------------------------------------------------------------- dielectric
def dielectric_of_text(text):
    """Dielectric named in a value / field / MPN string, else None."""
    t = (text or "").upper()
    m = re.search(r"C0G|NP0|X8R|X7R|X7S|X6S|X5R|Y5V|Z5U", t)
    if m:
        return m.group(0)
    if re.match(r"^\d{4}CG\d", t) or re.match(r"^GR[MJ]\d\d\w5C", t) or re.match(r"^CL\d\dC\d", t):
        return "C0G"           # Fenghua 0402CG.., Murata GRM...5C.., Samsung CL..C..: C0G codes
    if re.match(r"^\d{4}B\d", t) or re.match(r"^CL\d\dB\d", t) or re.match(r"^GR[MJ]\d\d\wR7", t):
        return "X7R"
    return None


def load_dielectric_rules(path):
    """{"rules": [{"max_farads": 1.01e-9, "min": "C0G", "source": ...}], "refs": {"C110": "C0G"}, ...}"""
    return json.loads(pathlib.Path(path).read_text()) if path else {}


def required_dielectric(lint, ref):
    """(dielectric, why) the design requires for one capacitor, or (None, None)."""
    from bom_lint import num          # noqa: PLC0415  (avoid an import cycle at module load)
    c = lint.comps.get(ref, {})
    props = c.get("props", {})
    found = []
    for where, text in (("schematic Dielectric field", props.get("Dielectric")), ("schematic value", c.get("value")),
                        ("schematic MPN", c.get("mpn"))):
        d = dielectric_of_text(text)
        if d:
            found.append((d, f"{where} '{text}'"))
    rules = lint.dielectric_rules or {}
    if ref in rules.get("refs", {}):
        found.append((rules["refs"][ref], f"rules file: {rules.get('refs_source', 'named designator')}"))
    farads = num((c.get("value") or "").split("/")[0])
    for rule in rules.get("rules", []):
        if farads is not None and farads <= rule["max_farads"]:
            found.append((rule["min"], f"rules file: {rule.get('source', '')}"))
    if not found:
        return None, None
    return max(found, key=lambda x: DIELECTRIC.get(x[0], -1))


def check_dielectric(lint):
    for row in lint.bom:
        r = lint.rec(row)
        if not r or not row["refs"][0].startswith("C") or r.get("parent_category") != "Capacitors":
            continue
        have = (r.get("attributes") or {}).get("Temperature Coefficient") or dielectric_of_text(r.get("mpn"))
        worst = None
        for ref in row["refs"]:
            want, why = required_dielectric(lint, ref)
            if want and DIELECTRIC.get(have, -1) < DIELECTRIC.get(want, -1):
                worst = worst or (ref, want, why)
        if worst:
            lint.add("FAIL", "b-DIELECTRIC", _label(row["refs"]),
                     f"{row['lcsc']} {r.get('mpn')} is {have or 'unknown dielectric'} but {worst[0]} needs {worst[1]} ({worst[2]})")


# ---------------------------------------------------------------- diode function
FUNCTIONS = [  # (function, pattern on schematic MPN/value, pattern on JLC category + Type)
    ("TVS/ESD", r"SM[ABC]J|P[46]KE|PESD|TVS|ESD|USBLC|SM712|SMF\d|ESDA|PRTR", r"TVS|ESD|Surge"),
    ("Schottky", r"^SS\d|^SK\d|SCHOTTKY|^BAT\d|^MBR|^B\d{3}|^STPS|^PMEG|^RB\d", r"Schottky"),
    ("Zener", r"ZENER|^BZ[XT]|^MMSZ|^MM3Z", r"Zener"),
    ("LED", r"LED|^NCD0603|^KT-0603|^19-21", r"LED|Light Emitting"),
    ("Rectifier", r"^1N400|^M7$|^S[1-3][A-M]$|^US1|^ES[1-3]", r"Rectifier|Switching Diode|General"),
]


def function_of(text, which):
    for name, sch, jlc in FUNCTIONS:
        if re.search(sch if which == "sch" else jlc, text or "", re.I):
            return name
    return None


def check_function(lint):
    for row in lint.bom:
        r = lint.rec(row)
        if not r:
            continue
        have = function_of(f"{r.get('category')} {(r.get('attributes') or {}).get('Type', '')}", "jlc")
        for ref in row["refs"]:
            c = lint.comps.get(ref, {})
            if not ref.startswith(("D", "U")) or not (c.get("mpn") or c.get("value")):
                continue
            want = function_of(c.get("mpn"), "sch") or function_of(c.get("value"), "sch") \
                or ("LED" if c.get("footprint", "").startswith("LED_") else None)
            if want and ref.startswith("U") and want != "TVS/ESD":
                continue                        # only protection ICs are checked among U parts
            if want and have and want != have:
                lint.add("FAIL", "b-FUNCTION", ref, f"{row['lcsc']} {r.get('mpn')} is a {have} part "
                         f"({r.get('category')}) but the schematic part {c.get('mpn') or c.get('value')} is a {want}")
            elif want and not have and want in ("TVS/ESD", "Schottky"):
                lint.add("WARN", "b-FUNCTION", ref, f"{row['lcsc']} {r.get('mpn')} ({r.get('category')}): "
                         f"cannot confirm it is a {want} as the schematic needs")
