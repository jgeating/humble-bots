---
owner: electrical
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-14, 2026-11-26; vendor capability pages read 2026-11-26/27]
---

# Circuit boards: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## "Cosmetic" DRC warnings

**Symptom:** the owner finds silkscreen over pads or other silk on a board that "passed DRC".
**Cause:** the gate counted copper errors only and waved silk warnings through.
**Workaround:** zero warnings is the gate; a silk check (no overlap with pads, holes, vias, outlines, other silk or the edge) runs as its own script, proven with planted faults.

## The bottom silkscreen is invisible in use

**Symptom:** legends the owner needs are on the back of a mounted board.
**Cause:** text moved to wherever it fitted.
**Workaround:** the top carries everything; the bottom may only repeat it.

## Inner via can't be the outermost feature of a coil

**Symptom:** the outer turn has no path past a via placed at the copper rim.
**Cause:** the outer turn must pass between the via and the rim.
**Workaround:** put the via row a couple of millimetres inside the copper rim, outer turn above it, inner turn below.

## Heavy copper and stackup limits differ by fab

**Symptom:** a design assumes 2 oz inner copper at 0.6 mm, 3 oz multilayer or 2 oz flex, then no fab quotes it.
**Cause:** standard stackups differ. Checked 2026-11-27: JLCPCB multilayer stops at 2 oz (inner 2 oz from 0.8 mm on 4 layers, from 1.2 mm on 8); nobody publishes a 0.6 mm 2 oz 4-layer stackup; JLCPCB flex stops at 1 oz; 3–4 oz 4-layer needs PCBWay (~1.2 mm, "subject to review"); 2 oz double-sided flex only PCBWay (0.29 mm with coverlay).
**Workaround:** check the live quote tool before baselining a stackup ([stackup choice](methods/stackup-choice.md)).

## Blind vias cost far more than expected

**Symptom:** a design leans on mechanical blind vias for density.
**Cause:** JLCPCB offers none; the fabs that do price a small 4-layer 2 oz run at roughly 4–10× the through-via price (2026-11-26 calculators). An early 1.4–2× guess was low.
**Workaround:** price blind vias in the calculators before designing around them; prefer through vias.
