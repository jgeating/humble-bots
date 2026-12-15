# Demo arm in Fusion

A test of the method on the demo arm `examples/arm3_coincident.yaml`. In this variant each actuator sits exactly on its joint frame, and only clocking is allowed. The links are plates bolted to the actuator faces.

![The demo arm in Fusion, wireframe](../../docs/arm3c_fusion.png)

![The demo arm in Fusion, shaded](../../docs/arm3c_shaded.png)

Colours: link plates light blue, actuator housings orange, actuator output flanges light green (`fx.colour`). They are light, self-lit paints, because metal appearances drew black on this setup; `fx_update.recolour()` applies them to the existing parts.

| Document | What it is |
|---|---|
| `ACT50 Mount Skeleton`, `ACT50 Output Skeleton` (and ACT40) | Standard actuator skeletons: a face plane and a bolt pattern each, no bodies |
| `ACT50 (bought, placeholder)` (and ACT40) | Made-up actuator bodies, deriving their two skeletons |
| `Lk <name> Skeleton` | The link's layout line (dimensioned), frame triads, and holders deriving the actuator skeletons at the joint frames |
| `Lk <name>` | The link part: one Derive of its skeleton, plates around the interfaces, bolt holes projected from the actuator skeletons |
| `Lk <name> Asm` | Skeleton (hidden), part, the actuator it carries, and a hidden preview of the actuator that drives it |
| `Arm Skeleton`, `Arm Asm` | Global joint triads, and every link assembly placed at its joint frame |

Build it with `fx.py` and `fx_arm.py`, one step per MCP call (see the top of `fx.py`). Checked on 2026-12-15: every sketch is fully constrained, and the 10 visible bodies show no interference.

## Update test (2026-12-15)

Changed the upper-arm length `L2_x` from 300 to 350 mm in the `L2 upper arm Skeleton` layout sketch, saved, then ran Get Latest and saved down the chain: part, then L2 Asm, then Arm Asm (`fx_update.py`).

| What | Followed the edit? |
|---|---|
| Layout line in the skeleton | yes, its end moved to 350 |
| The same line, derived into the part | yes, 350 |
| The J3 frame marker and the J3 actuator holder in the skeleton | **no**, still at 300 |
| Upper-arm plate, elbow actuator, forearm | **no**, unchanged |
| Get Latest down the chain | ran clean, with no errors or broken features |

**Why:** the frame markers and holders were placed by number when the skeleton was built, not attached to the layout sketch, and the assemblies place each link by a fixed transform. Derive itself works; the links between the pieces are missing.

**Fix to try next:**
- Attach each frame marker's origin to the layout line's end point.
- Place the actuator holders and the links with rigid joints to those points, instead of fixed transforms.

The skeleton is left at 350 mm, so it now differs from `arm3_coincident.yaml`: a first case for pulling a Fusion edit back into the robot file.

## Fix and rerun (2026-12-15)

`fx_joints.py`:
- The J3 holder in the L2 skeleton now carries its frame markers and a joint origin, and a rigid joint ties it to a construction point on the layout line's end.
- The elbow actuator (in L2 Asm) and the forearm (in Arm Asm) are placed by rigid joints to that holder.
- The L2 part now derives the holders' sketches and planes directly (as proxies) instead of the holder components.

| Step | Result |
|---|---|
| Joint placement reproduces the original build | yes: every body matched the first build to 0.1 mm |
| Skeleton edit 300 → 350 → 300 moves the J3 holder and its frames | **yes**, both ways |
| A part derived after the edit picks it up | yes: built at 350, the plate grew from 240 to 274 cm³ |
| An existing part follows a later skeleton edit (Get Latest through the API) | **no**: nothing in the part updated, not even the layout line that updated in the first test |

What the stuck part shows:
- `documentReferences.count` is 0.
- The Derive feature's `documentReference` throws "InternalValidationError : doc".
- `updateAllReferences()` returns True but changes nothing, even after waiting 40 s and reopening the part.
- The file data says the part references the newest skeleton version, yet its geometry is the old one.

Open: does the **Get Latest button in the Fusion UI** update it? If yes, this is an API gap and the agent needs another route. If no, the Derive itself is broken.

