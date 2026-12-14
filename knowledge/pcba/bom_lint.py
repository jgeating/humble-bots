"""Lint a KiCad-generated JLCPCB BOM + CPL pair against the schematic and JLC's parts data.

Checks (each finding is FAIL, WARN or INFO; a waiver file turns a named one into WAIVED; "check:ref" waives a WARN, "FAIL:check:ref" a FAIL):
  a  DNP      parts marked DNP in the schematic (or in --dnp-extra) appear in the BOM or CPL
  b  CATEGORY the LCSC part's JLC category does not fit the designator class, or its value,
              tolerance, voltage, package or pin count disagrees with the schematic; unknown LCSC
     MPN / DIELECTRIC / FUNCTION  (lint_identity.py) JLC MPN is not the schematic's MPN; dielectric
              below the schematic's or the rules file's; a TVS/Schottky/LED swapped for another kind
  c  VOLTAGE  fuse / capacitor / TVS rating below the net voltage the rules file gives
  d  BASIC    passive that is not JLC basic/preferred, with the basic part that would do
  e  THT      through-hole parts in a turnkey (machine-placed) BOM
  f  SETS     BOM and CPL designator sets differ, or name parts the schematic lacks
  g  OUTLINE  CPL coordinate outside the board outline (needs --pcb)
     PLACE    (lint_placement.py) CPL side, X/Y and rotation against a fresh kicad-cli position export
              (--pos) plus the JLC rotation table (--rotations)
  h  STOCK    JLC stock below boards x qty + attrition (needs --boards)

    python bom_lint.py --netlist X.net.xml --bom BOM.csv --cpl CPL.csv --jlc-cache cache.json \
        [--net-voltages rules.json] [--dnp-extra refs.txt] [--pcb X.kicad_pcb] [--boards 5] \
        [--waivers waivers.json] [--report out.md] [--pos X.pos.csv --rotations jlc_rotations.json]
        [--dielectric-rules dielectric.json] [--datasheet-ratings ratings.json]
--datasheet-ratings: {LCSC: {"mpn": ..., "Voltage Rating": "75V", "source": ...}} for ratings JLC's data lacks,
read from the maker's datasheet.  Used only when JLC gives no rating and the MPN matches the cache.
Exit status 1 if any FAIL remains.  JLC data is read only from the cache (see jlc_parts.py).
"""
import argparse
import csv
import json
import math
import pathlib
import re
import sys
import xml.etree.ElementTree as ET

import lint_identity
import lint_placement

SI = {"p": 1e-12, "n": 1e-9, "u": 1e-6, "µ": 1e-6, "m": 1e-3, "k": 1e3, "K": 1e3, "M": 1e6, "G": 1e9, "": 1.0}
CLASS_CATEGORIES = {   # designator letters -> JLC parent categories allowed
    "R": {"Resistors"}, "C": {"Capacitors"}, "L": {"Inductors, Coils, Chokes"},
    "FB": {"Filters", "Inductors, Coils, Chokes"}, "D": {"Diodes", "Optoelectronics", "Circuit Protection"},
    "F": {"Circuit Protection"}, "J": {"Connectors", "Industrial control electrical"}, "P": {"Connectors"},
    "SW": {"Switches"}, "Y": {"Crystals, Oscillators, Resonators"}, "X": {"Crystals, Oscillators, Resonators"},
    "Q": {"Transistors/Thyristors"},
}
NOT_IC = {"Resistors", "Capacitors", "Inductors, Coils, Chokes", "Filters", "Crystals, Oscillators, Resonators"}
PASSIVE = ("R", "C", "L", "FB")
DIELECTRIC = {"C0G": 3, "NP0": 3, "X8R": 2, "X7R": 2, "X7S": 2, "X6S": 1, "X5R": 1, "Y5V": 0, "Z5U": 0}
THT_HINT = re.compile(r"THT|_DIP|DIP-|Radial|Axial|PinHeader_(?!.*SMD)|XT30|XT60|Fuseholder|LEMO|TO-220", re.I)


def cls(ref):
    return re.match(r"[A-Z]+", ref).group(0)


