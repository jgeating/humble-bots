---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources:
  - owner feedback 2026-11-08 to 2026-12-15 (field viewer, node-graph pilot, benchmark explorer, dashboards)
---

# Visual report or page

**Use it when:** building any report, review page, dashboard or chat answer a person will read.
**Result you get:** one screen that answers the question with a picture of the real thing and two or three numbers, readable at a glance.

## Steps

1. **Pick the question,** then the one picture and the two or three numbers that decide it. Choose what to plot from the engineering question, not from what the solver happens to output. Leave everything else out.
2. **Lead with the real thing:** a to-scale 2-D section or plan and a 3-D render from the actual CAD or solver output; never a stock picture. Not-to-scale sketches only in early concept work, labelled "not to scale". Options: one picture per option before any table.
3. **Label locations on the picture:** numbered badges on the parts; the same numbers on the bars or rows that carry the values; every term used in the text appears as a label and is defined once.
4. **Draw the finding on the plot:** pins on peaks and minima with values, limit and reference lines labelled on the axis, the over-limit region hatched or outlined on the picture with its size, verdict chips. The "why" is at most a one-sentence (i) tooltip. Show the governing material or limit curve with the hovered point on it where it helps.
5. **Make it interactive where it pays:** every plot reads its value at the cursor (ship the sampled data); hovering the colour bar thresholds the field; plots double as scrub bars; animations run at about 30 fps; part outlines from the analytic geometry.
6. **Fit one screen:** tabs (two tiers if needed), tooltips and collapsible carets instead of scrolling; the main widget front and centre, detail in a sidebar or below; every page links back to the overview. Organise review tools by question or failure mode (one tab each) and propose the tab list before building.
7. **Colour honestly:** green / yellow / red only for meets / marginal / misses against a stated target, with a legend; unreviewed or draft work grey; estimates marked. Foundedness uses other hues (grey, blues, violet).
8. **One house style:** a single sans-serif face, medium weight for emphasis, shared tokens and controls across every page and figure.
9. **Stamp it:** every block shows the version and date it was last updated (hover = what changed) and names the truth it was drawn from.
10. **Deliver it where the reader can comment,** and open or reload it for them; do not hand over a local file. In chat, ≤ 5 lines plus the picture and a link.

## Check it worked

Before showing, screenshot at desktop and narrow widths (both themes) and walk this list:

- Plot aspect no wider than about 2:1; nothing overlapping; fonts readable at 390 px wide.
- Zero broken images, zero console errors; interactions responsive.
- Every number has a unit and what it is measured against.
- Every label sits at its part; no boxes of prose.
- Then run [owner review](owner-review.md). Show finished work, not iterations.

## Known limits

- Static images in chat beat widgets for quick answers; build a page only when one is asked for.
- Input devices matter: a reader working with a pen alone needs an on-screen button or pen gesture for every action, keys only as extras.
