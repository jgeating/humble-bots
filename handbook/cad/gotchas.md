---
owner: cad-architect
status: working
last_reviewed: 2026-12-16
sources: [skills/screw-modeling/SKILL.md, owner feedback 2026-12-15]
---

# CAD: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Two Open CASCADE builds in one process

**Symptom:** segfault when a script imports build123d/OCP and netgen/ngsolve together.
**Cause:** each ships its own Open CASCADE.
**Workaround:** run geometry and meshing/solving in separate processes; hand over STEP or BREP files. ([screw-modeling](../../skills/screw-modeling/SKILL.md))

## Helical thread booleans come back empty

**Symptom:** fusing a swept thread to a core, or clashing screw against tapped part, returns nothing or an invalid solid.
**Cause:** the boolean meets the helical ridge surface.
**Workaround:** build the core longer than the ridge, fuse, trim with a cylinder; check `is_valid` and one solid; compute thread engagement from the stack, not from the clash. ([screw-modeling](../../skills/screw-modeling/SKILL.md))

## Countersink sized from the catalogue head diameter

**Symptom:** a flat-head screw sits proud by about 0.2 mm.
**Cause:** the real head has a rounded rim, smaller than the theoretical cone diameter.
**Workaround:** size the countersink from the theoretical head diameter (ISO 15065) plus 2 × the wanted recess.

## Creation order leaks into the tree

**Symptom:** the owner opens the document and finds L2 above L0, MC 2 above MC 1, folders scattered.
**Cause:** CAD tools list in creation order by default.
**Workaround:** reorder right after creating; zero-padded or numbered names (L0, L1; J1…Jn) so sorting matches. ([handover hygiene](methods/handover-hygiene.md))
