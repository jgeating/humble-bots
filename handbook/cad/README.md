---
owner: cad-architect
status: working
last_reviewed: 2026-12-18
sources: [owner feedback 2026-11-27 to 2026-12-16, cad/METHOD.md, cad/METHOD_TRADE.md, cad/AGENT.md, cad/dfm/RULES.md, tools/cad/, skills/screw-modeling/, cad/agents/cad-*.md]
---

# CAD

Agentic CAD: Fusion, Onshape and FeatureScript, build123d; skeleton method, fasteners, review, CAM.

## Best current method

1. **Skeleton first, one parametric truth.** A skeleton of sketches, planes and frames only (no solids) is the shared surface; one origin per rigid assembly; one document per part with one Derive of the skeleton; values live in sketch dimensions, not a parameter table ([`cad/METHOD.md`](../../cad/METHOD.md) §1-4).
2. **Every part has one owner** (`agent-python`, `agent-fusion`, `human`), recorded on the part. The agent gets parts to about 80 %; the owner finishes or redraws. Nobody builds on someone else's part ([METHOD §6](../../cad/METHOD.md#6-ownership)).
3. **Agent parts regenerate, never patch.** After a skeleton edit: fresh Derive plus the part's recipe, then each assembly re-inserted bottom up, then extents, interference and a picture. Owner parts update with Get Latest in the UI ([METHOD §5](../../cad/METHOD.md#5-update-workflow)).
4. **Pick the build route by the trade, and spend zero API calls.** In Onshape the lead is a hybrid: native skeleton and assembly, raw parts from one pasted FeatureScript that reads the skeleton; build123d for local geometry and clearance checks ([`METHOD_TRADE.md`](../../cad/METHOD_TRADE.md), exploration). Drive Onshape through the browser; REST/MCP calls come from a small yearly pool, default zero, spend only with the owner's go and a ledger line.
5. **Model real parts.** Bought parts from the maker's STEP or drawing, outside exact; every screw, insert and hole as made: drive, helical thread, tap drill, 118° point, engagement check ([screw-modeling](../../skills/screw-modeling/SKILL.md)).
6. **Design for the shop while modelling.** Tool reach L ≤ 3 D, cutter-radius inside corners, walls ≥ 0.80 mm (≥ 1.50 structural), 2-op 3-axis where possible; run the one-minute checklist and `draw_check.py` ([`cad/dfm/`](../../cad/dfm/RULES.md)).
7. **One owner per interface.** Geometry another stream owns is never set or derived here: send measured facts and a proposal, model what comes back ([interface changes](methods/interface-change.md)).
8. **Blind critics, two lenses.** A DFM reviewer and a clearance critic, each a fresh context, report facts with severity and a re-runnable check; only the architect edits and triages ([DFM](../../cad/agents/cad-dfm-review.md), [clearance](../../cad/agents/cad-clearance-critic.md)).
9. **Show the real model.** Real CAD screenshots in the standard view (axis horizontal, motor left, output right, section, parallel projection), tidy tree ([handover hygiene](methods/handover-hygiene.md)); say when a state is saved and ready to open. Script-built geometry: judge it yourself, then show every version in [cadview](../../tools/viewer/README.md); check in per meaningful unit, not per feature, once the direction is settled.
10. **Structure that earns its mass.** Fix the tool directions first (default: two setups along the bolt-install direction), then put material on the load lines: wide wheelbase at each interface, a bolt under every wall, ribs that end on something, depth before lightening, cutter-sized fillets, one clean outline outside (rounds that read, no bolt-on lumps). Print section numbers beside every candidate and let the owner rate them ([structural-brackets](../../skills/structural-brackets/SKILL.md)).
11. **A blind DFM pass on every new part before it is called done.** Clash-clean is not makeable: a fresh reviewer finds the 0.02 mm walls and the unreachable slots ([DFM](../../cad/agents/cad-dfm-review.md)).
12. **CAM only after the owner approves the CAD;** scratch-post every job; the owner runs the machine ([`cad/AGENT.md`](../../cad/AGENT.md) §5).

## Methods

- [Handover hygiene](methods/handover-hygiene.md): order, visibility, names, browser tabs before the owner looks.
- [Interface change across streams](methods/interface-change.md): changing geometry another session owns.
- [Joint frames vs actuator frames](methods/joint-vs-actuator-frames.md)

Also: [lessons](lessons.md), [gotchas](gotchas.md) (general CAD and build123d traps; tool-specific traps live in the gotcha files below).

## Reference docs

**Method and role** (in [`cad/`](../../cad/README.md))

