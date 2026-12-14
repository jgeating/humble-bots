"""claims.py (R4, R5, R6), inbox.py and leaks.py (R7, R9), including ChatGPT's probe cases from chatgpt/protocol_review/probes.py."""
from __future__ import annotations

import contextlib
import hashlib
import io
import tempfile
import unittest
from pathlib import Path

import yaml
from _repo import Repo, message

import claims
import gitview
import inbox
import leaks


def claim(**kw) -> dict:
    c = {"id": "S-1", "tier": "T5", "status": "active", "source_class": "model", "author": {"agent": "chatgpt"}, "evidence": ["synthetic.md"]}
    c.update(kw)
    return c


class Claims(unittest.TestCase):
    def setUp(self) -> None:
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        (self.root / "ev").mkdir()
        (self.root / "ev/raw.csv").write_text("t,T\n0,20\n")
        (self.root / "ev/check.md").write_text("synthetic check\n")
        self.files = gitview.WorkDir(self.root)

    def tearDown(self) -> None:
        self.tmp.cleanup()

    def errs(self, *cs: dict) -> list[str]:
        return claims.validate("syn", files=self.files, text=yaml.safe_dump({"project": "syn", "claims": list(cs)}))

    def good_ver(self, **kw) -> dict:
        v = {"agent": "gemini", "blind": True, "residual": "0.4 %", "tolerance": "2 %", "evidence": "ev/check.md", "method_class": "analytic"}
        v.update(kw)
        return v

    def test_mixed_percent_and_fraction_compare_as_fractions(self):
        # chatgpt REVIEW of protocol-v1.2-tools: 0.02 against "1 %" must fail, "0.5 %" against 0.01 must pass
        self.assertNotEqual(self.errs(claim(tier="T3", method_class="analytic", verifications=[self.good_ver(residual=0.02, tolerance="1 %")])), [])
        self.assertEqual(self.errs(claim(tier="T3", method_class="analytic", verifications=[self.good_ver(residual="0.5 %", tolerance=0.01)])), [])

    def test_probe_anonymous_t3_verifier(self):
        self.assertTrue(self.errs(claim(tier="T3", verifications=[{"blind": True}], evidence=["missing-file"])))

    def test_probe_unhashed_missing_t0(self):
        e = self.errs(claim(tier="T0", source_class="measured", evidence=["missing-unhashed-file"]))
        self.assertTrue(any("sha256" in x for x in e) and any("does not exist" in x for x in e))

    def test_t0_hashed_existing_passes_and_mismatch_fails(self):
        sha = hashlib.sha256((self.root / "ev/raw.csv").read_bytes()).hexdigest()
        self.assertEqual(self.errs(claim(tier="T0", source_class="measured", evidence=[{"path": "ev/raw.csv", "sha256": sha}])), [])
        self.assertTrue(self.errs(claim(tier="T0", source_class="measured", evidence=[{"path": "ev/raw.csv", "sha256": "0" * 64}])))

    def test_t3_valid_and_failure_modes(self):
        self.assertEqual(self.errs(claim(tier="T3", method_class="analytic", verifications=[self.good_ver()])), [])
        for bad in ({"agent": "chatgpt"}, {"agent": "nobody"}, {"blind": False}, {"residual": None}, {"evidence": "ev/none.md"}, {"residual": "3 %"}):
            with self.subTest(bad=bad):
                self.assertTrue(self.errs(claim(tier="T3", verifications=[self.good_ver(**bad)])))

    def test_t2_needs_different_method_and_fea_needs_gci(self):
        self.assertTrue(self.errs(claim(tier="T2", method_class="analytic", verifications=[self.good_ver()])))
        self.assertTrue(self.errs(claim(tier="T2", method_class="analytic", verifications=[self.good_ver(method_class="fea")])))
        self.assertEqual(self.errs(claim(tier="T2", method_class="analytic", gci="1.2 %", verifications=[self.good_ver(method_class="fea")])), [])

    def test_r5_no_source_class_bypass_for_inputs(self):
        for sc in ("user", "standard"):
            e = self.errs(claim(id="IN", tier="T4", source_class=sc), claim(id="OUT", depends_on=["IN"]))
            self.assertTrue(any("only T0-T3" in x for x in e), (sc, e))

    def test_tier_source_combinations(self):
        self.assertTrue(self.errs(claim(tier="T3", source_class="datasheet")))
        self.assertTrue(self.errs(claim(tier="T0", source_class="model")))
        self.assertTrue(self.errs(claim(tier="T1", source_class="datasheet", evidence=["https://a.example/ds"])))
        self.assertEqual(self.errs(claim(tier="T1", source_class="datasheet", evidence=["https://a.example/ds", "https://b.example/ds"])), [])
        self.assertEqual(self.errs(claim(tier="T1", source_class="datasheet", evidence=["https://a.example/ds"], corroboration="ev/check.md")), [])
        self.assertTrue(self.errs(claim(tier="T1", source_class="model")))

    def test_dependency_cycle(self):
        e = self.errs(claim(id="A", tier="T1", source_class="user", depends_on=["B"]), claim(id="B", tier="T1", source_class="user", depends_on=["A"]))
        self.assertTrue(any("cycle" in x for x in e))

    def test_r6_import_md_keeps_url_entries_at_t4(self):
        md = self.root / "CLAIMS.md"
        md.write_text("## C\n| ID | Q | V | Status | Evidence | Date |\n|---|---|---|---|---|---|\n| S-1 | q | 1 | VERIFIED | https://a.example/ds | 2026-11-08 |\n")
        old = claims.CLAIMS
        claims.CLAIMS = self.root
        try:
            out = claims.import_md(md, "syn", "claude", "m")
        finally:
            claims.CLAIMS = old
        self.assertEqual(yaml.safe_load(out.read_text())["claims"][0]["tier"], "T4")


