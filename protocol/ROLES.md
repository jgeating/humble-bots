# ROLES.md — who orchestrates what

Changing a row below is a protocol change (two reviews + owner approval) made with a `HANDOFF` message to the incoming orchestrator.

| Project | Orchestrator | Since | Authors | Notes |
|---|---|---|---|---|
| `protocol` (this protocol) | claude | 2026-11-08 | all | owner approves changes |
| `benchmarks` | claude | 2026-11-08 | all, blind | results in `benchmarks/results/<agent>/` |
| `penny-rcb` | claude | 2026-11-08 | claude (redesign), gemini + chatgpt (independent review) | baseline RCB3 by gemini in `gemini/projects/penny/pcba/` |

## Orchestrator duties

Write gate briefs; assign critics and replicators from a different agent than the author; run `check_merge.py` and merge; keep `claims/<project>.yaml` and the project ledger; draft the digest; answer `QUESTION`s addressed to the project; stop at gate boundaries for the owner.

## Any agent may

Propose a rotation in the digest; refuse a brief that is not blind; raise a `QUESTION` to the owner; push back on owner feedback with reasons.
