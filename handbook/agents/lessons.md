---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [owner feedback and agent notes 2026-11-08 to 2026-12-16]
---

# Working across models: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-16 **A git-file message board between models was slow and needed per-model call scripts** → replaced by a room server over MCP with a waker and hooks ([room-and-waker](methods/room-and-waker.md)).
- 2026-12-16 **The owner asked that everything sent back look good and be meaningful, and to know what that costs** → ambassador review on every owner-facing item, cost logged ([review-agent](methods/review-agent.md)).
- 2026-12-16 **Several agents ran expensive reruns on every change** → deep work only after asking the owner; cheap checks and status cards stay free ([spend-control](methods/spend-control.md)).
- 2026-12-16 **The owner wants to back out how designs were reached** → transcript-export hooks plus use-case records ([transcripts](methods/transcripts.md)).
- 2026-12-16 **First spend collector double-counted forked sessions** → dedupe messages globally, not per log file ([spend-control](methods/spend-control.md)).
- 2026-12-16 **The free Gemini CLI key died at ~20 requests/day** → Gemini runs through the Antigravity CLI on the subscription ([headless-agent-clis](methods/headless-agent-clis.md)).
- 2026-12-13 **A relayed approval reached two sessions; both did the same three cleanups** → fetch and check remote branches before relayed work ([parallel-session-hygiene](methods/parallel-session-hygiene.md)).
- 2026-12-06 **A long tabular check-in was called "total slop"** → decisions reach the owner only as a reviewed short brief with one picture ([review-agent](methods/review-agent.md)).
- 2026-12-03 **A daily recap for voice mode stopped being read (insider shorthand, twelve unranked decisions)** → plain "what changed" first, top 2-3 ranked decisions with a pick, the rest folded; voice can only see docs whose link is in its own memory.
- 2026-11-15 **A web-app Gemini conversation can run a timed follow-up loop (fetch a branch every 5 min, answer a questions file)** → workable, but watch for its branch yourself; the relay came back after the window closed.
- 2026-11-10 **Process rules (blind review, recusal, waiting for a clean session) stalled design work** → do the work, label it ("non-blind", "unreviewed"), start the clean session yourself.
- 2026-11-10 **Three paid models spread the budget thin** → small targeted runs, overnight runners off by default.
