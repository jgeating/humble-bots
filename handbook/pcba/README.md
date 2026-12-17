---
owner: electrical
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-14 to 2026-12-15, pcba/PROCESS.md, tools/pcba/]
---

# Circuit boards

KiCad design as code, DRC, blind review, BOM/CPL lint, JLCPCB ordering.

## Best current method

1. **Design intent is code.** Every pin's net with its datasheet page; schematic and board are generated from it; fixes go into the intent, never into KiCad ([process](../../pcba/PROCESS.md)).
2. **The fab decides the board.** Thickness, layer count and copper weight come from what JLCPCB builds as a standard stackup (quote tool, "Specify Stackup: Yes"); equal options, the thinner wins ([stackup choice](methods/stackup-choice.md)).
3. **Clean DRC means zero warnings.** Every warning is a finding: fix it or put it to the owner. No "cosmetic" counts.
4. **Human-readable drawings.** Schematics drawn with real wires per function, labels only for rails and links between blocks ([schematic redraw](methods/schematic-redraw.md)); silkscreen complete and legible from the top.
5. **Show every layer.** Any layer picture lets the reader toggle through all layers and shows which vias join which layers ([layer views](methods/layer-views.md)).
6. **Blind, calibrated review.** Package A is real, package B carries planted faults; a reviewer below 80 % on B doesn't count ([methodology](../../tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md)).
7. **The owner looks first.** Schematic, Gerber and 3-D views go to the owner before any outside review.
8. **Order day:** BOM/CPL lint, pin-1 pictures, quote tool is the truth, "do not confirm automatically", then record what the fab said ([JLCPCB facts](../../tools/pcba/JLCPCB_MANUFACTURABILITY.md)).

## Methods

- [Stackup choice](methods/stackup-choice.md): picking thickness, layers and copper from what the fab builds.
- [Schematic redraw](methods/schematic-redraw.md): readable schematics with a review gate that catches drawing faults.
- [Layer views](methods/layer-views.md): one picture holding every layer, vias labelled.

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Where this knowledge lives today

To be folded in here during the harvest:

- [`pcba/README.md`](../../pcba/README.md)
- [`pcba/PROCESS.md`](../../pcba/PROCESS.md)
- [`tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md`](../../tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md)
- [`tools/pcba/JLCPCB_MANUFACTURABILITY.md`](../../tools/pcba/JLCPCB_MANUFACTURABILITY.md)
