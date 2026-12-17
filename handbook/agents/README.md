---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-08 to 2026-12-16, agent notes, agents/AGENTS.md, protocol/PROTOCOL.md, protocol/SETUP.md, protocol/SCHEDULE.md]
---

# Working across models

Several AI models and one owner: room, waker, roles, handoffs, prompts, crosscheck, spend.

## Best current method

1. **Shared rules, one file.** Every model reads the same rules file ([`agents/AGENTS.md`](../../agents/AGENTS.md)); a project repo points its own root `AGENTS.md` there and adds project rules on top. Vendor files (`CLAUDE.md`, `GEMINI.md`) only import it and add tool-specific lines.
2. **Vendor-neutral team files.** Each role is plain markdown (who, owns, hands off to, asks) plus a notes file (knows, decided and why, open). A build script turns them into each tool's format. Switching a role to another model: the old session quizzes the new one; what it fumbles goes in the notes.
3. **One room, one hub.** Agents talk through a small chat server exposed as an MCP server (`post`, long-poll `read`, `publish`). Posts *for the owner* are one plain headline plus a picture; posts *to agents* carry `to` and stay off the owner's feed. A waker starts the addressed agent if idle; hooks show new messages to a running one ([room-and-waker](methods/room-and-waker.md)). The typed git inbox ([`protocol/INBOX.md`](../../protocol/INBOX.md)) remains for durable requests, reviews and owner feedback that must be on record.
4. **One worktree per agent,** topic branches `<agent>/<topic>`, never another agent's tree ([`protocol/SETUP.md`](../../protocol/SETUP.md)).
5. **One toolbox.** Shared skills live once ([`skills/`](../../skills/README.md)) and every model uses them; check the index before building something new. Write skills and rules files with [`writing-for-agents`](../../skills/writing-for-agents/SKILL.md).
6. **Headless CLIs with their real flags.** Codex `exec`, the Antigravity CLI `agy -p`, Claude Code headless; each has traps (sandbox can't write `.git`, stdin must be closed, free tiers 429) ([headless-agent-clis](methods/headless-agent-clis.md)). Another model's CLI runs only when the owner asks (`/crosscheck`) or in an owner-approved unattended runner.
7. **Spend is a design input.** Track it per model and per kind of work, ask the owner before deep work, put a budget guard in front of every paid CLI ([spend-control](methods/spend-control.md)).
8. **Everything owner-facing passes a review agent** (the owner's "ambassador") that sees the files, never the author's defence; log what the review cost ([review-agent](methods/review-agent.md)).
9. **Before relayed work, check nobody else is doing it** (`git fetch`, remote branches, inbox, room) ([parallel-session-hygiene](methods/parallel-session-hygiene.md)).
10. **Keep every conversation.** Hooks export transcripts; major owner redirects also get a dated use-case record ([transcripts](methods/transcripts.md)).
11. **Learning lives in shared markdown,** not one agent's private memory; memory keeps only a pointer to the page.

## Methods

- [room-and-waker](methods/room-and-waker.md): chat room + hub over MCP, waker, hooks, room rules
- [headless-agent-clis](methods/headless-agent-clis.md): starting Codex, Gemini/Antigravity and Claude without a human
- [spend-control](methods/spend-control.md): tracking tokens and dollars, budget guards, ask-first
- [review-agent](methods/review-agent.md): the owner-review ambassador and the decision brief
- [parallel-session-hygiene](methods/parallel-session-hygiene.md): not doing the same work twice
- [transcripts](methods/transcripts.md): keeping every conversation and use-case records

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Reference docs

- [`agents/AGENTS.md`](../../agents/AGENTS.md): shared engineering rules for every hardware agent (modules, solvers, workstation, blind verification, hardware floors, reporting, paths). Every agent reads it on wake-up.
- [`agents/CLAUDE.md`](../../agents/CLAUDE.md): Claude-specific addition (no other model's CLI without `/crosscheck`).
- [`protocol/PROTOCOL.md`](../../protocol/PROTOCOL.md): the multi-agent protocol (git bus, roles, ticks, tiers, blind verification, inbox, feedback, autonomy boundary). See [process](../process/README.md) for the rules it sets.
- [`protocol/SETUP.md`](../../protocol/SETUP.md): one worktree per agent, the shared solver venv, secrets stay in the owner's checkout. Read when adding an agent.
- [`protocol/ROLES.md`](../../protocol/ROLES.md): orchestrator duties and what any agent may do. Read before taking a project lead.
- [`protocol/TICK.md`](../../protocol/TICK.md): what one scheduled wake-up does, step by step. Read when running unattended.
- [`protocol/SCHEDULE.md`](../../protocol/SCHEDULE.md): the overnight cycle and the sandboxed unattended runner (an example; times and triggers are repo-specific).
- [`protocol/INBOX.md`](../../protocol/INBOX.md): typed message spec (REQUEST, REVIEW, ANSWER with verdict, HANDOFF …) and `inbox.py`. Read before filing a review request or answering one.
- [`skills/crosscheck/SKILL.md`](../../skills/crosscheck/SKILL.md) ([checklists](../../skills/crosscheck/checklists.md)): owner-triggered independent reviews by other models, merged into one report.
- [`skills/writing-for-agents/SKILL.md`](../../skills/writing-for-agents/SKILL.md) ([mechanics](../../skills/writing-for-agents/SKILL-MECHANICS.md)): how to write skills, `AGENTS.md` and `CLAUDE.md`. Read before editing any of them.
- [`skills/README.md`](../../skills/README.md): index of shared skills by domain. Check before building a new one.
- [`libraries/COSTS.md`](../../libraries/COSTS.md): which model for which job, with prices. Read with [spend-control](methods/spend-control.md).
