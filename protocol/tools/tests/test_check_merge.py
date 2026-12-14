"""check_merge / reviews / scope against a real temporary git repo (findings R1, R2, R3, R9, ANS-0024, daily 2026-11-09)."""
from __future__ import annotations

import contextlib
import io
import unittest

from _repo import Repo, message

import check_merge
import reviews
import scope


class MergeCase(unittest.TestCase):
    def setUp(self) -> None:
        self.r = Repo()
        check_merge.ROOT = self.r.root

    def tearDown(self) -> None:
        self.r.close()

    def run_check(self, branch: str, *extra: str) -> tuple[int, str]:
        out = io.StringIO()
        with contextlib.redirect_stdout(out):
            code = check_merge.main(["check_merge.py", branch, *extra])
        return code, out.getvalue()

    def author_branch(self, name: str = "chatgpt/example", path: str = "benchmarks/reference/example.yaml") -> str:
        self.r.branch(name)
        self.r.write(path, "value: synthetic\n")
        head = self.r.commit("change")
        self.r.push(name)
        self.r.switch("main")
        return head

    def review(self, reviewer: str, branch_ref: str, verdict: str, commit: str, mid: str = "ANS-0100", created: str = "2026-11-09T02:00",
               rbranch: str | None = None, body: str = "") -> None:
        rbranch = rbranch or f"{reviewer}/review-{mid.lower()}"
        self.r.branch(rbranch)
        self.r.write(f"inbox/chatgpt/{created[:10].replace('-', '')}_{mid}.md",
                     message(mid, "ANSWER", reviewer, "chatgpt", branch_ref, created=created, body=body, verdict=verdict, commit=commit))
        self.r.commit("review")
        self.r.push(rbranch)
        self.r.switch("main")


class Scope(MergeCase):
    def test_r3_benchmarks_reference_needs_review(self):
        self.author_branch()
        code, out = self.run_check("origin/chatgpt/example")
        self.assertEqual(code, 1)
        self.assertIn("shared change needs a fresh APPROVE", out)

    def test_default_deny_unlisted_paths_and_own_rules_file(self):
        for p in ("cad/x.step", "docs/x.md", "AGENTS.md", "chatgpt/AGENTS.md", "benchmarks/reference/a.yaml"):
            self.assertTrue(scope.needs_review(p, "chatgpt", "claude"), p)
        for p in ("chatgpt/scratch.py", "inbox/claude/x.md", "updates/ticks/chatgpt/t.md", "benchmarks/results/chatgpt/b.json"):
            self.assertFalse(scope.needs_review(p, "chatgpt", "claude"), p)

    def test_orchestrator_daily_report_exempt_only_for_orchestrator(self):
        self.r.branch("claude/review-night")
        self.r.write("updates/daily/20261109.md", "report\n")
        self.r.write("updates/scoreboard.json", "{}\n")
        self.r.write("updates/ticks/claude/20261109_0400.md", "tick\n")
        self.r.commit("report")
        self.r.push("claude/review-night")
        self.r.switch("main")
        self.assertEqual(self.run_check("origin/claude/review-night")[0], 0)
        self.assertEqual(scope.classify("updates/daily/20261109.md", "gemini", "claude")[0], scope.REVIEW)

    def test_other_agents_folders_forbidden(self):
        self.author_branch(path="projects/p/analyses/gemini/x.json")
        code, out = self.run_check("origin/chatgpt/example")
        self.assertEqual(code, 1)
        self.assertIn("inside gemini's", out)