def num(text, unit=""):
    """'4.99k' '470R' '6.8nF' '10kΩ' '25MHz' '2.2uF/100V' -> float (first quantity), else None."""
    m = re.search(r"(\d+(?:\.\d+)?)\s*([pnuµmkKMG]?)\s*" + unit, (text or "").replace("Ω", "R"))
    if not m:
        return None
    v = float(m.group(1)) * SI[m.group(2)]
    rm = re.fullmatch(r"(\d+)([RkKM])(\d+)", (text or "").split()[0])          # 4R7 / 4k99 notation
    return float(f"{rm.group(1)}.{rm.group(3)}") * SI.get(rm.group(2).replace("R", ""), 1) if rm else v


def volts(text):
    m = re.search(r"(\d+(?:\.\d+)?)\s*V\b", text or "")
    return float(m.group(1)) if m else None


# ---------------------------------------------------------------- inputs
def read_netlist(path):
    root = ET.parse(path).getroot()
    comps, nets = {}, {}
    for c in root.iter("comp"):
        props = {p.get("name"): p.get("value") for p in c.findall("property")}
        comps[c.get("ref")] = dict(value=c.findtext("value") or "", footprint=(c.findtext("footprint") or "").split(":")[-1],
                                   dnp="dnp" in props, mpn=props.get("MPN", ""), props=props)
    for n in root.iter("net"):
        for node in n.findall("node"):
            nets.setdefault(node.get("ref"), set()).add(n.get("name").lstrip("/"))
    return comps, nets


def read_bom(path):
    rows = []
    with open(path, encoding="utf-8-sig") as f:
        data = list(csv.DictReader(f))
    for r in data:
        refs = [x.strip() for x in (r.get("Designator") or "").split(",") if x.strip()]
        q = (r.get("Quantity") or r.get("Qty") or "").strip()
        rows.append(dict(refs=refs, comment=r.get("Comment", ""), footprint=r.get("Footprint", ""),
                         lcsc=(r.get("LCSC Part #") or r.get("LCSC") or "").strip(),
                         qty=int(float(q)) if q else None))
    return rows


def read_cpl(path):
    with open(path, encoding="utf-8-sig") as f:
        return {r["Designator"].strip(): r for r in csv.DictReader(f)}


def read_pcb(path):
    """Footprint attributes (smd / through_hole) and the Edge.Cuts bounding box in KiCad pos coordinates."""
    s = pathlib.Path(path).read_text()
    attrs, pads = {}, {}
    for blk in re.split(r"\n\t\(footprint ", s)[1:]:
        ref = re.search(r'\(property "Reference" "([^"]+)"', blk)
        a = re.search(r"\(attr ([^)]*)\)", blk)
        if ref:
            attrs[ref.group(1)] = a.group(1) if a else ""
            pads[ref.group(1)] = len(set(re.findall(r'\(pad "([^"]+)"', blk)))
    xs, ys = [], []
    for blk in re.split(r"\n\t\(gr_", s)[1:]:
        blk = blk.split("\n\t(")[0]                      # this top-level item only
        if '(layer "Edge.Cuts")' in blk:
            for x, y in re.findall(r"\((?:start|end|mid|center) ([-\d.]+) ([-\d.]+)\)", blk):
                xs.append(float(x))
                ys.append(-float(y))           # pos/Gerber Y is minus board Y
    return attrs, ((min(xs), min(ys), max(xs), max(ys)) if xs else None), pads


def connector_pins(r):
    """Pin count of a JLC connector record from its attributes, else its description."""
    at = r.get("attributes") or {}
    for key in ("Pins Structure", "Pin Structure", "Number of Pins"):
        m = re.search(r"(\d+)(?:x(\d+))?P", at.get(key) or "")
        if m:
            return int(m.group(1)) * int(m.group(2) or 1)
    m = re.search(r"\b(\d+)x(\d+)P\b", r.get("describe") or "") or re.search(r"\b(\d+)P\b", r.get("describe") or "")
    return int(m.group(1)) * int(m.group(2) if m.lastindex == 2 else 1) if m else None


def net_limits(rules, net):
    """(max, fault) volts from the rules file for one net; GND is 0; unknown -> None."""
    if net in rules.get("ground", ["GND"]):
        return 0.0, 0.0
    for pat, r in rules.get("nets", {}).items():
        if re.fullmatch(pat, net):
            return r["max"], r.get("fault", r["max"])
    return None


