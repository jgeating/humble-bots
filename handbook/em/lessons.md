---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - owner feedback 2026-11-08 to 2026-11-28
  - 3-D nonlinear solve timings, 2026-11-22
---

# Electromagnetics: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-11-28 **A comparison put a commercial reference motor beside a superseded design** → compare against the current design only; OD and length on every picture. ([method](methods/operating-point-report.md))
- 2026-11-27 **One reference stack length hid that the longer kit matched our length** → compare every stack length in the frame, with FoMs and inertia.
- 2026-11-22 **Splitting a 3-D ngsolve sweep into more parallel jobs bought nothing** (~6-7 min per rotor position on a 12-core laptop whatever the job × thread split) → don't restart a sweep to change the split; memory (~17-18 GB per fine or order-3 mesh) limits how many run together. Budget positions × 6.5 min, then run it on the workstation.
- 2026-11-17 **Interactive ParaView was clunky for the owner** → render stills and slider frame sequences headless with `pvpython`; GUI last.
- 2026-11-13 **Home-made WebGL field viewers underwhelmed** (no sections, thresholds, transparency) → export the full VTU with B vector, |B|, region ids, shear stress, plus a ready state file; no synthetic field math in any viewer.
- 2026-11-11 **Designs of different radii could not be compared on torque** → track average air-gap shear stress over the active annulus.
- 2026-11-08 **Peak torque alone hid kilowatts of copper loss** → every operating point shows watts dissipated.
