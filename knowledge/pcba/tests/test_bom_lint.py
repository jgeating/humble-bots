"""Tests for knowledge/pcba/bom_lint.py.  Offline: everything comes from tests/fixtures/.

Seeded faults reproduce the three RCB3 bugs found on 2026-11-08
(projects/penny-rcb/analyses/claude/cost_review/TEARDOWN.md):
  1. DNP R626/R627 placed by the JLC BOM/CPL (generate_production_package.py ignored dnp)
  2. LCSC numbers of the wrong category (C2890047, an LDO, for a JST-GH connector)
  3. a 32 V fuse (0297003.WXNV) on a 50.4 V / 56 V battery input
Seeded faults S1-S5 reproduce the critic's 2026-11-08 review of the RCB3-CR package
(projects/penny-rcb/redesign/review/RCB3-CR_critic.md, M2), all of which the first lint passed:
  S1 wrong IC in the right category (U310-U330 CAN transceiver -> C129581 TPS2051C power switch)
  S2 C0G -> X7R (C412... C53547 -> C1523)
  S3 U201 moved to the bottom at 90 deg in the CPL
  S4 J641 and U641 CPL positions swapped
  S5 D102 TVS (SMCJ51A) replaced by C15874, an SS310 Schottky
Run:  python -m unittest discover -s knowledge/pcba/tests   (or pytest knowledge/pcba)
"""
import argparse
import csv
import json
import pathlib
import shutil
import sys
import tempfile
import unittest

T = pathlib.Path(__file__).resolve().parent
sys.path.insert(0, str(T.parent))
import bom_lint  # noqa: E402

F = T / "fixtures"


def lint(bom, cpl, **kw):
    a = argparse.Namespace(netlist=F / "rcb3.net.xml", bom=bom, cpl=cpl, jlc_cache=F / "jlc_cache.json",
                           net_voltages=F / "net_voltages.json", dnp_extra=None, pcb=F / "rcb3_min.kicad_pcb",
                           boards=5, waivers=None)
    for k, v in kw.items():
        setattr(a, k, v)
    return bom_lint.Lint(a).run()


def fails(findings, check=None, ref=None):
    return [f for f in findings if f["severity"] == "FAIL" and (check is None or f["check"] == check)
            and (ref is None or ref in f["ref"])]


def clean_kw():
    return dict(dnp_extra=F / "cr_owner_fit.txt", waivers=F / "cr_waivers.json", pos=F / "rcb3.pos",
                rotations=F / "jlc_rotations.json", dielectric_rules=F / "dielectric.json",
                datasheet_ratings=F / "datasheet_ratings.json")


class Package(unittest.TestCase):
    """A scratch copy of the clean RCB3-CR BOM and CPL."""

    def setUp(self):
        self.tmp = pathlib.Path(tempfile.mkdtemp())
        self.bom, self.cpl = self.tmp / "bom.csv", self.tmp / "cpl.csv"
        shutil.copyfile(F / "cr_bom.csv", self.bom)
        shutil.copyfile(F / "cr_cpl.csv", self.cpl)

    def tearDown(self):
        shutil.rmtree(self.tmp)

    def rows(self, path):
        with open(path, encoding="utf-8") as f:
            return list(csv.DictReader(f))

    def write(self, path, rows):
        with open(path, "w", newline="") as f:
            w = csv.DictWriter(f, fieldnames=list(rows[0]))
            w.writeheader()
            w.writerows(rows)

    def add_cpl(self, ref, x="100.0", y="-60.0", layer="Bottom"):
        rows = self.rows(self.cpl)
        rows.append({"Designator": ref, "Mid X": x, "Mid Y": y, "Layer": layer, "Rotation": "0.0"})
        self.write(self.cpl, rows)



