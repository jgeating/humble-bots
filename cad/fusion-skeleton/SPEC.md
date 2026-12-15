# Fusion skeleton: spec

Agreed with the owner in a design call, 2026-12. Status: **exploration**. Nothing is locked. Parts of the Fusion side ran on 2026-12-15 (see section 8).

## Summary

- **One YAML file is the robot.** The agent owns `skeleton.yaml`: links `L*`, joints `J*` and actuators, in mm and degrees. Fusion, the Python sims and the URDF all come from it.
- **Fusion still holds a real skeleton**: sketches, construction geometry and frames that the agent writes from the YAML. Stop the agent at any time and the owner can carry on in Fusion alone.
- **Frames are local.** Each link's origin is its proximal joint, and its distal joint is written in that link's coordinates. Only the top level shows global frames, and the agent computes them.
- **Each actuator offset belongs to its joint.** Change one value and both neighbouring links move with it.
- **The agent syncs and exports itself**, through a local Fusion add-in. There is no Sync button. It builds the URDF from the YAML plus mass properties and meshes exported from Fusion.
- **Derive test run 2026-12-15** ([results](fusion/derive_test/README.md)): favourite parameters do pass through Derive (renamed `<name>_Ref`, read-only, two levels deep), but through the API a changed master value never reaches an existing Derive; only geometry follows. Decision 6 as written does not hold unless the UI Get Latest behaves differently; the fallback (the agent writes shared values into each design) works today.

![Demo arm skeleton at the zero pose](docs/frames_arm3.png)

<details><summary>What the picture shows</summary>

The demo arm in `examples/arm3.yaml`, drawn to scale from the frame maths alone (no CAD). Joint frames: x red, y green, z blue (z is the joint axis). Grey boxes are the demo actuators ACT50 and ACT40 (made-up sizes) between their mount and output faces. The J3 actuator is flipped, so its output faces −z and its body sits on +y. It is a check that offsets, flips and frame chaining come out where expected. All lengths are made up.
</details>

## 1. Decisions

"Call" means agreed on the call. "Proposed" means it still needs the owner's yes.

| # | Decision | Status |
|---|---|---|
| 1 | One YAML skeleton in the repo is the single source of truth for Fusion, sims and URDF. Stable IDs (`L1`, `J2`). Units fixed: mm, deg. | Call |
| 2 | Fusion still holds a native skeleton (sketches, construction geometry, joint frames), driven from the YAML. Agent control can be cut off at any time and a human takes over in Fusion. | Call |
| 3 | The top-level skeleton is global at the zero pose. Below it everything is local: a link's origin is its proximal joint, and its distal joint frame is in link coordinates. | Call |
| 4 | Each joint carries an actuator offset that belongs to the joint. Both neighbouring links reference the same value. | Call |
| 5 | Separate Fusion designs. The top-level assembly has the top skeleton under it. Each rigid body is its own assembly with its own skeleton, and an actuator assembly with its own skeleton sits in the housing link. Each level derives from its own skeleton. The agent does every transform. | Call |
| 6 | Shared values live in a parameters-only master design and are pulled in with Insert Derive as favourite parameters, starred again at each level to pass on further. **To verify in Fusion.** | Call, tested 2026-12-15: params do not update downstream |
| 7 | The owner does not reference or build on agent bodies; they rebuild if anything. Agent bodies stay agent-owned. | Call |
| 8 | No Sync button. The agent runs sync and export through a local add-in whenever it needs to, including exporting the owner's link designs (STEP, frames, mass properties). | Call |
| 9 | The agent builds the URDF from the YAML joints plus Fusion mass, centre of mass, inertia and per-link meshes. The whole actuator counts toward the link that houses it (its input side). | Call |
| 9a | Rotor reflected inertia × ratio² goes on the joint as armature. | Proposed |
| 10 | No actuator configurations. The child link inserts the full actuator at its origin, hidden and left out of its mass, only to check how the output mates. | Call |
| 11 | While the agent is in charge, sync flags any parameter changed by hand in Fusion instead of overwriting it. | Proposed (built this way) |

