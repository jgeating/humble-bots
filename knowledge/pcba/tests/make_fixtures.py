"""Rebuild tests/fixtures/ from the RCB3 sources (run by hand; the tests only read fixtures/).

Inputs: Gemini's RCB3 schematic/PCB (read-only), the original RCB3 JLC BOM/CPL, and the
RCB3-CR package in projects/penny-rcb/redesign/ (run its generate.py first).
"""
import pathlib
import re
import shutil
import xml.etree.ElementTree as ET

T = pathlib.Path(__file__).resolve().parent
REPO = T.parents[2]
F = T / "fixtures"
RCB3 = REPO / "gemini/projects/penny/pcba/outputs/RCB3"
CR = REPO / "projects/penny-rcb/redesign"


def trim_netlist(src, dst):
    root = ET.parse(src).getroot()
    out = ET.Element("export", version="E")
    comps = ET.SubElement(out, "components")
    for c in root.iter("comp"):
        n = ET.SubElement(comps, "comp", ref=c.get("ref"))
        ET.SubElement(n, "value").text = c.findtext("value")
        ET.SubElement(n, "footprint").text = c.findtext("footprint")
        for p in c.findall("property"):
            if p.get("name") in ("MPN", "LCSC", "dnp"):
                ET.SubElement(n, "property", {k: v for k, v in p.attrib.items()})
    nets = ET.SubElement(out, "nets")
    for net in root.iter("net"):
        e = ET.SubElement(nets, "net", code=net.get("code"), name=net.get("name"))
        for node in net.findall("node"):
            ET.SubElement(e, "node", ref=node.get("ref"), pin=node.get("pin"))
    ET.ElementTree(out).write(dst, encoding="utf-8")


def trim_pcb(src, dst):
    """Keep each footprint's reference and attr, and the Edge.Cuts graphics."""
    s = src.read_text()
    keep = ["(kicad_pcb"]
    for blk in re.split(r"\n\t\(footprint ", s)[1:]:
        ref = re.search(r'\(property "Reference" "([^"]+)"', blk).group(1)
        attr = re.search(r"\(attr ([^)]*)\)", blk)
        pads = "".join(f'\n\t\t(pad "{n}")' for n in sorted(set(re.findall(r'\(pad "([^"]+)"', blk))))
        keep.append(f'\t(footprint "{blk.split(chr(34))[1]}"\n\t\t(property "Reference" "{ref}")\n\t\t(attr {attr.group(1) if attr else ""}){pads}\n\t)')
    for blk in re.split(r"\n\t\(gr_", s)[1:]:
        blk = blk.split("\n\t(")[0]
        if '(layer "Edge.Cuts")' in blk:
            keep.append("\t(gr_" + blk.rstrip())
    dst.write_text("\n".join(keep) + "\n)\n")


if __name__ == "__main__":
    F.mkdir(exist_ok=True)
    trim_netlist(CR / "build/RCB3.net.xml", F / "rcb3.net.xml")
    trim_pcb(RCB3 / "RCB3.kicad_pcb", F / "rcb3_min.kicad_pcb")
    for src, name in [(RCB3 / "production/RCB3-BOM-JLCPCB.csv", "orig_bom.csv"),
                      (RCB3 / "production/RCB3-CPL-JLCPCB.csv", "orig_cpl.csv"),
                      (CR / "production/RCB3-CR-BOM-JLCPCB.csv", "cr_bom.csv"),
                      (CR / "production/RCB3-CR-CPL-JLCPCB.csv", "cr_cpl.csv"),
                      (CR / "production/owner_fit.txt", "cr_owner_fit.txt"),
                      (CR / "data/jlc_cache.json", "jlc_cache.json"),
                      (CR / "data/net_voltages.json", "net_voltages.json"),
                      (CR / "data/waivers.json", "cr_waivers.json"),
                      (CR / "data/datasheet_ratings.json", "datasheet_ratings.json"),
                      (CR / "build/RCB3-all.pos", "rcb3.pos"),                 # fresh kicad-cli pcb export pos
                      (CR / "data/jlc_rotations.json", "jlc_rotations.json"),
                      (CR / "data/dielectric.json", "dielectric.json")]:
        shutil.copyfile(src, F / name)
    (F / "empty_rotations.json").write_text('{"footprints": {}, "overrides": {}}\n')
    print("fixtures ->", F)