class Seeded(Package):
    """Start from the clean RCB3-CR package and seed one RCB3 bug at a time."""

    def test_clean_package_passes(self):
        out = lint(self.bom, self.cpl, **clean_kw())
        self.assertEqual(fails(out), [])
        self.assertEqual([f for f in out if f["severity"] == "WARN"], [])

    def test_bug1_dnp_part_placed(self):
        rows = self.rows(self.bom)
        for r in rows:
            if r["LCSC Part #"] == "C11702":          # the 1k line, as in RCB3
                r["Designator"] += ",R626"
                r["Quantity"] = str(int(r["Quantity"]) + 1)
        self.write(self.bom, rows)
        self.add_cpl("R626")
        out = fails(lint(self.bom, self.cpl, **clean_kw()), "a-DNP", "R626")
        self.assertEqual(len(out), 2, out)            # caught in the BOM and in the CPL

    def test_bug2_wrong_lcsc_category(self):
        rows = self.rows(self.bom)
        for r in rows:
            if r["LCSC Part #"] == "C161692":         # JST-GH 4-pin -> RCB3's C2890047 (an LDO)
                r["LCSC Part #"] = "C2890047"
        self.write(self.bom, rows)
        out = fails(lint(self.bom, self.cpl, **clean_kw()), "b-CATEGORY", "J310")
        self.assertTrue(out and "Low Drop Out" in out[0]["message"], out)
        self.assertTrue(fails(lint(self.bom, self.cpl, **clean_kw()), "h-STOCK", "J310"))   # and it has 0 stock

    def seed_fuse(self, lcsc, comment):
        rows = self.rows(self.bom)
        rows.append({"Comment": comment, "Designator": "F101", "Footprint": "Fuseholder_Blade_Mini_Keystone_3568",
                     "Quantity": "1", "LCSC Part #": lcsc})
        self.write(self.bom, rows)
        self.add_cpl("F101", "70.0", "-40.0", "Top")
        owner = self.tmp / "owner.txt"
        owner.write_text("\n".join(r for r in (F / "cr_owner_fit.txt").read_text().split() if r != "F101"))
        return lint(self.bom, self.cpl, dnp_extra=owner, waivers=F / "cr_waivers.json")

    def test_bug3_32v_fuse_on_50v_input(self):
        out = fails(self.seed_fuse("C151092", "MINI BLADE FUSE 3A 58V (0297003.WXNV)"), "c-VOLTAGE", "F101")
        self.assertTrue(any("rated 32 V" in f["message"] and "56 V" in f["message"] for f in out), out)
        self.assertTrue(any("claims 58 V" in f["message"] for f in out), out)

    def test_bug3_fixed_by_58v_fuse(self):
        out = self.seed_fuse("C3661685", "MINI BLADE FUSE 3A 58V (0997003.WXN)")
        self.assertEqual(fails(out, "c-VOLTAGE"), [])
        self.assertTrue([f for f in out if f["check"] == "e-THT" and f["ref"] == "F101"])  # THT in turnkey is listed

    def test_inductor_on_56v_rail_unrated_warns(self):     # Gemini REV-0006 M-3
        out = lint(self.bom, self.cpl, **dict(clean_kw(), waivers=None, datasheet_ratings=None))
        for ref in ("L101", "L102"):
            self.assertTrue([f for f in out if f["severity"] == "WARN" and f["check"] == "c-VOLTAGE" and f["ref"] == ref])

    def test_inductor_rated_30v_on_56v_rail_fails(self):  # the original FXL0630-100-M (30 V), review R5
        cache = self.tmp / "cache.json"
        d = json.loads((F / "jlc_cache.json").read_text())
        d["C540965"]["attributes"]["Voltage Rating"] = "30V"      # JLC's own figure beats the datasheet file
        cache.write_text(json.dumps(d))
        out = fails(lint(self.bom, self.cpl, **dict(clean_kw(), jlc_cache=cache)), "c-VOLTAGE", "L101")
        self.assertTrue(any("rated 30 V" in f["message"] for f in out), out)

    def seed_ratings(self, **entry):
        d = json.loads((F / "datasheet_ratings.json").read_text())
        d["C540965"].update(entry)
        path = self.tmp / "ratings.json"
        path.write_text(json.dumps(d))
        return lint(self.bom, self.cpl, **dict(clean_kw(), datasheet_ratings=path))

    def test_datasheet_rating_below_fault_fails(self):    # HFB-0053: a 50 V datasheet rating on the 56 V rail
        out = fails(self.seed_ratings(**{"Voltage Rating": "50V"}), "c-VOLTAGE", "L101")
        self.assertTrue(any("rated 50 V" in f["message"] and "56 V" in f["message"] for f in out), out)

    def test_datasheet_rating_for_another_mpn_is_ignored(self):   # a rating filed under the wrong LCSC number
        out = self.seed_ratings(mpn="FXL0630-100-MV75")
        self.assertTrue([f for f in out if f["check"] == "c-VOLTAGE" and f["ref"] == "L101" and f["severity"] == "WARN"])

    def test_bom_cpl_disagree(self):
        rows = [r for r in self.rows(self.cpl) if r["Designator"] != "C104"]
        self.write(self.cpl, rows)
        self.assertTrue(fails(lint(self.bom, self.cpl, **clean_kw()), "f-SETS", "C104"))

    def test_quantity_disagrees_with_designators(self):
        # critic2 m1 (projects/penny-rcb/redesign/review/RCB3-CR_critic2.md)
        rows = self.rows(self.bom)
        rows[0]["Quantity"] = str(int(rows[0]["Quantity"]) + 1)
        self.write(self.bom, rows)
        self.assertTrue(fails(lint(self.bom, self.cpl, **clean_kw()), "f-SETS"))

    def test_mirrored_cpl_off_board(self):
        rows = self.rows(self.cpl)
        for r in rows:
            r["Mid Y"] = str(abs(float(r["Mid Y"])))      # what RCB3's generator did
        self.write(self.cpl, rows)
        self.assertTrue(fails(lint(self.bom, self.cpl, **clean_kw()), "g-OUTLINE"))

    def test_stock_short_for_many_boards(self):
        out = fails(lint(self.bom, self.cpl, boards=100, **clean_kw()), "h-STOCK")
        self.assertTrue(any("STM32H723ZGT6" in f["message"] for f in out), out)


