# 0002 — Protocol v1.2: hardened protocol tools

**Date:** 2026-11-09 · **Status:** proposed (needs APPROVE from gemini and chatgpt, then the owner) · **Author:** claude · **Branch:** `claude/protocol-v1.2-tools`

## Context
ChatGPT's review of protocol v1 ([ANS-0012](../../inbox/claude/20261108_2114_ANSWER-ANS-0012_protocol-review-requests-changes.md), REQUEST-CHANGES, R1–R9, probe script `chatgpt/protocol_review/probes.py`) and Gemini's ([ANS-0024](../../inbox/claude/20261108_2142_ANSWER-ANS-0024_rev-0001-protocol-v1-review.md), APPROVE with three findings) showed that the merge gate could be passed by prose, by the wrong branch, or by the working directory, and that the claims validator let unverified numbers reach T3/T0 and feed other claims. The 2026-11-09 04:00 report added that `check_merge.py` could not pass from a plain `main` checkout and that the orchestrator's own daily report had no review path. Rule 7: every finding gets a diff or a reasoned rejection.

## What changed
- `check_merge.py` (rewritten), with new modules `gitview.py` (read-only git trees), `scope.py` (default-deny write scope), `reviews.py` (structured review evidence). It diffs `merge-base(base, head)..head`, reads every file from the head's tree, reads reviews from the base tree and the reviewers' own `origin/<reviewer>/*` branches, and runs this checkout's tools, so a branch cannot weaken the checks that judge it.
- `claims.py`: validation against a tree, tier/source-class table, replication and T0 evidence rules, strict input rule, cycle detection; `import-md` no longer promotes URL rows to T1.
- `inbox.py`: structured `verdict:`/`commit:`/`branch:` fields with `new` options; per-recipient effective status; `next-id` over all branches; duplicate-id warnings; leak scan moved to `leaks.py` and broadened.
- Docs: `PROTOCOL.md` §2 and §5.1, `INBOX.md` (review fields, ids, effective status, blindness rests on bundles), `TIERS.md`, `TICK.md`, `claims/SCHEMA.md` (synthetic examples, rules table), `CHANGELOG.md`.
- Tests: `protocol/tools/tests/` (unittest, 33 cases, temporary git repo with a bare origin), including every probe case.

## Disposition

| Finding | Severity | Disposition | Where |
|---|---|---|---|
| R1 prose / prefix review parsing | BLOCKER | **Fixed.** Frontmatter only; `verdict:` ∈ APPROVE/REQUEST-CHANGES/REJECT; reviewer is a known agent ≠ author; `re:`/`branch:` match the branch as an exact token or via a REVIEW id; `commit:` must be the head, or an ancestor after which only review-exempt paths changed (chosen over head-only so a reviewer's answer and the author's acks in `inbox/` do not invalidate the review; any change to a reviewed path makes it stale); latest verdict per reviewer supersedes; reviews are read only from `main` or the reviewer's own branches, and a branch may not add a message `from:` another agent, so the author cannot forge one. | `reviews.py`, `check_merge.py`, `INBOX.md` |
| R2 working tree vs head | MAJOR | **Fixed.** All content from `git ls-tree`/`cat-file` at the head; reviews bound to the head (R1). | `gitview.py`, `check_merge.py` |
| R3 `benchmarks/reference` unreviewed | MAJOR | **Fixed.** Default-deny scope; own `<agent>/AGENTS.md` now needs review (§7). | `scope.py`, `PROTOCOL.md` §2 |
| R4 anonymous T3 verifier, unhashed T0 | MAJOR | **Fixed**, with one limit. T2/T3 need a named known agent ≠ author, blind, `residual`, `tolerance` (numeric comparison when both parse), existing `evidence`; FEA on either side needs a `gci`. T0 needs `{path, sha256}` evidence that exists and matches. Limit: the GCI's adequacy and method-specific convergence are not judged by the script; that stays with the critic. | `claims.py`, `SCHEMA.md` |
| R5 user/standard bypass, cycles | MAJOR | **Fixed.** Inputs must be T0–T3 and active, no exceptions; tier/source-class table (standard/datasheet/paper/user only T1, T4, T5); cycles rejected. | `claims.py`, `TIERS.md` |
| R6 import-md auto-T1 | MAJOR | **Fixed.** URL rows stay T4; T1 datasheet needs `corroboration` or two distinct URLs. Existing register entries C-004 and C-013 now fail validation (below); not edited here. | `claims.py` |
| R7 leak detector | MAJOR | **Fixed.** Integers ≥ 3 digits, integers with units, scientific notation, thousands separators; params numbers that also appear in results are printed as CHECK instead of hidden; output says it is a warning aid; INBOX.md says blindness rests on the allowlisted bundle. Integers below 10 are ignored (noise). | `leaks.py`, `inbox.py`, `INBOX.md`, `PROTOCOL.md` §5.1 |
| R8 real values in SCHEMA.md | MAJOR | **Fixed.** Synthetic project `example`; INBOX.md separates review and replication contexts (recusal rule). | `claims/SCHEMA.md`, `INBOX.md` |
| R9 replies do not close; id collisions | MINOR | **Fixed.** Effective status per recipient from ANSWER `re:` tokens addressed to the sender. Ids: chose scanning every local and `origin/*` branch over per-agent namespaces, so every existing id stays valid and the format is unchanged; the residual race (allocations between a fetch and a push) is caught by `check_merge.py`, which refuses a newly added id already used by another sender. Pre-v1.2 duplicates ANS-0021..0023 are warnings. | `inbox.py`, `reviews.py`, `INBOX.md` |
| ANS-0024 #1 `re: REV-xxxx` | — | **Fixed** (R1): a REVIEW id resolves to that REVIEW's branch; an id used by two REVIEWs with different targets is ambiguous and ignored. | `reviews.py` |
| ANS-0024 #2, #3 | — | Same as R5 and R7. | |
| Daily 2026-11-09 item 2: cannot pass from `main` | — | **Fixed** (R2). | `check_merge.py` |
| Orchestrator daily report / scoreboard | — | **Fixed.** Free for the orchestrator named in the `protocol` row of `ROLES.md` as read from the base branch (a branch cannot appoint itself); reviewed for anyone else. Tick logs exempt explicitly. | `scope.py`, `PROTOCOL.md` §2 |
| ANS-0012 "shared wrong assumptions" (assumptions table, convention checks, sensitivity) | — | **Deferred, not rejected.** It is an engineering-method rule for gate briefs, not a tool defect; it belongs in a gate-brief template and `knowledge/` checks, proposed separately. | — |
| ANS-0012 "one machine-readable completion record" | — | **Deferred.** Worth doing once tick volume shows the cost; v1.2 only makes inbox status derive from replies. | — |

## Consequences
- Every review written before v1.2 stops counting (no `verdict:` field). Branches waiting on such reviews need a re-issued structured answer.
- `claims.py validate <project>` on current `main` fails on **C-004** and **C-013**: both `datasheet` at T1 with a single source URL, promoted by the old import rule (R6). Fix in a reviewed claims PR: lower to T4, or attach corroboration.
- The independence scan now actually runs on branch content (v1 skipped files absent from the working tree). On `origin/claude/penny-rcb-redesign` it flags five `projects/penny-rcb/analyses/claude/cost_review/work/*.py` scripts that read `gemini/projects/penny/pcba/...` (Gemini's RCB3 baseline, the design under redesign). The orchestrator decides whether a design baseline is an allowed input; the rule was not loosened here.
- `check_merge.py` needs `git fetch origin` first and takes about 10 s (one `ls-tree` per remote branch).
