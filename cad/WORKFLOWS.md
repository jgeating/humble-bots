# Agentic CAD workflows

The method in [`METHOD.md`](METHOD.md), drawn as workflows. The interactive companion is [`workflows.html`](workflows.html) (dark, hover tooltips, an approval checklist for the open questions).

Status: **exploration**. The owner answered the ten open questions on 2026-12-15 ([`METHOD.md` §10](METHOD.md#10-owner-decisions-and-open-questions)); test assemblies in Fusion come next.

## The shared surface

One skeleton per product. It holds sketches, planes and frames, and no bodies. Every part is its own document: it derives the skeleton once and builds from it. The assembly places every part at the common origin. Each part records who owns it.

```mermaid
flowchart LR
  O([Owner]) -- "edits, reviews" --> S
  A([CAD agent]) -- "writes, keeps constrained" --> S
  S["Skeleton<br/>sketches · planes · frames<br/>no bodies"]
  S -- Derive --> P1["Housing<br/>agent-fusion"]
  S -- Derive --> P2["Output<br/>human"]
  S -- Derive --> P3["Gear stage<br/>agent-python"]
  S -- Derive --> P4["Fasteners<br/>agent-fusion"]
  B["Bought part<br/>maker STEP, own origin"]
  P1 & P2 & P3 & P4 & B --> T["Top assembly<br/>common origin, skeleton hidden"]
```

## 1. The build loop

| Step | Who | What happens | Gate |
|---|---|---|---|
| Brief | Owner | A sketch, a layout doc or a voice note: what to build and which interfaces are fixed | — |
| Skeleton taste | Agent | One layout sketch, fully constrained, dimensions hidden. A real screenshot. | Owner says go |
| Skeleton | Agent | Components sketch, then interfaces sketch, then one bolt-pattern sketch per mounting face | Owner reviews it in Fusion |
| Parts to 80 % | Agent | One document per part, one Derive each. Real screws, real holes. Vendor interfaces exact. | — |
| Review | Reviewers | Clearance critic and DFM reviewer: facts, severity, confidence, and a rerunnable check | — |
| Triage and fix | Agent | Rank by impact × effort, fix, rerun the checks, close | Reviewer's rerun agrees |
| Show | Agent | Real Fusion screenshots in the standard view; "saved, ready to open" | Owner approves |
| 80 → 100 % | Owner | Redraw any part from the skeleton (owner `human`), or ask for an empty derived part | — |
| CAM | Agent, then owner | Derived CAM document, checked posts; the owner runs the machine | Owner approves the CAD first |

```mermaid
flowchart LR
  brief[Brief] --> taste[Skeleton taste] -->|go| skel[Skeleton] --> parts[Parts to 80%] --> rev[Reviewers]
  rev --> tri[Triage + fix] -->|rerun agrees| show[Screenshots] -->|approve| own[Owner 80→100%] --> cam[CAM]
  tri -->|rerun fails| tri
```

## 2. Two scales, one method

| | Part skeleton | Robot skeleton |
|---|---|---|
| Truth | the Fusion skeleton sketch; a script model checks against it | one YAML file (links, joints, actuators) |
| Origin | one common origin (actuator: output face, z = output axis) | each link at its proximal joint; the top level is global |
| Values | sketch dimensions; parameters only if shared | actuator offsets and interface frames as shared parameters |
| Built by | the agent, in Fusion | the agent, writing frames and parameters into Fusion from the YAML |
| Feeds | parts, the assembly, reviewers, CAM | link designs, mass properties, meshes, URDF |

```mermaid
flowchart LR
  Y[skeleton.yaml] --> F[frames + offsets] --> FX[Fusion skeletons<br/>top · links · actuators]
  FX --> X[export: STEP, STL, mass] --> U[URDF]
  FX -. "hand edit = conflict, never overwritten" .-> Y
```

## 3. Update cascade

```mermaid
flowchart LR
  e[Edit skeleton] --> s1[Save skeleton] --> g[Top assembly: Get Latest] --> s2[Save top assembly]
  s2 --> c[Every updated part saves with it]
```

- Derive reads the **saved** source. Always save the source first.
- Edit in place. Never delete and redraw a sketch that something derives from.
- **Known gap (tested 2026-12-15):** derived *geometry* follows the source, but derived *parameter values* freeze when the Derive is made. The agent writes shared values into each design for now, as an interim crutch; the goal is Derive carrying everything.
- **Robot scale, three-way compare per value:** the YAML, the value last pushed, and what Fusion holds now. The agent writes a value only where Fusion still holds the last pushed one. Anything else is a hand edit, and it is flagged as a conflict.

## 4. Ownership

```mermaid
stateDiagram-v2
  [*] --> agent_python: imported from a script model
  [*] --> agent_fusion: built in Fusion by the agent
  agent_python --> agent_fusion: agent re-CADs natively
  agent_python --> human: owner redraws from the skeleton
  agent_fusion --> human: owner redraws from the skeleton
  human --> [*]: agent exports only
```

The attribute is `cad/owner` on each part's root component. Nobody builds on a body they don't own. A part that is taken over moves to `archived/`.

## 5. Review loop

```mermaid
flowchart LR
  m[Model saved] --> cc[cad-clearance-critic]
  m --> dfm[cad-dfm-review]
  cc & dfm --> f["Findings<br/>value · rule · parts · severity · confidence · check"]
  f --> t["Agent triage<br/>impact × effort"] --> fix[Fix] --> rr[Rerun checks]
  rr -->|agrees| close[Closed]
  rr -->|still failing| t
```

Reviewers never rank, fix or edit. A finding the agent leaves as it is gets its reason logged.

## 6. CAM

```mermaid
flowchart LR
  ok[CAD approved] --> d[CAM doc derives the assembly] --> mp["Machine profile<br/>spindle max · post · tools · clamps"]
  mp --> ops[Setups + operations] --> chk["Checks<br/>contour side · rpm + coolant · scratch post"]
  chk --> post[Owner posts + runs] --> learn[Lessons into the gotchas]
```

## 7. Session start (`cad-start`)

1. Load the method: AGENT, METHOD, the gotchas.
2. Find the stream: the project's `cad/PROJECTS.md`, its handoff, its decision log.
3. Check for parallel sessions and running jobs.
4. Check Fusion: the local MCP, or the cloud MCP on the workstation.
5. Read the owner attribute of everything you will touch.
6. Agree the mode: lockstep or autonomous.
7. Work. Then update the status, the `PROJECTS.md` row and the gotchas.

## 8. For approval

Answered 2026-12-15: seven defaults approved, and three set as directions with details open (Derive carries everything eventually; Fusion and YAML both truths with sync both ways; actuators as two standard component skeletons, coincident and only clocked). See [`METHOD.md` §10](METHOD.md#10-owner-decisions-and-open-questions).
