# CAD method: skeletons, ownership, review

How a CAD agent and a human owner build parts and robots together in Autodesk Fusion. One method covers two scales:

- **Part skeletons**: a skeleton document for one product (an actuator, a gearbox). Every part of it is modelled at one common origin.
- **Robot skeletons**: one YAML file for a whole robot. It drives a skeleton per link, each in that link's own frame ([`fusion-skeleton/`](fusion-skeleton/)).

Status: **exploration**. The rules below were agreed with the owner and tested on two actuator trials and one robot-arm demo. Where the two scales or the tests disagree, the point is in [Open questions](#10-open-questions-for-the-owner). None of those is decided here.

Read with [`AGENT.md`](AGENT.md) (the agent's role and setup), [`FUSION_GOTCHAS.md`](FUSION_GOTCHAS.md) (API traps) and [`WORKFLOWS.md`](WORKFLOWS.md) (the same method as pictures).

## 1. The idea in five lines

1. **The skeleton is the shared surface.** It holds sketches, planes and frames only, never final solids. Both the human and the agent build from it.
2. **One origin per rigid assembly.** Every custom part sits in its assembly's coordinates.
3. **One document per part.** Each part derives what it needs from the skeleton and nothing else.
4. **Every part has one owner.** The owner is the agent or the human, and it is recorded on the part. Nobody builds on a part they don't own.
5. **The agent gets parts to about 80 %. The human takes them to 100 % or redraws them.** The agent proves its work with real Fusion screenshots and independent reviewers.

## 2. Origin and frames

| Scale | Origin | Frames |
|---|---|---|
| Part (actuator, gearbox) | One common origin for every custom component. For an actuator it sits on the output face, with z along the output axis. | Station planes and mounting-face planes hang off the layout sketch. |
| Robot link | The link's proximal joint. Its distal joints are written in the link's own coordinates. | One frame per joint. The joint axis is the frame's z. |
| Robot top level | World, at the zero pose. The agent computes it and nobody edits it by hand. | Every joint frame, global. |

Exceptions to the common origin:
- A bought or reused part keeps the origin its maker gave it.
- A trivial part keeps its own origin too: a washer, a plain pin, a plain shaft.

An actuator in a robot sits at `joint frame · offset`. The offset is a slide along the joint axis, a clocking about it, and an optional flip. The parent link and the child link read the same value, so changing one number moves both sides together.

## 3. Sketch first, parameters last

- **Values live in sketch dimensions**, not in a parameter table. A bearing OD is a dimension in the layout sketch.
  - Name a dimension (`crb_D`) when a script must read it.
  - Reuse a value by projection, by an equal or collinear constraint, or with an expression that names the other dimension.
- **User parameters only for values several documents share** and that cannot live in geometry. For a robot that means the actuator offsets and actuator interface frames. Ask the owner before adding a parameter list.
- **Fully constrained, and dimensioned the way a person would.** Dimension things off their neighbours: gaps, spans, overhangs and step lengths along a profile. Dimension from the origin only for the datum anchors.
- **Dimensions are hidden** unless the sketch is open (`areDimensionsShown = false`).
- **Less is more.** The skeleton holds only what two or more parts share.

## 4. Document structure

```text
<product> Skeleton          sketches + planes only, zero bodies
  layout: components        locates every sub-component (comes first)
  layout: interfaces        mounting faces, parting lines, screw axes (when there are any)
  <face> pattern            one bolt-pattern sketch per mounting-face plane
<product> Assembly          inserts the skeleton (hidden) + every part at the common origin
  Housing/  Output/  Gears/  Motor/  Electronics/  Fasteners/   one folder per subassembly
    <part>                  its own document; one Derive of the skeleton; builds from derived geometry
Library/                    reusable parametric parts (a bearing family, a screw family)
archived/                   superseded documents, never deleted
```

- **A composite part stays one document**: anything bonded, overmolded or pressed together for good.
- **One Derive per part.** Every extra Derive brings the parameters in again.
- **Bolt circles get their own sketches**, on the plane of the face they mount to. Their diameters name the layout's dimension, and a circular-pattern constraint places the holes.
- **A published solid may serve as a cutting tool** when many parts share the same cut (a bolt pattern). That solid is never a final part.
- **Screws are real parts**: their own documents in `Fasteners/`, modelled with the [`screw-modeling`](../agents/skills/screw-modeling/SKILL.md) skill.

**Robot scale** ([`fusion-skeleton/SPEC.md`](fusion-skeleton/SPEC.md) §3):
- A top assembly holds a top skeleton and one assembly per link.
- Each link assembly holds its own skeleton, plus holders named `<J>_act` that insert each actuator's assembly at its frame.
- The child link also holds the actuator on its proximal joint, hidden. That copy is a mate check only and counts for no mass.

## 5. Update workflow

```text
edit skeleton → save skeleton → open top assembly → Get Latest → save top assembly
                                                     (the one save cascades to every part whose Derive changed)
```

- **Derive reads the saved version.** Save the source first, then update the consumers, then save the consumers.
- **Edit in place.** Once anything derives from a sketch, never delete and redraw it, or every Derive downstream loses its source. Move a frame by unfixing its points, moving them and fixing them again.
- **Through the API**, call `getLatestVersion()` or `updateAllReferences()`, then `computeAll()`. After a skeleton change, check every part document and fix its derived sketches.
- **Derived parameter values do not update** (tested 2026-12-15). Geometry follows the master, but a parameter keeps the value it had when the Derive was made. Until the open question on this is settled, the agent writes shared values into each design itself and uses Derive for geometry.
- **Robot scale:** the agent plans every push three ways: the YAML, what it last pushed, and what Fusion holds now. It writes only values nobody has changed by hand. A hand edit is flagged as a conflict and never overwritten.

## 6. Ownership

Every part document carries an **owner attribute** on its root component (attribute group `cad`, name `owner`):

| Value | Meaning | Who may change the geometry |
|---|---|---|
| `agent-python` | A black-box solid imported from a script model. Replaced from the script, never edited in Fusion. | The agent, through the script |
| `agent-fusion` | Built natively in Fusion by the agent. | The agent |
| `human` | Built or taken over by the owner. | The owner only. The agent may export it (STEP, frames, mass) but never writes to it. |

- **The owner does not build on agent bodies.** If an agent part is not good enough, the owner redraws it from the skeleton. Agent bodies stay agent-owned.
- **Taking a part over is explicit.** The owner either redraws it in a new document set to `human`, or asks the agent to Derive the skeleton into an empty part for the owner to model from scratch. The old agent part moves to `archived/`.
- **The agent works only in the folders the owner gave it.** Each Fusion entry point activates its own document, works, and then gives the owner's active document back.
- **One editor per model.** The CAD agent is the only one that edits its models. Reviewers report and never edit.

## 7. Bought parts and vendor interfaces

- **Model bought parts from real data.** Use the maker's STEP if one exists; otherwise model it from the maker's drawing. Keep the drawing next to the model, mark every value scaled off it, and say which route was used. Never use a plain envelope cylinder.
- **A vendor interface is never changed.** When modelling a vendor product, its outside must match the drawing exactly: overall size, bolt circles, holes, pins, bore, flange, keyways and connector exits. Internal changes push inward only. Free space inside is not a design opportunity, because detailing fills it.

## 8. Quality bar for agent CAD

- **Built like a real CAD sketch:** lines and tangent arcs driven by named clearances, no sharp corners a real process would round, and one hole family at named sites. Nothing is placed by a search.
- **Walls:** ≥ 0.80 mm minimum (1.00 preferred) and ≥ 1.50 mm structural. Printed housings start at about 3 mm. Mating parts meet flush at one separation plane, with no tall free-standing bosses. Every plan corner is filleted.
- **Holes as they would be made:** tap drill, countersink, tap lead and relief, a 118° drill point, and an engagement check. Model male and female threads when the model needs them.
- **Odd counts for repeated features** (pins, dowels, screws) where the mechanics allow. Then one section shows the feature on one side of the axis and the plain seat on the other. When the count is fixed, use an aligned section and say which half shows what.
- **Hand-feel parts have no clearance in the torque path.** Use flexures, bonded joints or press fits, never keys in loose slots.
- **Build only on the owner's word.** Show a taste of a skeleton before building it out. Ask the few questions that change what gets drawn before a large build from an owner sketch.

## 9. Review

**Pictures**
- **Real CAD screenshots, never redraws.** Take Fusion screenshots of the real model at section and real view angles.
- **Say plainly when a reviewable state is saved**, so the owner can open it in Fusion. Keep the browser and timeline tidy.
- **Standard view:** rotation axis horizontal, motor or controller on the left, output on the right, a section through the axis, parallel projection.
- **Section figures look like drafting sections:** hatched cut faces (each neighbour at another angle or spacing), heavier section edges, standard parts unhatched.

**Reviewers** ([`agents/`](agents/))
- `cad-clearance-critic` checks interference and clearances through motion. `cad-dfm-review` checks walls, makeability, tool access and detail.
- Each finding reports facts only: the measured value, the rule it breaks, the parts and location, a severity in the reviewer's own domain, and a confidence.
- Each finding comes with a check that reruns after every CAD round.
- **Reviewers never rank or fix.** The CAD agent triages each finding by impact (blocks the next build, blocks a later build, blocks nothing) and effort. It closes a finding only when the reviewer's rerun agrees.

**CAM** ([`AGENT.md`](AGENT.md) §5)
- The CAM document derives from the approved assembly. Nothing is posted until the owner approves the CAD.
- Every post is checked in a scratch post before the owner runs it.

## 10. Open questions for the owner

Each one is undecided. The agent keeps working with the default shown and does not settle any of them alone.

| # | Question | Where it comes from | Default until decided |
|---|---|---|---|
| 1 | **Shared values across documents.** Through the API, derived parameter values freeze when the Derive is made. Does the Get Latest button in the UI refresh them? If not: should the agent write shared values into each design, or should each level recreate its Derive? | Robot spec decision 6; Derive test 2026-12-15 | The agent writes shared values into each design; Derive carries geometry only |
| 2 | **Where a part's truth lives.** Robot scale: the YAML is the truth and Fusion is written from it. Part scale: the Fusion skeleton sketch is the truth and the script model checks against it. Keep both rules, or move part layouts into the YAML too? | Robot spec decision 1 vs part-skeleton practice | Both, each at its own scale |
| 3 | **One layout sketch or two.** One trial asked for a single layout sketch; a later review asked for "components" plus "interfaces". When should the split happen? | Two owner reviews | Components first; add interfaces once there are mounting faces, parting lines or screw axes |
| 4 | **What a frame looks like in Fusion.** Triad sketches (fixed 3D lines, read back by attribute) suit the agent but are edited by dragging. Offset planes with dimensioned sketches are edited by typing a number. | Robot spec, open question 2 | Triads; dimensioned planes where a frame lies along a link axis |
| 5 | **Placing skeleton elements at any frame.** How should a part used in many places pick up skeleton geometry at its own location? Joint origins do not come through a Derive. | Owner wish; Derive test 7 | Derive into a holder component placed at the frame |
| 6 | **Owner attribute values** (§6): are `agent-python`, `agent-fusion` and `human` the right set, and should an "agent may detail, owner approves" state exist? | Earlier practice used one project-scoped attribute | The three values in §6 |
| 7 | **Actuator offset scope.** Slide, clocking and flip only, so the output always stays on the joint axis? Belts and linkages would need a transmission model. | Robot spec, open question 3 | Slide, clock, flip only |
| 8 | **Add-in bridge or MCP only.** The local add-in's event hand-off has not been proven yet. | Derive test 2026-12-15 | Drive Fusion through the MCP; the add-in waits for one live test |
| 9 | **Live web viewer as well as Fusion screenshots?** Earlier script-model streams kept a live viewer page. Fusion work uses screenshots and the owner's own look in Fusion. | Two owner requests from different eras | Fusion screenshots; a viewer page only on request |
| 10 | **Smaller robot-spec items:** armature from rotor inertia × ratio² (9a); flag-and-never-overwrite for hand edits (11); allowing an actuator housed in its child link. | Robot spec | As built: proposed, not yet confirmed |
