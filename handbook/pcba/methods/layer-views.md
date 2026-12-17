---
owner: electrical
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-26]
---

# Layer views

**Use it when:** showing any picture of board or coil copper.
**Result you get:** one view in which the reader steps through every layer and sees which vias join which layers.

## Steps

1. Render every copper layer at the same scale and framing.
2. Build one page: a toggle (buttons, slider, arrow keys) through the layers, plus all layers side by side for scrolling.
3. Label each via with the two layers it joins, colour-coded; mark which holes connect on the layer shown.
4. Serve it from a local preview server and check it in a browser first (local HTML files opened in a file pane may not run scripts).

## Check it worked

From the page alone, trace one winding or net from entry to exit through every via.

## Known limits

- Never send one layer alone, even for a quick check-in.
