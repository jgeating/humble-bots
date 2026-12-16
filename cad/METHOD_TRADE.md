# Running trade: three ways to build actuator parts in Onshape

The owner asked for a running comparison of three ways to build parts. Rounds 1 and 2 were measured on the EYOU RP line (RP90L, RP70H, RP50H) on 2026-12-16. Every method uses the same skeleton: a native Onshape Part Studio of sketches that the parts derive from.

| | 1. Python / build123d, then STEP into Onshape | 2. FeatureScript pasted through the browser | 3. Native Onshape, driven through the browser |
|---|---|---|---|
| Trial | Arm links L0 to L2 (earlier) | RP50H: all 9 housing and output parts plus the CRB | RP70H V3: carrier details (about 20 features) plus 3 screws |
| Effort | About 11 s to build, plus an import | About 35 browser calls and 3 compile or regeneration fixes, about 25 min from a blank tab to a saved version | About 100 browser calls, about 90 min |
| Onshape API calls | 0 (manual import) | 0 | 0 |
| Detail | Anything the code models; checked by volume parity | Everything in the table: counterbores, 90° countersinks, tap drills with 118° points, flat-bottom pins, bosses, keyways, fillets, materials and colours | Everything Onshape's Hole, Extrude and Pattern tools offer, including cosmetic threads |
| Link to the skeleton | None: dead solids in Onshape | Live since round 2: 28 external values read from the derived skeleton | Live: features derive from skeleton sketches and connectors |
| Editing later | Edit the code, rebuild, then re-import (mates can break) | Edit one table row, paste again, Commit: 2 to 3 calls | Click through the feature dialog; each change costs about 5 to 15 calls |
| Can the owner edit it in the UI? | No | Only through the feature's dropdown (part, with CRB). The geometry is code | Yes: an ordinary feature tree |
| Failure modes seen | Import mates go stale | Reserved words (`box`), names that clash with the standard library (`Z_AXIS`), id-order rule ("parent id used at two non-contiguous points"). Errors appear only in the FeatureScript notices panel | Fields move as a dialog grows; derived skeleton points sit under sketch points; empty sketches; shortcuts fire when focus is lost; isolate blocks mate picks |
| Checking | Python: interference, volumes, section PNGs | Onshape section view and screenshots | Onshape section view and screenshots |

## Findings so far

- **FeatureScript paste is about 3 to 4 times cheaper than native clicking per detailed part, and much less fragile.** Most of its cost is the first compile. Copy the code to the clipboard (`pbcopy`), then press cmd+a and cmd+v in the Feature Studio editor. A 26 kB paste went in whole on the first try.
- **Native clicking keeps the skeleton link without any code.** That link is what the method is built around: edit the skeleton and every part follows. Since round 2, pasted FeatureScript keeps it too (below).
- **build123d is fastest for geometry and checks, but its output reaches Onshape only as dead solids.** It suits clearance and interference studies and quick envelopes, not the parts the owner keeps editing.

## Round 2: FeatureScript that reads the skeleton (RP50H V2)

- **It works.** The skeleton's sketches are derived into the parts Part Studio ahead of the feature. The feature reads 28 values by geometry: the profile lines on the XZ plane, circles by diameter on each face plane, and the face mate connectors. Derived sketch entities carry no names.
- **Link test:** the skeleton's dowels and plate screws were on the wrong pitch circles. Correcting only the skeleton moved the holes in every part with no code change.
- **Cost:** about 25 browser calls for the code (one probe feature to see what the derived skeleton holds, two compile fixes: `as` is reserved, and the default planes count as sheet bodies). The two skeleton sketch edits cost about 45 calls, mostly constraint surgery; redrawing a pattern seed was cheaper than editing it.
- **What it changes in the trade:** method 2 now keeps the skeleton link, and editing it stays cheap. The internal design values (CRB seat, web, gear-stage parts) are still table numbers. They are not in the skeleton, which holds only the external interfaces.

## Next round to try

1. **Name the skeleton values.** A Variable Studio, or names on the skeleton sketches, would let the feature look values up rather than search by geometry, which a large skeleton edit could break.
2. **A hybrid split.** Keep the skeleton and the assembly native. Build the raw parts with one pasted feature per product, and leave detail features native wherever the owner wants to edit by hand.
3. **Measure the edit loop.** Change one value (a bolt circle, say) in each method and count the calls and minutes until a clean version is saved.

The code for method 2 is [`featurescript/FS_EYOU_RP50H_PARTS.fs`](featurescript/FS_EYOU_RP50H_PARTS.fs), pasted with [`featurescript/FS_CROSSED_ROLLER_BEARING.fs`](featurescript/FS_CROSSED_ROLLER_BEARING.fs) appended.