class CriticSeeded(Package):
    """The five faults the critic seeded into the RCB3-CR package; each must now FAIL."""

    def edit(self, path, fn):
        rows = self.rows(path)
        for r in rows:
            fn(r)
        self.write(path, rows)

    def run_lint(self):
        return lint(self.bom, self.cpl, **clean_kw())

    def test_s1_wrong_ic_right_category(self):
        self.edit(self.bom, lambda r: r.update({"LCSC Part #": "C129581"}) if r["LCSC Part #"] == "C3234993" else None)
        out = self.run_lint()
        self.assertFalse(fails(out, "b-CATEGORY", "U310"))           # the old gate: still an IC, so it passed
        f = fails(out, "b-MPN", "U310")
        self.assertTrue(f and "TCAN1044AVDRQ1" in f[0]["message"] and "TPS2051C" in f[0]["message"], out)

    def test_s2_c0g_to_x7r(self):
        self.edit(self.bom, lambda r: r.update({"LCSC Part #": "C1523"}) if r["LCSC Part #"] == "C53547" else None)
        f = fails(self.run_lint(), "b-DIELECTRIC", "C412")
        self.assertTrue(f and "X7R" in f[0]["message"] and "C0G" in f[0]["message"], f)

    def test_s3_u201_to_bottom(self):
        self.edit(self.cpl, lambda r: r.update({"Layer": "Bottom", "Rotation": "90.0"}) if r["Designator"] == "U201" else None)
        f = fails(self.run_lint(), "g-PLACE", "U201")
        self.assertTrue(f and "bottom" in f[0]["message"].lower() or "Bottom" in f[0]["message"], f)

    def test_s4_two_positions_swapped(self):
        rows = self.rows(self.cpl)
        a, b = (next(r for r in rows if r["Designator"] == d) for d in ("J641", "U641"))
        for k in ("Mid X", "Mid Y"):
            a[k], b[k] = b[k], a[k]
        self.write(self.cpl, rows)
        out = self.run_lint()
        self.assertTrue(fails(out, "g-PLACE", "J641") and fails(out, "g-PLACE", "U641"), fails(out))

    def test_s5_tvs_replaced_by_schottky(self):
        self.edit(self.bom, lambda r: r.update({"LCSC Part #": "C15874"}) if r["LCSC Part #"] == "C408371" else None)
        out = self.run_lint()
        f = fails(out, "b-FUNCTION", "D102")
        self.assertTrue(f and "Schottky" in f[0]["message"] and "TVS" in f[0]["message"], out)
        self.assertTrue(fails(out, "b-MPN", "D102"))

    def test_raw_kicad_rotations_fail(self):
        """M1: a CPL with KiCad's raw angles (no JLC correction) is caught on the corrected parts."""
        with open(F / "rcb3.pos") as f:
            pos = {r["Ref"].strip('"'): r for r in csv.DictReader(f)}
        self.edit(self.cpl, lambda r: r.update({"Rotation": f"{float(pos[r['Designator']]['Rot']) % 360:.1f}"}))
        text = " ".join(f["ref"] + " " + f["message"] for f in fails(self.run_lint(), "g-PLACE"))
        for ref in ("U201", "U310", "Q621", "U102", "U661"):
            self.assertIn(ref, text)

    def test_missing_rotation_entry_warns(self):
        out = lint(self.bom, self.cpl, **dict(clean_kw(), rotations=F / "empty_rotations.json"))
        warned = {f["ref"] for f in out if f["check"] == "g-PLACE" and f["severity"] == "WARN"}
        self.assertTrue({"U201", "D102"} <= warned, warned)


