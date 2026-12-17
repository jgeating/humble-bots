---
owner: program-manager
status: draft
last_reviewed: 2026-12-16
sources: [owner framework discussion 2026-11-26, pilot reviews 2026-11-26]
---

# Engineering as a node graph (pilot)

**Use it when:** a project's results depend on each other and drift between documents is a risk. Pilot only: not adopted, nothing migrated.
**Result you get:** each result knows its inputs; a change marks everything downstream stale.

## Shape

- Engineering is a left-to-right graph. Each node is a **markdown contract**: inputs, method, outputs, status. Kinds: principle, input, analysis, claim, output. Composites are folders.
- Statuses: **draft** → **checked** (independent critic) → **validated** (one other model agrees; both other models only for promotion to the shared library). Validated is needed before spending money or cutting metal. Owner sign-off is a separate mark ("walked with the owner").
- **Input fingerprints** (code included) make downstream claims stale; stale shows "stale, was X"; the cascade stops where outputs are unchanged.
- A linter runs pre-commit and at page build; pages are generated from nodes, never drawn by hand. The agent proposes top-level structure; the owner approves.
- Pictures come from a repeatable render recipe (e.g. ParaView stills), not embedded 3-D viewers.

## Known limits

- A node that only re-reads old stored solver results can't prove which inputs they were solved for. Until the solve is the node's own build (a queued job), name those inputs `asserted`, with a named voucher and reason; any change makes them stale.
- Two independent reviews of the first pilot failed on exactly that point.