class Reviews(MergeCase):
    def test_r1_probe_negated_prose_and_wrong_branch_do_not_count(self):
        head = self.author_branch()
        self.r.write("inbox/chatgpt/review.md", "type: ANSWER\nfrom: gemini\nre: chatgpt/example-other\nDo not APPROVE. Verdict: REQUEST-CHANGES\n")
        self.r.commit("prose review on main")
        self.r.push("main")
        self.review("gemini", "chatgpt/example-other", "APPROVE", head)  # branch-prefix lookalike, structured
        self.assertEqual(reviews.reviews_for("chatgpt/example", root=self.r.root), [])
        self.assertEqual(self.run_check("origin/chatgpt/example")[0], 1)

    def test_structured_fresh_approval_passes(self):
        head = self.author_branch()
        self.review("gemini", "chatgpt/example", "APPROVE", head)
        code, out = self.run_check("origin/chatgpt/example")
        self.assertEqual(code, 0, out)

    def test_short_sha_and_rev_id_resolution(self):
        self.r.branch("chatgpt/example")
        self.r.write("benchmarks/reference/example.yaml", "v: 1\n")
        self.r.write("inbox/gemini/rev.md", message("REV-0200", "REVIEW", "chatgpt", "gemini", "chatgpt/example"))
        head = self.r.commit("change + review request")
        self.r.push("chatgpt/example")
        self.r.switch("main")
        self.review("gemini", "REV-0200", "APPROVE", head[:9])
        code, out = self.run_check("origin/chatgpt/example")
        self.assertEqual(code, 0, out)

    def test_ambiguous_rev_id_does_not_resolve(self):
        head = self.author_branch()
        self.r.write("inbox/gemini/a.md", message("REV-0300", "REVIEW", "claude", "gemini", "chatgpt/example"))
        self.r.write("inbox/claude/b.md", message("REV-0300", "REVIEW", "gemini", "claude", "gemini/other"))
        self.r.commit("two REVs share an id")
        self.r.push("main")
        self.review("gemini", "REV-0300", "APPROVE", head)
        self.assertEqual(self.run_check("origin/chatgpt/example")[0], 1)

    def test_self_review_and_unknown_reviewer_ignored(self):
        head = self.author_branch()
        self.review("chatgpt", "chatgpt/example", "APPROVE", head)
        self.assertEqual(reviews.reviews_for("chatgpt/example", root=self.r.root), [])

    def test_forged_review_on_author_branch_is_refused(self):
        self.r.branch("chatgpt/example")
        self.r.write("benchmarks/reference/example.yaml", "v: 1\n")
        base_head = self.r.commit("change")
        self.r.write("inbox/chatgpt/forged.md", message("ANS-0400", "ANSWER", "gemini", "chatgpt", "chatgpt/example", verdict="APPROVE", commit=base_head))
        self.r.commit("forged")
        self.r.push("chatgpt/example")
        self.r.switch("main")
        code, out = self.run_check("origin/chatgpt/example")
        self.assertEqual(code, 1)
        self.assertIn("nobody writes another's message", out)
        self.assertIn("shared change needs", out)

    def test_stale_after_review_relevant_change_but_not_after_inbox_only(self):
        head1 = self.author_branch()
        self.review("gemini", "chatgpt/example", "APPROVE", head1)
        self.r.switch("chatgpt/example")
        self.r.write("inbox/gemini/ack.md", message("ANS-0500", "ANSWER", "chatgpt", "gemini", "ANS-0100"))
        self.r.commit("inbox only")
        self.r.push("chatgpt/example")
        self.r.switch("main")
        self.assertEqual(self.run_check("origin/chatgpt/example")[0], 0)
        self.r.switch("chatgpt/example")
        self.r.write("benchmarks/reference/example.yaml", "v: 2\n")
        self.r.commit("shared change after review")
        self.r.push("chatgpt/example")
        self.r.switch("main")
        code, out = self.run_check("origin/chatgpt/example")
        self.assertEqual(code, 1)
        self.assertIn("stale", out)

    def test_latest_verdict_supersedes(self):
        head = self.author_branch()
        self.review("gemini", "chatgpt/example", "APPROVE", head, mid="ANS-0601", created="2026-11-09T01:00")
        self.review("gemini", "chatgpt/example", "REQUEST-CHANGES", head, mid="ANS-0602", created="2026-11-09T02:00")
        code, out = self.run_check("origin/chatgpt/example")
        self.assertEqual(code, 1)
        self.assertIn("latest verdict blocks", out)
        self.review("gemini", "chatgpt/example", "APPROVE", head, mid="ANS-0603", created="2026-11-09T03:00")
        self.assertEqual(self.run_check("origin/chatgpt/example")[0], 0)

    def test_protocol_needs_two_fresh_approvals_and_owner(self):
        head = self.author_branch(name="claude/proto", path="protocol/X.md")
        self.review("gemini", "claude/proto", "APPROVE", head, mid="ANS-0701")
        code, out = self.run_check("origin/claude/proto", "--owner-approved")
        self.assertEqual(code, 1)
        self.review("chatgpt", "claude/proto", "APPROVE", head, mid="ANS-0702")
        self.assertEqual(self.run_check("origin/claude/proto")[0], 1)
        self.assertEqual(self.run_check("origin/claude/proto", "--owner-approved")[0], 0)


class Immutable(MergeCase):
    def test_r2_working_tree_cannot_supply_evidence(self):
        self.r.branch("chatgpt/example")
        self.r.write("claims/syn.yaml", "project: syn\nclaims:\n- {id: A, tier: T3, status: active, source_class: model, author: {agent: chatgpt}, evidence: [x]}\n")
        self.r.commit("bad claim")
        self.r.push("chatgpt/example")
        self.r.switch("main")
        self.r.write("claims/syn.yaml", "project: syn\nclaims: []\n")  # uncommitted, valid
        self.r.write("inbox/chatgpt/fake.md", message("ANS-0800", "ANSWER", "gemini", "chatgpt", "chatgpt/example", verdict="APPROVE", commit="0" * 40))
        code, out = self.run_check("origin/chatgpt/example")
        self.assertEqual(code, 1)
        self.assertIn("claims.py validate at head failed", out)
        self.assertIn("shared change needs", out)

    def test_new_inbox_message_validated_from_tree_and_id_collision(self):
        self.r.write("inbox/claude/old.md", message("ANS-0900", "ANSWER", "gemini", "claude", "REQ-0001"))
        self.r.commit("gemini used ANS-0900")
        self.r.push("main")
        self.r.branch("chatgpt/msg")
        self.r.write("inbox/claude/new.md", message("ANS-0900", "ANSWER", "chatgpt", "claude", "REQ-0001"))
        self.r.commit("collides")
        self.r.push("chatgpt/msg")
        self.r.switch("main")
        code, out = self.run_check("origin/chatgpt/msg")
        self.assertEqual(code, 1)
        self.assertIn("already used by ['gemini']", out)

    def test_unresolvable_branch_refuses(self):
        self.assertEqual(self.run_check("origin/chatgpt/nope")[0], 1)


if __name__ == "__main__":
    unittest.main()


class FileSize(MergeCase):
    def test_large_generated_file_refused_source_document_allowed(self):
        old = check_merge.MAX_BYTES
        check_merge.MAX_BYTES = 1000
        try:
            self.r.branch("chatgpt/big")
            self.r.write("chatgpt/explorer/rows.json", "x" * 2000)
            self.r.write("chatgpt/vendor/part.step", "x" * 2000)
            self.r.write("chatgpt/small.json", "x" * 10)
            self.r.commit("big files")
            self.r.push("chatgpt/big")
            self.r.switch("main")
            code, out = self.run_check("origin/chatgpt/big")
            self.assertEqual(code, 1)
            self.assertIn("chatgpt/explorer/rows.json", out)
            self.assertNotIn("part.step:", out)
            self.assertNotIn("small.json:", out)
        finally:
            check_merge.MAX_BYTES = old
