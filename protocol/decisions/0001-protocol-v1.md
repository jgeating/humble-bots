# 0001 — Protocol v1: structure and rules for three-model co-engineering

**Date:** 2026-11-08 · **Status:** accepted · **Decided by:** owner, in a four-round design interview with Claude

## Context
The first project's work had grown a per-agent workspace split, a free-form `handoffs/` mailbox, a hand-edited claims register, an author/critic gate loop and a quarantine rule after Claude's audit scripts imported Gemini code. The owner wants long-running multiphysics validation loops, three models that review and improve each other without converging on shared mistakes, a one-page recurring human digest, executable first-principles knowledge, and a home sim PC, with Claude as the first orchestrator and the owner's qualitative judgment as the primary steering signal.

## Decisions (each a question the owner answered)
1. Git on GitHub is the only bus; branches `<agent>/<topic>`, PRs into `main`, orchestrator merges after `check_merge.py`. One worktree per agent is the sandbox.
2. All three agents run as CLI coding agents with a clone (Claude Code, Antigravity, Codex driven locally or by Dot). Chat-only output is input, never evidence.
3. Root layout: `protocol/`, `claims/`, `inbox/`, `benchmarks/`, `knowledge/` (absorbs `physics/`), `sim/`, `updates/`, `projects/` (project-centric; `projects/<name>/` is the shared home, agent workspaces are scratch and rules). `handoffs/` frozen as history.
4. Evidence tiers T0–T5 (`TIERS.md`); decisions rest on T3+; T4/T5 never feed other claims; agreement is not evidence; some claims will rest on model agreement and are labelled so.
5. Scoring is secondary and only where a benchmark or refutation makes a number meaningful; the owner's comments are the primary signal, captured verbatim as `HUMAN-FEEDBACK`; agents may push back.
6. Daily ticks with a one-line log when idle; weekly digest drafted by Claude, edited by the other two within 48 h, timestamped `YYYYMMDD_HHMM` so cadence can rise.
7. Feedback must produce a diff (rules file, test, or check) or a reasoned rejection.
8. Knowledge is executable: model + test, registry cited by every brief.
9. Sim PC: Linux at home, not yet bought; git-as-queue under `sim/jobs/`, artifacts by hash, no LFS. Until then sims run on the Mac as today.
10. Retrofit the first project immediately: the first project moves into `projects/<name>/` with history; claims imported with provenance; Gemini's earlier work stays in `gemini/` as a labelled comparison target.
11. Owner time: ~15 min every few days; `inbox/human/` rolling queue; work pauses on a thread awaiting the owner, other threads continue; owner approves digest items, decision records and escalations, not every merge.
12. Pre-registration is **not** scored; `expected:` ranges are a sim sanity check only. The dyno is the project's final gate, not a separate project.
13. Orchestration is a role in `ROLES.md`; rotation mechanism exists, timeline undecided; first review at week four.
14. Protocol changes need two peer reviews and owner approval.
15. First cross-model request: independently gather published reference data (TQ RoboDrive, cycloid gearbox efficiency, other high-torque-density actuators) into `benchmarks/reference/`.
16. Cost accounting on the honour system; wall-clock and outcome recorded; not important yet.

## Consequences
Higher process overhead per gate (blind replication of headline numbers, GCI for FEA); measured in every digest. The old register's `VERIFIED` rows drop to T4 because the critic was a Claude subagent; they rise to T2/T3 as Gemini and ChatGPT replicate them.
