---
owner: cad-architect
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-12-15]
---

# Handover hygiene

**Use it when:** before any CAD document, Part Studio, assembly or exported model is shown to the owner or another session.
**Result you get:** a model that reads in kinematic order with only the solids and the frames that matter on screen.

## Steps

1. **Order.** Tabs, folders, features, mate connectors and instances follow the kinematic chain (base → tip, J1 → Jn) or the build order, top level first. Reorder right after creating, not at the end.
2. **Names.** Number names so alphabetical sort equals the meaningful order (L0, L1 …; J1 …). Same names in code, CAD and reports.
3. **Visibility.** Hide default planes, construction planes and sketches, derived ones included. Parts stay visible. Keep one toggle (folder, configuration or display state) that brings back sketches, planes, points and mate connectors.
4. **Browser tabs** (browser-driven CAD). One tab per document, reused with navigate; close every tab you are done with; at the end of a turn leave only the tab under review.
5. **Report.** One screenshot of the tidy model plus a few lines: what changed, what is open.

## Check it worked

Open the document cold: the tree reads top to bottom in build or chain order, the viewport shows solids only, and the browser has one agent tab.

## Known limits

- Some tools cannot reorder imported instances; rename them instead so sorting matches.