## 2. Frames

Every frame is a 4×4 transform. Rotations use the URDF convention: roll, pitch, yaw about the fixed x, y, z axes. **The joint axis is the joint frame's z.**

| Level | Its skeleton holds (in its own coordinates) |
|---|---|
| Top | every joint frame, global, at the zero pose (computed) |
| Link `Lk` | `origin` (= its proximal joint); each distal joint `J` (= `J.origin`, as written in the YAML); for each actuator it houses, `J_act` and `J_act_mount`; for the actuator on its proximal joint, `Jp_act` and `Jp_act_output`, both **hidden preview** (decision 10) |
| Actuator | its catalog frames in its own frame A: z = output axis, origin = output face. `output` and `mount` are required. |

**Actuator offset (decision 4).** `offset: {z, clock, flip}`: a slide along the joint axis (mm), a clocking about it (deg), and an optional flip so the output faces −z. That is the whole set, so the output can never leave the joint axis. In the parent link the actuator sits at `J.origin · offset`. In the child link, whose origin is the joint, it sits at `offset`. One value moves both sides: `test_shifting_actuator_moves_both_links_together` moves J2 by 12.5 mm and both links follow by 12.5 mm while every joint stays put.

<details><summary>The maths, and the checks that pin it</summary>

- `T_world_Lroot = I`; for each joint in tree order, `T_world_J = T_world_parent · T_parent_J` and `T_world_child = T_world_J`.
- `T_J_A = Trans(0, 0, z) · Rot_z(clock) · Rot_x(180° if flip)` (URDF roll-pitch-yaw with roll = 180° or 0°, yaw = clock).
- Housing link (parent): `T_parent_A = T_parent_J · T_J_A`. Child: `T_child_A = T_J_A`. `test_actuator_frame_agrees_on_both_sides` checks that both give the same world pose and keep the actuator's z on the joint axis (negated when flipped).
- `test_local_round_trip`: every link's local distal joint, mapped through that link's global frame, lands on the global joint frame.
- Where a face position is a plain sum (joint axis along a link axis, face on the actuator axis), `frame_expressions()` writes it as a Fusion expression in the master names, e.g. `300 mm`, `0 mm`, `0 mm + (J3_act_z - ACT40_mount_z)`. A hand edit in the master then flows down through Derive alone. `test_expressions_evaluate_to_the_numeric_frames` checks all six in the demo.
</details>

**How a frame looks in Fusion (first cut).** A sketch named `F_<name>` holds three fixed 3D lines from the frame origin: x (10 mm), y (10 mm) and z (20 mm). Each line carries an attribute naming its axis, so the agent can read the frame back from a design the owner edited. Updates move the existing points (unfix, move, refix) rather than recreating the sketch, so downstream Derives keep their source. See Open question 2 for the dimension-driven alternative.

## 3. Fusion file structure

```text
<robot> Params                 parameters only, all favourites (decision 6)
<robot> Top                    assembly
 ├─ <robot> Top Skeleton       derives Params; F_J1..F_Jn global
 ├─ L0 base                    assembly, placed at its global frame by the agent
 │   ├─ L0 Skeleton            derives Params; F_origin, F_J1, F_J1_act, F_J1_act_mount
 │   ├─ J1_act                 holder component at F_J1_act → inserts the actuator assembly
 │   └─ (agent or owner bodies, deriving from L0 Skeleton)
 ├─ L1 turret
 │   ├─ L1 Skeleton            … F_J1_act_output (preview), F_J2, F_J2_act, F_J2_act_mount
 │   ├─ J1_act  (hidden)       preview of J1's actuator: mate check only, no mass (decision 10)
 │   └─ J2_act                 J2's actuator, counts toward L1's mass
 └─ …
ACT50                          actuator assembly, one per type
 └─ ACT50 Skeleton             F_output, F_mount
```

