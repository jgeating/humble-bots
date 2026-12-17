---
owner: cad-architect
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-27 to 2026-12-16, tools/cad/, skills/screw-modeling/, agents/subagents/cad-*.md]
---

# CAD

Agentic CAD: Fusion, Onshape and FeatureScript, build123d; skeleton method, fasteners, review.

## Best current method

1. **One parametric truth, top down.** A skeleton (frames, envelopes, global variables) drives derived parts; never two places that set the same dimension ([top-down modeling](../../tools/cad/workflows/top_down_modeling.md)).
2. **Agent-built geometry defaults to code** (build123d, or FeatureScript in the browser): it costs no CAD API calls. REST API calls come from a small yearly pool: default zero, spend only with the owner's go and a ledger line.
3. **Model real parts.** Every screw, insert and hole as made: drive, helical thread, tap drill, 118° point, engagement check ([screw-modeling](../../skills/screw-modeling/SKILL.md)).
4. **Design for the shop while modelling.** Inside corners of pockets get a radius a real cutter makes at a sane length-to-diameter; walls ≥ 0.80 mm (≥ 1.50 structural); 2-op 3-axis where possible ([CNC readiness](../../tools/cad/readiness_assessments/dfm_cnc.md)).
5. **One owner per interface.** Geometry another stream owns is never set or derived here: send it measured facts and a proposal, model what comes back ([interface changes](methods/interface-change.md)).
6. **Blind critics, two lenses.** A DFM reviewer and a clearance critic, each a fresh context, report facts with severity and a re-runnable check; only the architect edits ([DFM](../../agents/subagents/cad-dfm-review.md), [clearance](../../agents/subagents/cad-clearance-critic.md)).
7. **Hand over a tidy model.** Meaningful order, planes and sketches hidden, numbered names, one screenshot ([handover hygiene](methods/handover-hygiene.md)).
8. **Show every version.** Build, judge it yourself, snapshot, publish to the 3-D viewer; check in per meaningful unit, not per feature, once the design direction is settled.

## Methods

- [Handover hygiene](methods/handover-hygiene.md): order, visibility, names, browser tabs before the owner looks.
- [Interface change across streams](methods/interface-change.md): changing geometry another session owns.

Also: [lessons](lessons.md), [gotchas](gotchas.md).

## Where this knowledge lives today

To be folded in here during the harvest:

- [`tools/cad/README.md`](../../tools/cad/README.md)
- [`tools/cad/tools/featurescript/cheatsheet.md`](../../tools/cad/tools/featurescript/cheatsheet.md)
- [`tools/cad/workflows/top_down_modeling.md`](../../tools/cad/workflows/top_down_modeling.md)
- [`tools/cad/readiness_assessments/dfm_cnc.md`](../../tools/cad/readiness_assessments/dfm_cnc.md)
- [`skills/screw-modeling/SKILL.md`](../../skills/screw-modeling/SKILL.md)
- [`agents/subagents/cad-dfm-review.md`](../../agents/subagents/cad-dfm-review.md)
- [`agents/subagents/cad-clearance-critic.md`](../../agents/subagents/cad-clearance-critic.md)