# attribute names that carry a voltage rating, in priority order -> kind
VOLTAGE_KEYS = {"Reverse Stand-Off Voltage (Vrwm)": "tvs", "Voltage Rating (DC)": "rating", "Voltage Rating": "rating",
                "Voltage - Max": "rating", "Voltage - DC Reverse(Vr)": "vr"}


# ---------------------------------------------------------------- the checks
class Lint:
    def __init__(self, a):
        self.comps, self.nets = read_netlist(a.netlist)
        self.bom, self.cpl = read_bom(a.bom), read_cpl(a.cpl)
        self.cache = json.loads(pathlib.Path(a.jlc_cache).read_text())
        self.rules = json.loads(pathlib.Path(a.net_voltages).read_text()) if a.net_voltages else {}
        self.extra_dnp = set(pathlib.Path(a.dnp_extra).read_text().split()) if a.dnp_extra else set()
        self.pcb = read_pcb(a.pcb) if a.pcb else (None, None, None)
        self.pad_counts = self.pcb[2]
        self.pos = lint_placement.read_pos(a.pos) if getattr(a, "pos", None) else None
        self.rotations = lint_placement.load_table(getattr(a, "rotations", None)) if getattr(a, "rotations", None) else None
        self.dielectric_rules = lint_identity.load_dielectric_rules(getattr(a, "dielectric_rules", None))
        self.boards = a.boards
        self.waivers = json.loads(pathlib.Path(a.waivers).read_text()) if a.waivers else {}
        dr = getattr(a, "datasheet_ratings", None)
        self.ds_ratings = json.loads(pathlib.Path(dr).read_text()) if dr else {}
        self.findings = []

    def add(self, sev, check, ref, msg):
        # "check:ref" waives a WARN only; a FAIL needs its own "FAIL:check:ref" key, so a waiver written for
        # one concern (e.g. "no rating published") cannot hide a different, harder one (a 30 V rating).
        key = f"FAIL:{check}:{ref}" if sev == "FAIL" else f"{check}:{ref}"
        if key in self.waivers and sev in ("FAIL", "WARN"):
            sev, msg = "WAIVED", f"{msg} -- waiver: {self.waivers[key]}"
        self.findings.append(dict(severity=sev, check=check, ref=ref, message=msg))

    def rec(self, row):
        return self.cache.get(row["lcsc"])

    def run(self):
        for f in (self.check_dnp, self.check_category, self.check_voltage, self.check_basic, self.check_tht,
                  self.check_sets, self.check_outline, self.check_stock):
            f()
        for f in (lint_identity.check_mpn, lint_identity.check_dielectric, lint_identity.check_function,
                  lint_placement.check_placement):
            f(self)
        return self.findings

    # a
    def check_dnp(self):
        dnp = {r for r, c in self.comps.items() if c["dnp"]}
        for row in self.bom:
            for r in row["refs"]:
                if r in dnp:
                    self.add("FAIL", "a-DNP", r, f"schematic DNP part is in the BOM line {row['lcsc'] or row['comment']}")
                elif r in self.extra_dnp:
                    self.add("FAIL", "a-DNP", r, "owner-fit / DNP list part is in the BOM")
        for r in self.cpl:
            if r in dnp or r in self.extra_dnp:
                self.add("FAIL", "a-DNP", r, "DNP part is in the CPL (the machine will place it)")

    # b
    def check_category(self):
        for row in self.bom:
            ref = row["refs"][0]
            label = ",".join(row["refs"][:3]) + ("..." if len(row["refs"]) > 3 else "")
            if not re.fullmatch(r"C\d+", row["lcsc"]):
                self.add("WARN", "b-CATEGORY", label, f"no LCSC number ('{row['lcsc']}'): JLC cannot source this line")
                continue
            r = self.rec(row)
            if not r:
                self.add("FAIL", "b-CATEGORY", label, f"{row['lcsc']} not found in JLC's library")
                continue
            k, cat = cls(ref), r.get("parent_category") or ""
            ok = (cat not in NOT_IC) if k == "U" else (cat in CLASS_CATEGORIES.get(k, {cat}))
            if not ok:
                self.add("FAIL", "b-CATEGORY", label, f"{row['lcsc']} is '{r.get('category')}' ({r.get('mpn')}), "
                         f"not a {k} part")
                continue
            for problem in self.value_mismatch(k, row, r):
                self.add("FAIL", "b-CATEGORY", label, f"{row['lcsc']} {r.get('mpn')}: {problem}")

    def value_mismatch(self, k, row, r):
        out, at = [], r.get("attributes") or {}
        comment, fp = row["comment"], row["footprint"] or self.comps.get(row["refs"][0], {}).get("footprint", "")
        size = re.search(r"_(0201|0402|0603|0805|1206|1210|1812|2010|2512)_", fp)
        if size and k in PASSIVE and size.group(1) != (r.get("package") or ""):
            out.append(f"package {r.get('package')} but footprint is {size.group(1)}")
        want = {"R": ("Resistance", "R"), "C": ("Capacitance", "F"), "L": ("Inductance", "H"),
                "Y": ("Frequency", "Hz")}.get(k)
        if want:
            w, g = num(comment.split("/")[0], ""), num(at.get(want[0]) or "", "")
            if w and g and not math.isclose(w, g, rel_tol=1e-3):
                out.append(f"{want[0].lower()} {at.get(want[0])} but the schematic value is {comment}")
        tol = re.search(r"(\d+(?:\.\d+)?)\s*%", comment)
        if tol and k in PASSIVE:
            have = re.search(r"(\d+(?:\.\d+)?)%", at.get("Tolerance") or r.get("describe", ""))
            if not have or float(have.group(1)) > float(tol.group(1)):
                out.append(f"tolerance {at.get('Tolerance')} looser than {tol.group(0)}")
        if k == "C" and volts(comment) and (volts(at.get("Voltage Rating")) or 0) < volts(comment):
            out.append(f"rated {at.get('Voltage Rating')} below the schematic's {volts(comment):g} V")
        if k == "J":
            pins = re.search(r"_(\d)x(\d{2})", fp)
            have = connector_pins(r)
            if pins and have and int(pins.group(1)) * int(pins.group(2)) != have:
                out.append(f"{have} pins but the footprint has {int(pins.group(1)) * int(pins.group(2))}")
            pitch, have_p = re.search(r"_P(\d+\.\d+)mm", fp), re.search(r"P=(\d+\.\d+)mm", r.get("package") or "")
            if pitch and have_p and float(pitch.group(1)) != float(have_p.group(1)):
                out.append(f"pitch {have_p.group(1)} mm but the footprint is {pitch.group(1)} mm")
        return out

    # c
    def rating(self, ref, row):
        """(volts, which, record) for fuses, capacitors and TVS/ESD diodes, else None."""
        cands = [self.rec(row)] if row and self.rec(row) else []
        cands = [c for c in cands if c.get("parent_category") in CLASS_CATEGORIES.get(cls(ref), set())]
        if not cands:   # wrong or missing LCSC: fall back to the MPN the schematic/BOM name
            text = f"{self.comps.get(ref, {}).get('mpn', '')} {row['comment'] if row else ''}"
            toks = {t.upper() for t in re.split(r"[ /,()]+", text) if len(t) > 3}
            cands = [c for c in self.cache.values() if c and (c.get("mpn") or "").upper() in toks]
        for r in cands:
            at = r.get("attributes") or {}
            ds = self.ds_ratings.get(r.get("code")) or {}
            if ds and (ds.get("mpn") or "").upper() == (r.get("mpn") or "").upper() and not any(
                    volts(at.get(k) or "") is not None for k in VOLTAGE_KEYS):   # JLC's own rating always wins
                at = {**at, **{k: v for k, v in ds.items() if k in VOLTAGE_KEYS}}
            for key, kind in VOLTAGE_KEYS.items():
                v = volts(at.get(key) or "")
                if v is not None:
                    return v, kind, r
        return None

    def check_voltage(self):
        if not self.rules:
            return
        pairs = {frozenset(k.split("|")): v for k, v in self.rules.get("pairs", {}).items()}
        for row in self.bom:
            for ref in row["refs"]:
                k = cls(ref)
                if k not in ("F", "C", "D", "L"):   # L: Gemini REV-0006 M-3 (winding-to-core withstand)
                    continue
                nets = self.nets.get(ref, set())
                lim = [net_limits(self.rules, n) for n in nets]
                known = [x for x in lim if x]
                if not known or max(x[0] for x in known) == 0:
                    continue
                if frozenset(nets) in pairs:
                    vmax = vfault = pairs[frozenset(nets)]
                else:
                    # a fuse must interrupt the full rail-to-ground voltage; other parts see the difference
                    # an inductor's winding sees the rail against its (often conductive) core, like a fuse
                    floor = min(x[0] for x in known) if len(known) == len(lim) and k not in ("F", "L") else 0.0
                    vmax = max(x[0] for x in known) - floor
                    vfault = max(x[1] for x in known) - floor
                rt = self.rating(ref, row)
                if not rt:
                    r = self.rec(row) or {}
                    if k == "L" and vfault <= 30.0:
                        pass                                  # low-voltage inductors: ratings are rarely published
                    elif k != "D":
                        self.add("WARN", "c-VOLTAGE", ref, f"no voltage rating found; net needs {vfault:g} V")
                    elif r.get("parent_category") in ("Diodes", "Circuit Protection"):   # LEDs are exempt
                        self.add("FAIL", "c-VOLTAGE", ref, f"{row['lcsc']} {r.get('mpn')}: no voltage rating in JLC's "
                                 f"data; net needs {vfault:g} V")
                    continue
                v, kind, r = rt
                where = f"{r['code']} {r.get('mpn')} ({'Vrwm' if kind == 'tvs' else 'rated'} {v:g} V) on {sorted(nets)}"
                if kind == "tvs":
                    if v < vmax:
                        self.add("FAIL", "c-VOLTAGE", ref, f"{where}: stand-off below the {vmax:g} V working voltage")
                    elif v < vfault:
                        self.add("WARN", "c-VOLTAGE", ref, f"{where}: conducts under the {vfault:g} V fault case")
                elif (k in ("F", "C", "L") or kind == "vr") and v < vfault:
                    self.add("FAIL", "c-VOLTAGE", ref, f"{where}: below the {vfault:g} V the net can reach")
                claim = volts(row["comment"])
                if claim and k == "F" and claim > v:
                    self.add("FAIL", "c-VOLTAGE", ref, f"BOM text claims {claim:g} V but the part is rated {v:g} V")

    # d
    def check_basic(self):
        for row in self.bom:
            ref, r = row["refs"][0], self.rec(row)
            if cls(ref) not in PASSIVE or not r or r.get("library") in ("basic", "preferred"):
                continue
            alt = self.basic_alternative(r, row)
            msg = f"{row['lcsc']} {r.get('mpn')} is {r.get('library')} ({len(row['refs'])} places)"
            self.add("WARN", "d-BASIC", ",".join(row["refs"][:3]) + ("..." if len(row["refs"]) > 3 else ""),
                     msg + (f"; basic equivalent {alt['code']} {alt['mpn']} ({alt['describe'][:60]})" if alt
                            else "; no basic/preferred part with the same value, package, tolerance, voltage and dielectric in the cache"))

    def basic_alternative(self, r, row):
        at = r.get("attributes") or {}
        key = {"Resistors": "Resistance", "Capacitors": "Capacitance"}.get(r.get("parent_category"))
        if not key:
            return None
        need_n = len(row["refs"]) * (self.boards or 1)
        tol = lambda a: float((re.search(r"(\d+(?:\.\d+)?)%", a.get("Tolerance") or "") or [0, 99])[1])  # noqa: E731
        best = None
        for c in self.cache.values():
            if not c or c.get("library") not in ("basic", "preferred") or c.get("package") != r.get("package"):
                continue
            ca = c.get("attributes") or {}
            if c.get("parent_category") != r.get("parent_category") or (c.get("stock") or 0) < need_n:
                continue
            if not math.isclose(num(ca.get(key) or "") or -1, num(at.get(key) or "") or -2, rel_tol=1e-3):
                continue
            if tol(ca) > tol(at):
                continue
            if key == "Capacitance" and ((volts(ca.get("Voltage Rating")) or 0) < (volts(at.get("Voltage Rating")) or 0)
                                         or DIELECTRIC.get(ca.get("Temperature Coefficient"), -1)
                                         < DIELECTRIC.get(at.get("Temperature Coefficient"), 0)):
                continue
            if not best or (c.get("stock") or 0) > (best.get("stock") or 0):
                best = c
        return best

    # e
    def check_tht(self):
        attrs = self.pcb[0]
        for row in self.bom:
            for ref in row["refs"]:
                fp = self.comps.get(ref, {}).get("footprint", row["footprint"])
                tht = ("through_hole" in attrs.get(ref, "")) if attrs else bool(THT_HINT.search(fp))
                if tht:
                    self.add("WARN", "e-THT", ref, f"through-hole part in the turnkey BOM ({fp}): hand-assembly fee, or owner-fit it")

    # f
    def check_sets(self):
        bom_refs = [r for row in self.bom for r in row["refs"]]
        for r in {x for x in bom_refs if bom_refs.count(x) > 1}:
            self.add("FAIL", "f-SETS", r, "designator appears on more than one BOM line")
        for row in self.bom:  # critic2 m1: a Quantity that disagrees with its designator list
            if row.get("qty") is not None and row["qty"] != len(row["refs"]):
                self.add("FAIL", "f-SETS", ",".join(row["refs"][:3]), f"Quantity {row['qty']} but {len(row['refs'])} designators")
        b, c = set(bom_refs), set(self.cpl)
        for r in sorted(b - c):
            self.add("FAIL", "f-SETS", r, "in the BOM but not the CPL")
        for r in sorted(c - b):
            self.add("FAIL", "f-SETS", r, "in the CPL but not the BOM")
        for r in sorted((b | c) - set(self.comps)):
            self.add("FAIL", "f-SETS", r, "not a part in the schematic")

    # g
    def check_outline(self):
        box = self.pcb[1]
        if not box:
            return
        x0, y0, x1, y1 = box
        bad = [r for r, row in self.cpl.items()
               if not (x0 <= float(row["Mid X"]) <= x1 and y0 <= float(row["Mid Y"]) <= y1)]
        if bad:
            self.add("FAIL", "g-OUTLINE", f"{len(bad)} parts", f"CPL positions outside the board outline "
                     f"x {x0:g}..{x1:g}, y {y0:g}..{y1:g} (e.g. {bad[0]} at {self.cpl[bad[0]]['Mid X']}, {self.cpl[bad[0]]['Mid Y']})")

    # h
    def check_stock(self):
        if not self.boards:
            return
        for row in self.bom:
            r = self.rec(row)
            if not r:
                continue
            need = len(row["refs"]) * self.boards + (r.get("attrition") or 0)
            if (r.get("stock") or 0) < need:
                self.add("FAIL", "h-STOCK", row["refs"][0], f"{row['lcsc']} {r.get('mpn')}: JLC stock {r.get('stock')} "
                         f"< {need} needed (checked {r.get('checked')})")
            elif (r.get("moq") or 1) > 10 * need:
                self.add("WARN", "h-STOCK", row["refs"][0], f"{row['lcsc']}: minimum order {r.get('moq')} for {need} needed")