Conventions the tools rely on: a link assembly's component name starts with its link ID (`L2 upper_arm`). Each actuator sits in a holder component named `<J>_act`; the export uses that name to tag the actuator's bodies.

## 4. Parameters, and the conflict with sketch dimensions

The owner prefers sketch dimensions to named user parameters unless there is a very good reason. Decision 6 needs user parameters in the master, because Derive passes on favourite *parameters*.

**Recommendation:** keep user parameters to the values more than one design shares, and keep everything else as sketch dimensions in the one design that owns it. For the demo arm that is 33 master parameters:

| Parameter | Unit | Who reads it |
|---|---|---|
| `J<n>_act_z`, `J<n>_act_clock`, `J<n>_act_flip` (0 or 180) | mm, deg, deg | parent link, child link |
| `<type>_{mount,output}_{x,y,z,rx,ry,rz}` | mm, deg | actuator skeleton, links |

Joint origins are **not** master parameters. Only one link (the parent) and the top level use each one, and the agent computes the top level. Derive test 3 checks whether a starred *sketch dimension* passes through Derive too. If it does, the master itself can be a sketch, and the conflict mostly goes away.

## 5. Sync and export (agent only, no button)

1. **Plan**: three-way compare per master parameter: what the YAML says, what the agent last pushed (`sync_state.json`, committed beside the YAML), and what Fusion holds now.
2. **Write** only parameters Fusion still holds at the last-pushed value. A value changed by hand is a **conflict**: reported, never overwritten (decision 11). Conflicts clear when the YAML adopts the Fusion value or the owner says to overwrite.
3. **Frames** go into every agent-owned skeleton. **Placements**: link assemblies in Top at their global frames; `<J>_act` holders at their actuator frames, previews hidden.
4. **Get Latest, then save**, in that order: source first, consumers after (lesson from an earlier actuator trial).
5. **Export** each link assembly: STEP, STL (mm) and `massprops.json` (each visible body's mass, centre of mass and inertia, plus the actuator tag), and read its skeleton frames back. Links the owner owns (`human_links`) are exported only, never written.

## 6. URDF

- One URDF link per `L*`, one joint per `J*`. Origins come straight from the YAML, converted to m and rad. The axis is always `0 0 1`.
- **Mass**: the link's own bodies, plus each actuator it houses: Fusion's actuator bodies if the design has them, otherwise the catalog mass as a point mass, flagged as an estimate. A preview actuator never counts. Combined with the parallel-axis rule and checked for a physical inertia (the triangle inequality).
- **Meshes**: `meshes/<Lk>.stl`, link frame, scaled 0.001.
- **Armature (proposed)**: J_rotor × ratio², written as a `<transmission>` with `mechanicalReduction` and returned for simulators that take it (MuJoCo `armature`, Drake `rotor_inertia`). Makers often do not publish rotor inertia; then it is `null` and skipped.

## 7. YAML schema (`fusion-skeleton/0.1`)

```yaml
schema: fusion-skeleton/0.1
units: {length: mm, angle: deg, mass: kg, inertia: kg*mm^2}   # fixed; must be written out
name: arm3_demo
status: exploration            # exploration | baseline | locked
actuators:
  ACT50: {mass: 0.410, ratio: 19.5278, rotor_inertia: null,
          frames: {output: {xyz: [0, 0, 0.2]}, mount: {xyz: [0, 0, -49.3]}}}
links:  {L0: {name: base}, L1: {name: turret}}
joints:
  J1: {type: revolute, parent: L0, child: L1,
       origin: {xyz: [0, 0, 60], rpy: [0, 0, 0]},             # joint frame in the PARENT link
       limits: {lower: -170, upper: 170, effort: 5, velocity: 180},   # deg, N·m, deg/s
       actuator: {type: ACT50, offset: {z: -10, clock: 15, flip: false}, housed_in: parent}}
```

The loader reports every error at once. It checks: wrong or missing units, malformed IDs, unknown actuator types, offset keys other than `z`, `clock` and `flip`, a link with two parents, links that don't connect to the root, malformed vectors, and revolute joints without limits.

## 8. What exists now

| Piece | Path | State |
|---|---|---|
| Schema and loader | `skeleton/model.py` | done, tested |
| Transform maths, frame sets, master parameters, expressions | `skeleton/se3.py`, `skeleton/frames.py` | done, tested |
| Mass combination, URDF builder | `skeleton/massprops.py`, `skeleton/urdf.py` | done, tested on synthetic bodies |
| Three-way sync plan | `skeleton/sync_plan.py` | done, tested |
| Command line: `check`, `frames`, `params`, `plan`, `urdf` | `python -m skeleton` | done |
| Local add-in: HTTP on 127.0.0.1, token, main-thread hand-off | `fusion/addin/FusionSkeletonBridge/` | HTTP layer tested against a stub; most `ops.py` calls verified in Fusion 2707 (2026-12-15); `derive()`, `place_occurrences()` and the event hand-off **not yet proven** |
| Agent-side client, push and export | `fusion/client.py`, `fusion/sync.py` | tested against a fake bridge |
| Derive test | `fusion/derive_test/` | run 2026-12-15: parameters freeze at Derive creation, geometry follows |
| Mass-property calibration (does Fusion report inertia about the origin or the centre of mass? which sign for products?) | `fusion/checks/massprops_check.py` | run 2026-12-15: about the origin; products come back as tensor elements (fixed in `ops.py`) |
| Demo skeleton and picture | `examples/arm3.yaml`, `tools/render_frames.py` | done |

45 tests: `python3 -m pytest -q tests` (needs numpy and PyYAML; matplotlib only for the picture).

## 9. Open questions for the owner

1. **Parameters vs sketch dimensions (decision 6).** Recommended: user parameters only for the 33 shared values above, sketch dimensions everywhere else. Derive test 3 showed starred sketch dimensions do pass, but test 6 showed changed values do not flow to an existing Derive through the API. Until the UI Get Latest is checked, the agent writes shared values into each design itself. *Unblocks: building the Params design.*
2. **How frames look in Fusion.** Recommended for now: triad sketches (fixed 3D lines, read back by attribute). They suit the agent, but a human edits them by dragging, not by typing a dimension. Alternative: frames along link axes built from offset planes and dimensioned sketches (editable by number), with triads only for skewed frames. *Unblocks: human takeover feeling native.*
3. **Is the actuator offset only slide, clocking and flip?** The requirement that the actuator frame need not follow the joint frame is read here as: the actuator can slide along and turn about the joint axis, but its output stays on it. An off-axis actuator (belt, linkage) would need a transmission model. *Unblocks: the schema.*

<details><summary>Smaller ones</summary>

- Decision 11 (flag, don't overwrite): confirm. It is already built this way.
- Decision 9a (armature): confirm. Rotor inertia often comes from a measurement or the maker.
- Should `housed_in: child` (the actuator rides on the distal link) be allowed? It is supported, with `parent` as the default.
- The robot this starts on (the 3-axis demo is a stand-in).
</details>

## 10. Next steps

1. Check whether the UI Get Latest button refreshes derived parameters (the API does not). Decide decision 6 from that.
2. Install the add-in on the Mac (Utilities › Add-Ins › +, pick `fusion/addin/FusionSkeletonBridge`), then `python3 -c "from client import Bridge; print(Bridge().ping())"` from `fusion/`.
3. Build the demo arm's Params, Top and one link (L1) end to end. Push, change `J2_act_z`, push again, change it by hand in Fusion, and confirm the conflict is flagged. Then export and build the URDF.
