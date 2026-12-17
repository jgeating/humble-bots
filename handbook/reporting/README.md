---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources:
  - owner feedback on review pages, hubs and reports, 2026-11-08 to 2026-12-16
---

# Reporting

Owner-facing output: visuals first, plots, hub cards, room posts, owner review.

## Best current method

1. **Answer first, then stop.** Two or three lines, then the one picture and the two or three numbers that decide something. Leave the rest out, not collapsed. Budgets: page face ≤ 120 words, status line ≤ 15, tooltip ≤ 25.
2. **Picture of the real thing first,** to scale, from the real CAD or solver output; then the one chart that answers the question. Spatial claims get numbered labels on the picture.
3. **Draw the finding onto the plot:** pins on peaks with values, limit lines labelled, over-limit regions marked. No "why / takeaway" paragraphs; a one-sentence tooltip at most.
4. **Interactive plots read their values at the cursor.** Ship the data, not a screenshot.
5. **One screen per page:** tabs, tooltips and collapsible carets instead of length; the main widget in the centre, detail beside or below; every page leads back to the overview.
6. **Honest colour:** green, yellow, red only for what a result says against its target; draft or unreviewed is grey; estimates marked.
7. **One front door per project,** every block version-stamped; each update deletes what it supersedes; blocks are shown as current only when their sources are proven unchanged.
8. **Teach as a serial story** for any new subject: first principles → how it works → what limits it → how the sim shows it → decision criteria.
9. **Decisions go as short briefs,** one decision each, a recommended pick, its cost against the runner-up, what a yes unblocks.
10. **Review before the owner sees it:** run the [six tests](methods/owner-review.md) and a [visual self-check](methods/visual-report.md); show finished work, not iterations.

## Methods

- [`methods/owner-review.md`](methods/owner-review.md): six tests every owner-facing page passes; decision-brief format; rules that evolve from feedback.
- [`methods/visual-report.md`](methods/visual-report.md): building a report or page: picture-led, annotated plots, hover values, one screen, self-check.
- [`methods/hub-and-room.md`](methods/hub-and-room.md): keeping a project hub fresh (snapshot, version stamps, freshness check) and posting to a shared room.
- [`methods/teaching-story.md`](methods/teaching-story.md): teaching a new subject as one serial, picture-led story.

## Where this knowledge lives today

To be folded in here during the harvest:

- [`tools/viewer/README.md`](../../tools/viewer/README.md)
