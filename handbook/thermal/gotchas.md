---
owner: thermals
status: working
last_reviewed: 2026-12-16
sources:
  - quiet-cooling skill, 2026-12-16
---

# Thermal and airflow: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Hollow mesh, no error

**Symptom:** the thermal or CFD result ignores the air or the solid.
**Cause:** netgen can return a surface with nothing inside and raise no error.
**Workaround:** check meshed volume against CAD volume before reading any result.

## Fan into a closed cup

**Symptom:** a big fan, little cooling (about 0.3-0.5 W/K for an 80 mm fan).
**Cause:** the air has no way out, so the fan mostly stirs.
**Workaround:** give the air an exit; design the duct before the fan.

## Phase resistance ambiguity

**Symptom:** copper loss off by a factor of two.
**Cause:** datasheet "phase resistance" may be per phase or terminal to terminal.
**Workaround:** compare with a motor of known resistance in the same frame (torque per root watt); carry a high case.

## Solid rubber fan mounts

**Symptom:** fan buzz transmits anyway.
**Cause:** solid pads in a few-mm gap are many times too stiff and put the resonance in the fan's speed range.
**Workaround:** bending legs or bellows; slack, thin wires; set a minimum fan speed above resonance.

## Maker's fan noise is in open air

**Symptom:** the fan is louder than its datasheet.
**Cause:** a fan choked behind a crowded inlet runs louder.
**Workaround:** add 3-8 dB, never quote below about 12 dBA, keep half a fan diameter of clear inlet.
