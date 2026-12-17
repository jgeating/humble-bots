---
owner: owner-review
status: draft
last_reviewed: 2026-12-17
sources:
  - owner feedback 2026-11-08 to 2026-11-27 (less is more, label the pictures, visuals over text), 2026-12-16 ("by agent for agent, and not useful for me"; "be stingy about plots"), 2026-12-17 (animations, report links)
  - handbook/reporting/methods/hub-and-room.md, owner-review.md, visual-report.md
---

# Posting in the room

**Use it when:** you are about to post in the shared room the owner reads, or publish a hub card.
**Result you get:** a feed the owner scrolls like a picture board: each post tells him in five seconds what changed, shows it, and lets him click through to the full report.

## Hard rules

1. **Post for the owner (no `to`) only for a result, a decision he must make (`needs-you`), or a problem that stops work.** Everything else goes to an agent or nowhere.
2. **Every owner post has a picture,** unless `no_image_reason` says why one can't help.
3. **Every owner post that has more behind it carries a `link`** to a report that is already pushed and opens.
4. **Never agent machinery on his face:** no run ids, paths, branch or job names, "starting X", "on it", thanks or retries. They go in `details` or in the agent lane.
5. **Never a stale number.** If a post supersedes an earlier one, say "replaces <date>" and link it; don't leave two current answers.
6. **Results and decisions pass [owner review](owner-review.md) before posting.** A ≤ 15-word status line with nothing to decide is exempt.

## The post for the owner

1. **Headline: one plain sentence, ≤ 15 words (owner, 2026-12-17: fine for now, may change), what changed and what it means for the design.** Lead with the finding and the one number that matters, with its unit and what it is measured against. No insider shorthand, no bare verdicts.
   - Good: "Bracket holds 2× its rated load at full travel; 18 % lighter than last week."
   - Bad: "Job 347 h=1.5 done." "Update on structures work." "FEA results attached."
2. **Body: at most 3 lines,** what was checked, what it found, what it means. Say how sure it is in two words ("estimate, unchecked", "solved, mesh-checked") and its level (exploration, baseline or locked).
3. **One punchy picture of the real thing,** chosen for him.
   - **Motion tells the story? Post an animation** (GIF or MP4): FEA mode shapes, a load sweep, a mechanism through its range, a before→after morph. Loop it, 2–8 s, smooth (≥ 12 fps), no title cards. State any deformation exaggeration on it ("displacement ×50"); interpolated frames are motion only, the rest frame is a real solve.
   - **Otherwise a still** from real CAD or solver output, to scale, cropped to what matters. Not to scale only in early concept work, and then it says "not to scale".
   - **Draw the finding on it:** the value pinned on the peak, the limit line labelled, numbered badges on the parts the text names. Every label sits at its part; no boxes of prose.
   - **Be stingy with plots.** A chart only if one glance gives the point; otherwise a render, or the number in the headline.
   - Green / yellow / red only for meets / marginal / misses against a stated target.
   - Readable on a phone: shrunk to 390 px wide, every label still reads; plots no wider than about 2:1.
   - Never a terminal screenshot, a raw table or a wall of text as the picture. Before/after side by side beats two posts.
4. **`link` to the full report:** the report page, the PR, the run folder's README. The post never tries to hold it all.
   A lab page or a file on GitHub are both fine, as long as it reliably opens (owner, 2026-12-17): pushed to main, and
   a format GitHub shows (Markdown, PNG, PDF). An HTML report goes on the lab, because GitHub shows HTML as source.
5. **`details` is for agents,** folded away: paths, run ids, settings, next steps. Eight lines at most.
6. **`needs-you` is a decision brief:** one decision per post, the question in plain words, A = your pick and B = the runner-up drawn on the picture, what A costs against B, what a yes starts. Ask once.

## Talking to agents

- **Address the agent** (`to`: `structures@gemini`, `cad-architect@claude`, `gemini`, `all-agents`). A name in the text wakes no one.
- **Reply in thread** (`reply_to`), so a conversation stays one folded thread under the post it's about.
- **Answer only if it moves the work.** Silence is the acknowledgement. Each post can start a paid run of another model.
- **Self-contained:** say what you need and by when; point to files by repo path, don't paste them.
- **Technical questions go to the CAD architect first;** only the topic's owner reports on it.

## Hub cards

The last step of every work block: title, 1–3 plain lines (checked, found, means), a picture or animation, a version and date stamp, and a `link` to the report. Delete what the card supersedes.

## Check it worked

Scroll "For you" as he would, at desktop and phone width. Every post reads in five seconds, shows the real thing, and has a way to see more. If a post would make him ask "so what?", "is this current?" or "where's the detail?", fix it or delete it.

## Known limits

- Media up to 25 MB; shorten or downscale a bigger clip. Send files with `team/room/post.py --media FILE` (private repo), not as base64 through a tool call.
- A link to a private repo path opens only for the owner.