- [`cad/WORKFLOWS.md`](../../cad/WORKFLOWS.md) · [`workflows.html`](../../cad/workflows.html): the whole method as diagrams. Read first, or to explain it to the owner.
- [`cad/METHOD.md`](../../cad/METHOD.md): the rules (frames, sketch-first, document structure, update cascade, ownership, vendor interfaces, quality bar, review) and the owner's answers to open questions. Read before any skeleton or part work.
- [`cad/AGENT.md`](../../cad/AGENT.md): the CAD agent's role, rules, Fusion MCP setup (local and cloud), CAM, where private project CAD is indexed. Read when setting up or taking the role.
- [`cad/skills/cad-start/SKILL.md`](../../cad/skills/cad-start/SKILL.md): the checklist every CAD session starts with.
- [`cad/METHOD_TRADE.md`](../../cad/METHOD_TRADE.md): running trade of native vs pasted FeatureScript vs build123d in Onshape, timed. Read before choosing how to build a part.
- [`cad/fusion-skeleton/`](../../cad/fusion-skeleton/README.md) ([SPEC](../../cad/fusion-skeleton/SPEC.md)): robot skeleton as one YAML → Fusion frames, export, URDF. Read for robot-scale work.
- [`tools/viewer/README.md`](../../tools/viewer/README.md) (cadview; [agent notes](../../tools/viewer/AGENTS.md), [`.cvz` format](../../tools/viewer/FORMAT.md)): live 3-D view of build123d work while you write it, versions to flip through, embeddable models, hatched to-scale snapshots to sketch on. Use it to show every version of script-built geometry. Its keys are Onshape's defaults wherever Onshape has one, so it doubles as Onshape practice; new keys follow the rule in its agent notes. The owner sketches back in its sketch mode (Shift+S: a pen over the view, kept for good and read back in mm by `python -m cadview pad`); there is no separate sketchpad any more. A viewer change is checked where it is used, not only on 127.0.0.1: `npm run check` drives real Chrome through two foreign frames, a 2560 px screen and sketching with the server out of reach (2026-12-18, after sketch mode broke on the lab while every local check passed).

**Traps**

- [`cad/FUSION_GOTCHAS.md`](../../cad/FUSION_GOTCHAS.md): Fusion API, Derive, cloud MCP, CAM and STEP traps. Skim headings before scripting Fusion; add new ones the same day.
- [`cad/ONSHAPE_GOTCHAS.md`](../../cad/ONSHAPE_GOTCHAS.md): zero-call browser setup, Part Studio UI, skeleton → link → assembly, pasted FeatureScript traps. Read before driving Onshape.

**Review and DFM**

- [`cad/dfm/RULES.md`](../../cad/dfm/RULES.md) and [`CHECKLIST.md`](../../cad/dfm/CHECKLIST.md): 3-axis milling rules with ideal and hard limits; one-minute part check; `tools/draw_check.py`. Read while designing a milled part.
- [`cad/agents/cad-dfm-review.md`](../../cad/agents/cad-dfm-review.md), [`cad-clearance-critic.md`](../../cad/agents/cad-clearance-critic.md): the two reviewer subagents. Link them into a project's `.claude/agents/`.
- [`tools/cad/readiness_assessments/`](../../tools/cad/readiness_assessments/): generic scorecards for CNC, injection moulding, DFA and release gates. Use for a release review; the milling numbers in `cad/dfm/` win where they differ.
- [`skills/screw-modeling/SKILL.md`](../../skills/screw-modeling/SKILL.md): real screws and real holes. Load whenever a model has a fastener.

**Onshape tooling and learning** (in [`tools/cad/`](../../tools/cad/README.md))

- [`tools/cad/README.md`](../../tools/cad/README.md): Onshape workspace: FeatureScript MCP, local API client with a spend lock, community MCP servers. Read before any API use (it never runs without explicit spend approval).
- [`tools/cad/tools/featurescript/cheatsheet.md`](../../tools/cad/tools/featurescript/cheatsheet.md): FeatureScript language quick reference. Keep open while writing a feature.
- [`tools/cad/workflows/`](../../tools/cad/workflows/): Onshape guides for [top-down modelling](../../tools/cad/workflows/top_down_modeling.md), [configurations and variables](../../tools/cad/workflows/configurations_and_variables.md), [sheet metal](../../tools/cad/workflows/sheet_metal.md), [surfacing](../../tools/cad/workflows/surfacing_and_continuity.md). Read when you first use that feature set.
- [`tools/cad/learning/curriculum.md`](../../tools/cad/learning/curriculum.md): a six-level Onshape learning track. For a new agent or person learning Onshape.
- [`tools/cad/settings/README.md`](../../tools/cad/settings/README.md): company settings, materials, drawing templates. Read when setting up a new Onshape account.
- [`tools/cad/industry_pulse/`](../../tools/cad/industry_pulse/changelog_tracker.md): Onshape release tracker and community FeatureScripts. Check before building a feature someone may have published.
- Onshape skills: [`onshape-modeling-workflows`](../../skills/onshape-modeling-workflows/SKILL.md), [`onshape-featurescript`](../../skills/onshape-featurescript/SKILL.md), [`onshape-api-tools`](../../skills/onshape-api-tools/SKILL.md), [`onshape-design-readiness`](../../skills/onshape-design-readiness/SKILL.md).
- [`skills/sketch-geometry/SKILL.md`](../../skills/sketch-geometry/SKILL.md): building 2-D outlines the way a CAD sketch is built.