class Leaks(unittest.TestCase):
    def test_numbers(self):
        got = leaks.brief_numbers("answer 12345. 158 mNm, 158mNm, 1400 MPa, 1e-3, 2.5E4, 0.083, 20 A, REQ-0004, 2026-11-08T21:00, 3 h, v1.2, 1,234 W")
        self.assertEqual(got, {12345.0, 158.0, 1400.0, 0.001, 25000.0, 0.083, 20.0, 1234.0})

    def test_probe_integer_leak_detected(self):
        with tempfile.TemporaryDirectory() as d:
            p = Path(d)
            (p / "projects/synthetic/analyses").mkdir(parents=True)
            (p / "projects/synthetic/analyses/result.json").write_text('{"result": 12345}')
            (p / "brief.md").write_text("The answer is 12345.")
            old = inbox.ROOT
            inbox.ROOT = p
            try:
                with contextlib.redirect_stdout(io.StringIO()) as out:
                    code = inbox.check_replicate(p / "brief.md", "synthetic")
            finally:
                inbox.ROOT = old
        self.assertEqual(code, 1)
        self.assertIn("Warning aid only", out.getvalue())

    def test_params_number_reported_not_hidden(self):
        found, amb = leaks.scan("load 4500 N", {4500.0}, {4500.0})
        self.assertEqual((found, amb), ([], [4500.0]))


class Inbox(unittest.TestCase):
    def test_effective_status_per_recipient(self):
        req = {"id": "REQ-0100", "from": "claude", "to": ["gemini", "chatgpt"], "status": "open"}
        ans = [{"id": "ANS-0101", "type": "ANSWER", "from": "gemini", "to": ["claude"], "re": "REQ-0100, REQ-0099"}]
        self.assertEqual(inbox.effective_status(req, "gemini", ans), "answered")
        self.assertEqual(inbox.effective_status(req, "chatgpt", ans), "open")
        stray = [{"id": "ANS-0102", "from": "gemini", "to": ["chatgpt"], "re": "REQ-0100"}]  # same id, other thread
        self.assertEqual(inbox.effective_status(req, "gemini", stray), "open")

    def test_tokens_exact(self):
        self.assertEqual(inbox.tokens("claude/protocol-v1 (REV-0001)"), ["claude/protocol-v1", "REV-0001"])
        self.assertNotIn("claude/protocol", inbox.tokens("claude/protocol-v1"))

    def test_verdict_requires_commit_and_valid_value(self):
        ok = message("ANS-0001", "ANSWER", "gemini", "claude", "REV-0001", verdict="APPROVE", commit="abcdef1")
        self.assertEqual(inbox.validate_one("inbox/claude/a.md", ok), [])
        self.assertTrue(inbox.validate_one("inbox/claude/a.md", message("ANS-0001", "ANSWER", "gemini", "claude", "REV-0001", verdict="APPROVE")))
        self.assertTrue(inbox.validate_one("inbox/claude/a.md", message("ANS-0001", "ANSWER", "gemini", "claude", "x", verdict="LGTM", commit="abcdef1")))

    def test_cross_sender_duplicates_warn_same_folder_errors(self):
        a = ("inbox/claude/a.md", {"id": "ANS-0021", "from": "gemini"})
        b = ("inbox/human/b.md", {"id": "ANS-0021", "from": "claude"})
        c = ("inbox/claude/c.md", {"id": "ANS-0021", "from": "claude"})
        self.assertEqual(inbox.duplicate_ids([a, b]), ([], ["id ANS-0021 used by several senders ['claude', 'gemini']"]))
        self.assertEqual(len(inbox.duplicate_ids([a, c])[0]), 1)

    def test_next_id_sees_other_branches(self):
        r = Repo()
        try:
            r.branch("gemini/tick")
            r.write("inbox/claude/20261109_0100_ANSWER-ANS-0042_x.md", message("ANS-0042", "ANSWER", "gemini", "claude", "REQ-0001"))
            r.commit("gemini message")
            r.push("gemini/tick")
            r.switch("main")
            r.git("branch", "-D", "gemini/tick")
            old = inbox.ROOT
            inbox.ROOT = r.root
            try:
                self.assertEqual(inbox.next_id("REQ"), "REQ-0043")
            finally:
                inbox.ROOT = old
        finally:
            r.close()


if __name__ == "__main__":
    unittest.main()
