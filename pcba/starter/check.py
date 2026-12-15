"""Check the design intent, and optionally the KiCad netlist against it.

    python3 check.py                         # check design_spec.py, write connection_table.md
    python3 check.py --netlist board.xml     # also compare KiCad's netlist with the intent
                                             # (kicad-cli sch export netlist --format kicadxml -o board.xml board.kicad_sch)
Exit status 1 if anything FAILs. These checks are deliberately small: add one for every mistake you find,
and add a planted fault for it in seed_faults.py so you know the check works.
"""
import argparse
import importlib
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

HERE = Path(__file__).resolve().parent


def run(spec):
    """Return a list of (status, check, ref, message); status is FAIL or OK."""
    out = []
    add = lambda st, ck, ref, msg: out.append((st, ck, ref, msg))
    nets, parts, rules = spec.NETS, spec.PARTS, spec.RULES
    vmax = lambda n: nets[n][1]

    # 1. complete: every pin on a known net, every part cites its source
    for ref, p in parts.items():
        for pad, (_, net) in p["pins"].items():
            if net not in nets:
                add("FAIL", "complete", ref, f"pad {pad} is on net {net!r}, which has no voltage in NETS")
        if not p.get("source"):
            add("FAIL", "complete", ref, "no datasheet source for its pins and ratings")
    if any(st == "FAIL" for st, *_ in out):
        return out  # the other checks need every net to have a voltage

    # TVS clamp voltage on each net it protects
    clamp = {}
    for ref, p in parts.items():
        if p["kind"] == "tvs":
            k = _pin(p, "K")
            clamp[k] = max(clamp.get(k, 0.0), p["ratings"]["VC"])

    # 2. TVS: cathode on the positive net, stand-off above normal, breakdown above the worst case
    for ref, p in parts.items():
        if p["kind"] != "tvs":
            continue
        k, a, r = _pin(p, "K"), _pin(p, "A"), p["ratings"]
        if vmax(k) <= vmax(a):
            add("FAIL", "polarity", ref, f"cathode on {k} is not above anode on {a}: reversed, it shorts the rail")
            continue
        if r["VRWM"] < nets[k][0]:
            add("FAIL", "tvs", ref, f"stand-off {r['VRWM']} V below the normal {nets[k][0]} V on {k}: it conducts in use")
        if r["VBR_min"] <= vmax(k):
            add("FAIL", "tvs", ref, f"breakdown {r['VBR_min']} V min is not above the worst case {vmax(k)} V on {k}")

    # 3. voltage rating of every capacitor, fuse and connector >= worst case on its nets (and any TVS clamp)
    for ref, p in parts.items():
        if p["kind"] not in ("cap", "fuse", "connector"):
            continue
        need = max(max(vmax(n), clamp.get(n, 0.0)) for _, n in p["pins"].values())
        have = p["ratings"]["V"]
        if have < need:
            add("FAIL", "voltage", ref, f"rated {have} V, sees up to {need} V (net worst case or TVS clamp)")
        else:
            add("OK", "voltage", ref, f"rated {have} V >= {need} V")

    # 4. LED: polarity, then current and resistor power at the worst-case supply
    for ref, p in parts.items():
        if p["kind"] != "led":
            continue
        a, k = _pin(p, "A"), _pin(p, "K")
        if vmax(a) < vmax(k):
            add("FAIL", "polarity", ref, f"anode on {a} is below cathode on {k}: reversed, it never lights")
            continue
        rs = [(r, q) for r, q in parts.items() if q["kind"] == "res" and a in [n for _, n in q["pins"].values()]]
        if not rs:
            add("FAIL", "led", ref, f"no series resistor on its anode net {a}: nothing limits its current")
            continue
        rref, rq = rs[0]
        supply = [n for _, n in rq["pins"].values() if n != a][0]
        i = (vmax(supply) - p["ratings"]["Vf"]) / rq["ohms"]
        pw = i * i * rq["ohms"]
        if i > p["ratings"]["If_max"]:
            add("FAIL", "led", ref, f"{i*1e3:.1f} mA at {vmax(supply)} V exceeds its {p['ratings']['If_max']*1e3:.0f} mA rating")
        else:
            add("OK", "led", ref, f"{i*1e3:.1f} mA worst case")
        lim = rules["power_derating"] * rq["ratings"]["P"]
        if pw > lim:
            add("FAIL", "power", rref, f"{pw*1e3:.0f} mW worst case, over {lim*1e3:.0f} mW (80 % of rating)")
        else:
            add("OK", "power", rref, f"{pw*1e3:.0f} mW worst case of {rq['ratings']['P']*1e3:.0f} mW")
    return out


def compare_netlist(spec, xml_path):
    """KiCad netlist (kicadxml) against the intent: same ref, pad and net for every pin."""
    out, drawn = [], {}
    for net in ET.parse(xml_path).getroot().iter("net"):
        name = net.get("name", "").lstrip("/")
        for node in net.iter("node"):
            drawn[(node.get("ref"), node.get("pin"))] = name
    want = {(r, pad): n for r, p in spec.PARTS.items() for pad, (_, n) in p["pins"].items()}
    for key in sorted(set(want) | set(drawn)):
        w, d = want.get(key), drawn.get(key)
        if w != d:
            out.append(("FAIL", "netlist", key[0], f"pad {key[1]}: intent {w!r}, drawn {d!r}"))
    if not out:
        out.append(("OK", "netlist", "*", f"{len(want)} pins match the intent"))
    return out


def connection_table(spec):
    rows = ["| Ref | Pad | Pin | Net | Value | Part number |", "|---|---|---|---|---|---|"]
    for ref, p in spec.PARTS.items():
        for pad, (name, net) in p["pins"].items():
            rows.append(f"| {ref} | {pad} | {name} | {net} | {p['value']} | {p['mpn']} |")
    return f"# Connection table: {spec.BOARD}\n\n" + "\n".join(rows) + "\n"


def _pin(p, name):
    return next(n for nm, n in p["pins"].values() if nm == name)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--netlist")
    ap.add_argument("--spec", default="design_spec")
    args = ap.parse_args()
    sys.path.insert(0, str(HERE))
    spec = importlib.import_module(args.spec)
    res = run(spec) + (compare_netlist(spec, args.netlist) if args.netlist else [])
    for st, ck, ref, msg in res:
        print(f"{st:4}  {ck:9} {ref:4} {msg}")
    (HERE / "connection_table.md").write_text(connection_table(spec))
    fails = sum(r[0] == "FAIL" for r in res)
    print(f"\n{fails} FAIL, {len(res) - fails} OK. Connection table: connection_table.md")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main())