class Identity(unittest.TestCase):
    def test_mpn_core(self):
        from lint_identity import same_part
        self.assertTrue(same_part("BM04B-GHS-TBT", "BM04B-GHS-TBT(LF)(SN)"))
        self.assertTrue(same_part("LP5907MFX-2.5/NOPB", "LP5907MFX-2.5/NOPB"))
        self.assertTrue(same_part("SS34", "SS34"))
        self.assertFalse(same_part("TCAN1044AVDRQ1", "TPS2051CDBVR"))
        self.assertFalse(same_part("SS34", "SS310"))

    def test_dielectric_codes(self):
        from lint_identity import dielectric_of_text as d
        self.assertEqual([d("CS1608C0G102J500NRB"), d("0402CG102J500NT"), d("GRM1555C2A6R8DA01D"),
                          d("CGA0402X7R104M160GT"), d("0402B102K500NT"), d("885012206095")],
                         ["C0G", "C0G", "C0G", "X7R", "X7R", None])


class OriginalRCB3(unittest.TestCase):
    """The RCB3 JLC package as uploaded must show all three bugs."""

    @classmethod
    def setUpClass(cls):
        cls.out = lint(F / "orig_bom.csv", F / "orig_cpl.csv")

    def test_dnp_r626_r627(self):
        self.assertEqual(len(fails(self.out, "a-DNP", "R626")), 2)
        self.assertEqual(len(fails(self.out, "a-DNP", "R627")), 2)

    def test_wrong_categories(self):
        refs = {f["ref"].split(",")[0] for f in fails(self.out, "b-CATEGORY")}
        for r in ("C102", "C104", "C110", "C222", "C511", "F101", "J201", "J310", "J510", "J621", "J702", "J704",
                  "J802", "U410"):
            self.assertIn(r, refs)

    def test_fuse_voltage(self):
        self.assertTrue(fails(self.out, "c-VOLTAGE", "F101"))

    def test_out_of_stock(self):
        refs = {f["ref"] for f in fails(self.out, "h-STOCK")}
        self.assertTrue({"R107", "D202"} <= refs, refs)


class Units(unittest.TestCase):
    def test_num(self):
        for text, want in [("4.99k", 4990), ("470R 0.1%", 470), ("6.8nF/50V", 6.8e-9), ("10kΩ", 1e4),
                           ("25MHz", 25e6), ("2.2uF/100V", 2.2e-6), ("4k99", 4990), ("10M", 1e7)]:
            self.assertAlmostEqual(bom_lint.num(text), want, delta=want * 1e-9)

    def test_connector_pins(self):
        self.assertEqual(bom_lint.connector_pins({"attributes": {"Pin Structure": "2x7P"}}), 14)
        self.assertEqual(bom_lint.connector_pins({"attributes": {}, "describe": "1 1x20P 2.54mm 20P"}), 20)


if __name__ == "__main__":
    unittest.main()
