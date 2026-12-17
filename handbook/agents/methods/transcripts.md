---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-12-16]
---

# Keeping every conversation

**Use it when:** always. The owner wants to reconstruct later how each design was reached, from their own words and sketches.
**Result you get:** raw and readable transcripts of every session, plus dated use-case records for major design redirects.

## Steps

1. Claude Code settings: set `cleanupPeriodDays` very high so raw transcripts are never auto-deleted.
2. Stop, PreCompact and SessionEnd hooks run an exporter in `--hook` mode that writes `raw/` (exact jsonl plus subagents) and `readable/<project>/` (owner messages verbatim, pasted images in `images/`, agent replies, one line per tool call). Run it with no arguments to sweep everything.
3. When the owner gives a major redirect or a set of requirements, also write a dated use-case record in the project: their inputs near-verbatim, images copied into a dated `inputs/` folder, what was done with them.
4. Ideas the owner adopts and "had no idea about" go under "Agent wins" in that record, for debriefs and publishing.

## Check it worked

After a session ends, its readable file exists and shows the pasted images.

## Known limits

- Hooks change with tool versions: check the exporter still runs after any settings change.
- Transcripts are searched only when the role notes run out; they are not the knowledge store.
