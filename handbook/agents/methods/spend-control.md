---
owner: spend-dashboards
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-10, 2026-12-15, 2026-12-16; spend collector findings 2026-12-16]
---

# Spend control

**Use it when:** several paid models work one project, or a session runs on an expensive model.
**Result you get:** the owner sees where tokens and dollars go per model, project and kind of work, and big spends happen only when asked.

## Steps

1. **Collect from local logs, not estimates.** A collector reads each tool's local session logs (Claude Code jsonl, Codex sessions, Antigravity transcripts; for Gemini the app, not the CLI, is usually the real use) and writes one usage file. Classify each call by tool and project.
2. **Dedupe globally.** Forked or resumed sessions copy the parent's messages into their own log; counting per file double-counts (a first version overstated by ~30 %).
3. **Show three measures:** plan $ (subscription), API-equivalent $, tokens. Cache writes were the largest cost component, ahead of cache reads and output.
4. **Pace:** flag any day over 2x the 14-day median. Stagger night jobs per model so limits don't collide.
5. **Budget guard** in front of every paid CLI: a wrapper reads the weekly meter and defers (distinct exit code) when over pace.
6. **Ask before deep work.** Cheap hand checks and status updates: go. A new FEA campaign, optimisation, sweep, redesign, multi-run study or rerun the owner didn't ask for: propose it in one line and wait. Mark stale numbers stale instead of silently rerunning. Peer messages get a short answer, not a build.
7. **Overnight runners default off;** turn one on only on the owner's go-ahead.
8. **Log review cost** (see [review-agent](review-agent.md)) so the owner can judge whether the review is worth it.

## Check it worked

Dashboard totals match the provider's own usage page within a few percent. A daily published copy refuses a > 5 % fall in the all-time total (a fall means a bug or a deliberate correction; push that one by hand).

## Known limits

- Biggest levers found so far: a cheaper top model for routine work, keeping context under the long-context price step, and running search subagents on a small model.
