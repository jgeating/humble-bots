---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - skills/magnetic-fea/SKILL.md
  - ParaView set-up, 2026-11-14
  - signal extraction fixes, 2026-11-28
---

# Electromagnetics: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Anti-periodic phase only flips the first pair

**Symptom:** wrong field on a half-machine sector with odd pole shift.
**Cause:** in ngsolve `Periodic(fes, phase=[-1])` applies −1 to the first identification only; the rest default to +1. Boolean cuts can also reverse face orientation.
**Workaround:** `IdentificationType.PERIODIC` on every `Identify`, `phase=[-1] * n_identifications`, assert the boundary residual < 1e-10. ([skill](../../skills/magnetic-fea/SKILL.md))

## ngsolve VTK export looks like fog in ParaView

**Symptom:** translucent solids render as a cloud.
**Cause:** the export gives every element its own corner points.
**Workaround:** Threshold by `region`, then `CleantoGrid` (that spelling), before display.

## Mirrored copies of a sector

**Symptom:** vector components wrong on reconstructed sectors.
**Cause:** a plain mirror is only valid for scalar invariants.
**Workaround:** mirror copies for |B| only; rebuild vectors with the symmetry sign flip.

## pvpython is not the solver venv

**Symptom:** import errors in ParaView scripts.
**Cause:** ParaView ships its own Python.
**Workaround:** run ParaView scripts with ParaView's `pvpython`; read solver output from files, don't import solver code.

## Vector potential is gauge-noisy

**Symptom:** flux linkage, back-EMF or rotor-angle signals taken from A values jitter or drift between positions and meshes.
**Cause:** A is only fixed up to a gauge; in 3-D (and with loose boundary conditions) its point values carry noise that B = curl A does not.
**Workaround:** take every signal from B: flux through a coil or surface as ∫ curl A · n dS (or ∮ A · dl around a closed loop, which is the same thing and gauge-free). Never sample raw A.