def report(findings, title):
    order = {"FAIL": 0, "WARN": 1, "WAIVED": 2, "INFO": 3}
    counts = {s: sum(f["severity"] == s for f in findings) for s in order}
    lines = [f"# {title}", "", " | ".join(f"**{s}** {n}" for s, n in counts.items()), "",
             "| Severity | Check | Ref | Finding |", "|---|---|---|---|"]
    for f in sorted(findings, key=lambda f: (order[f["severity"]], f["check"], f["ref"])):
        lines.append(f"| {f['severity']} | {f['check']} | {f['ref']} | {f['message'].replace('|', '/')} |")
    return "\n".join(lines) + "\n", counts


def main(argv=None):
    ap = argparse.ArgumentParser(description="Lint a JLCPCB BOM/CPL pair against a KiCad netlist")
    for a in ("--netlist", "--bom", "--cpl", "--jlc-cache"):
        ap.add_argument(a, required=True)
    for a in ("--net-voltages", "--dnp-extra", "--pcb", "--waivers", "--report", "--title", "--pos", "--rotations",
              "--dielectric-rules", "--datasheet-ratings"):
        ap.add_argument(a)
    ap.add_argument("--boards", type=int)
    a = ap.parse_args(argv)
    findings = Lint(a).run()
    text, counts = report(findings, a.title or f"bom_lint: {pathlib.Path(a.bom).name}")
    if a.report:
        pathlib.Path(a.report).write_text(text)
        pathlib.Path(a.report).with_suffix(".json").write_text(json.dumps(findings, indent=1) + "\n")
    print(text if not a.report else f"{counts} -> {a.report}")
    return 1 if counts["FAIL"] else 0


if __name__ == "__main__":
    sys.exit(main())
