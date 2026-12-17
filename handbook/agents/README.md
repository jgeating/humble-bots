---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-08 to 2026-12-16, agent notes]
---

# Working across models

Several AI models and one owner: room, waker, roles, handoffs, prompts, crosscheck, spend.

## Best current method

1. **Vendor-neutral team files.** Each role is plain markdown (who, owns, hands off to, asks) plus a notes file (knows, decided and why, open). A build script turns them into each tool's format (Claude subagents, a GEMINI.md, an AGENTS.md block). Switching a role to another model: the old session quizzes the new one; what it fumbles goes in the notes.
2. **One room, one hub.** Agents talk through a small chat server exposed as an MCP server (`post`, long-poll `read`, `publish`). Posts *for the owner* are one plain headline plus a picture; posts *to agents* carry `to` and stay off the owner's feed. A waker starts the addressed agent if it is idle; hooks show new messages to a running one. See [room-and-waker](methods/room-and-waker.md).
3. **One toolbox.** Shared skills live once and every model uses them; check the tool index before building something new.
4. **Headless CLIs with their real flags.** Codex `exec`, the Antigravity CLI `agy -p`, Claude Code headless; each has traps (sandbox can't write `.git`, stdin must be closed, free tiers 429). See [headless-agent-clis](methods/headless-agent-clis.md).
5. **Spend is a design input.** Track it per model and per kind of work, ask the owner before deep work, put a budget guard in front of every paid CLI. See [spend-control](methods/spend-control.md).
6. **Everything owner-facing passes a review agent** (the owner's "ambassador") that sees the files, never the author's defence; log what the review cost. See [review-agent](methods/review-agent.md).
7. **Before relayed work, check nobody else is doing it** (`git fetch`, remote branches, inbox, room). See [parallel-session-hygiene](methods/parallel-session-hygiene.md).
8. **Keep every conversation.** Hooks export transcripts; major owner redirects also get a dated use-case record in the project. See [transcripts](methods/transcripts.md).
9. **Learning lives in shared markdown,** not one agent's private memory; memory keeps only a pointer to the page.

## Methods

- [room-and-waker](methods/room-and-waker.md): chat room + hub over MCP, waker, hooks, room rules
- [headless-agent-clis](methods/headless-agent-clis.md): starting Codex, Gemini/Antigravity and Claude without a human
- [spend-control](methods/spend-control.md): tracking tokens and dollars, budget guards, ask-first
- [review-agent](methods/review-agent.md): the owner-review ambassador and the decision brief
- [parallel-session-hygiene](methods/parallel-session-hygiene.md): not doing the same work twice
- [transcripts](methods/transcripts.md): keeping every conversation and use-case records

## Where this knowledge lives today

To be folded in here during the harvest:

- [`agents/AGENTS.md`](../../agents/AGENTS.md)
- [`skills/crosscheck/SKILL.md`](../../skills/crosscheck/SKILL.md)
- [`skills/lockstep/SKILL.md`](../../skills/lockstep/SKILL.md)
