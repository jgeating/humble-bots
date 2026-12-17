---
name: sketch-geometry
description: Build planar outlines (tooth, coil, board, magnet, pockets) the way a CAD sketch is built. Use when creating or changing any 2-D outline, placing posts, pins, bus bars or vias, reading an owner sketch, or rendering geometry for review.
---

# Sketch-style geometry

The owner reviews geometry by eye and builds it in Onshape. Geometry that is not built the way a sketch is built has been rejected twice (2026-11-08, 2026-11-09: "sharp edges everywhere", "plethora of random holes"). Follow these steps in order. Each ends on a check you can run.

## The idea

A motor plan view is a **packing problem inside one repeated cell** (a 360/Q sector).

- The **tooth** is a closed chain of lines and tangent arcs. A few named clearances locate every element.
- The **coil** is an offset of the tooth, constant width all the way round. It is never "what is left after subtracting keep-outs".
- Packing the coils at a constant gap leaves **pockets**: a wedge at the outer periphery on each sector line, a corner pocket each side of it, and a small pocket at the ID between the inner rounds.
- All **non-magnetic hardware** (posts, bus bars, pins, via groups) lives only in pockets, at one repeated site per pocket type. Every cell is identical.
- A **clearance drives a shape**, not a typed angle. The tooth shoulder exists to open the OD wedge; its angle falls out of the copper-to-boss clearance.
- **Radius is value.** Tooth area and copper at a large radius earn more torque than at a small one, so the ID is the cheaper place to give up material. Check what can physically live there first (a conductor at the ID cannot cross the rotor plane).

An owner sketch teaches the strategy. Its numbers are an example unless the owner says they are targets.

## Steps

1. **Cell and limits.** Write the cell (Q, sector lines) and every limit circle or line with the param it comes from (board edge, bore, copper-to-edge, rotor swept radius, magnet radii).
   Done when each limit has a param key or a stated source.
2. **Tooth.** Build it as lines and arcs: flank parallel to the sector line, tip arc, corner arc, inner full round, shoulder line. Solve arc centres from tangency; solve a free angle or length from the clearance that owns it.
   Done when the primitive list names the driver of every element and every joint's tangent residual is < 1e-9.
3. **Offsets.** Coil inner edge = tooth offset by copper-to-tooth; coil outer edge = that offset plus the band. An exact offset keeps every centre and adds to every radius.
   Done when the band width is constant to 1e-6 and coil-to-coil equals 2 × (flank − outer offset).
4. **Pockets.** For each pocket type, compute the largest circle that fits, with clearances already taken off, and its centre.
   Done when a pocket table exists: type, count per cell, centre, free radius, which limits bound it.
5. **Allocate.** Give each hardware item one pocket type, the same in every cell: item → pocket → clearances → margin.
   If an item does not fit, change a driving clearance and report what it costs (flux, copper resistance, Km). Never place by search. Never loosen a DRC rule. No hole inside a conductor band unless the table lists it with a purpose.
   Every hole family the design needs has a row and a pocket site in the cell, layer vias included. A family left out of the cell is a missing row, and the comparison is not like with like until it is placed (found 2026-11-09: a constant band has no blob to hide via antipads in).
   Done when every hole in the design is a row in the table.
6. **Lint.** Largest direction change between outline samples (a vertex shows as a jump), smallest radius against the process radius, hole-family count, and the full length of every line and arc: none shorter than 0.5 mm (a shorter one reads as a kink; change the driving dimension until it grows or vanishes).
   Done when the lint numbers are in the results JSON.
7. **Render.** Static PNG of the real geometry, to scale: one cell with the driving dimensions, and the full pattern. Every hole family appears in the legend with its purpose. Open the PNG yourself and reject it for any sharp corner, unlabelled hole, or cell that differs from its neighbours without a stated reason.
   Done when you have looked at the PNG.
8. **Model range.** A new shape can leave the range a physics model was fitted or converges in (rounded tooth ends reach a strip flux density the M3 saturation loop did not converge at, found 2026-11-09). Before trusting a comparison, print each model's inputs per zone (flank, rounded ends) next to its limits.
   If a ranking leans on a model term that is untested for the new shape, store and show the comparison with and without that term.
   Done when the results JSON holds the per-zone values and any correction is named there.
9. **Critic.** Hand code, data and PNGs to `afm-critic`, without your conclusions.

## Owner sketches

Rebuild the sketch from its driving (black) dimensions and reproduce every driven (grey) dimension to three decimals before doing anything else. Mark values read off the image as unconfirmed. Then state the strategy back in your own words and apply judgement; do not copy the numbers.

## Reference code

- A rebuild of an owner's two sketches, with the driven dimensions reproduced (in a private project).
- A general motor cell (any slot count): tooth, coil offsets, pockets, lint (in a private project).