Also found: **archiving by renaming and moving does not cut references.** A reference follows the file, not its name. L2 Asm and Arm Asm still point at the archived L2 part `L2 upper arm (try 8)`, so they need rebuilding once the part question is settled.

## Getting updates through the API (2026-12-15, later)

Tests with the jointed chain and two small probe pairs (`zz probe …` in the test folder; `fx_update.probe_*`):

| Finding | Evidence |
|---|---|
| **Derived geometry updates** after `doc.updateAllReferences()` + `computeAll()`, as long as the Derive knows it is out of date | probe pair A: the derived line went from 100 to 150 |
| `documentReferences` reads 0 on a document opened by script, and `getLatestVersion()` throws; `updateAllReferences()` still works | probe pairs A and B |
| **Saving a consumer too early pins it.** Get Latest before the source's new version has landed, then save, and the consumer records the new version with the old geometry; afterwards it never shows as out of date | the L2 part, jointed run 1 |
| **The part's own sketches don't re-solve.** After an update, circles projected from the derived interface move, but a circle constrained to them keeps its old place, and the extrude keeps the old plate. Re-setting the Derive's sources, rolling the timeline, and nudging dimensions didn't fix it | L2 plate: projected circle at 300, own circle at 350 |
| Out-of-date detection is not reliable: probe 2's target never showed out of date although its source had a newer version | probe 2 |

**Where that leaves the method:**
- Derive is reliable for bringing geometry in at build time.
- Through the API it is not yet reliable for pushing later skeleton edits into existing parts.
- Untested: whether the Get Latest button in Fusion's UI regenerates parts properly. That's the route the owner uses in Fusion.

**Options:**
1. **Agent parts regenerate.** After a skeleton edit, the agent rebuilds its own parts' features from the fresh skeleton (a new Derive plus its recipe); Derive only brings geometry in. Owner parts update through the UI Get Latest. This works today: a part built after an edit always came out right.
2. **Keep digging into the API** (Autodesk forum and docs) for a call that re-solves dependent sketches, and keep incremental updates.
3. **Test the UI button** with full-screen control (computer use), to learn whether Fusion's own update is sound.

The owner chose option 1.

## Regenerate (option 1), 2026-12-15

After a skeleton edit, the agent rebuilds its own documents bottom up, one step per MCP call, each saved before the next reads it:

| Step | Call | What it does |
|---|---|---|
| 1 | `fx_update.edit_skeleton(mm=…)` | sets `L2_x` in the layout sketch, saves |
| 2 | `fx_update.regenerate_part("L2")` | clears the part's timeline, fresh Derive, plate recipe, saves (same file) |
| 3 | `fx_joints.regenerate_link_asm("L2")` | clears L2 Asm, inserts skeleton, part and actuators again, joints the ACT40 to the J3 holder |
| 4 | `fx_joints.regenerate_arm_asm()` | clears Arm Asm, inserts the links, inserts L3 at the J3 holder's transform |
| 5 | `fx_update.extents`, `fx_update.interference`, `fx_update.picture` | checks from the saved files |

| Upper arm 350 mm | Back to 300 mm |
|---|---|
| ![350](../../docs/arm3c_regen_350.png) | ![300](../../docs/arm3c_regen_300.png) |

| Check | 350 mm | 300 mm |
|---|---|---|
| Upper-arm plate, x (mm) | −38 … 380 | −38 … 330 |
| Elbow actuator housing, x | 327.5 … 372.5 | 277.5 … 322.5 |
| Forearm plate, x | 324 … 622 | 274 … 572 |
| Against the first build (10 visible bodies) | n/a | equal to 0.0 mm |
| Interference (10 visible bodies) | n/a | none |

**The forearm bug.** Arm Asm first kept the forearm at 300 after the edit to 350. The holder it reads was right (350), but the forearm was placed by setting `transform2` after inserting it. In a parametric design that does not last: the next `computeAll()` put it back at its insert matrix. Now the forearm is inserted at the holder's transform, and it lands right.

State left behind: the L2 skeleton is at 300 mm, matching `arm3_coincident.yaml`. The L2 part, L2 Asm and Arm Asm were regenerated from it and saved.
