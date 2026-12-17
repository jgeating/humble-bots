---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - owner feedback 2026-11-27 to 2026-12-07 (assembly FEA iterations)
  - docs/EXTENDED_ENGINEERING_WORKFLOWS.md
---

# Structural analysis

Stiffness and strength: FEA, mesh studies and GCI, contact, topology optimisation.

## Best current method

1. **One geometry truth.** Mesh from the parametric model (analytical B-rep), never a hand-edited copy; DRC asserts on import (walls ≥ 0.80 mm, ≥ 1.50 mm structural).
2. **Closed form first.** Hand calc or a benchmark with a known answer (Hertz line contact: [B-002](../../benchmarks/briefs/B-002_hertz_line_contact.md)) before the FEA, so the FEA has a number to hit.
3. **Fast lane first, minutes not hours.** Coarse mesh, order 1, the load cases that matter (preload, rated, peak). The owner sees boundary conditions and the first picture before anything is refined. Overnight is the ceiling for any first run.
4. **Heavy solves on the workstation** through `sim submit`, never on the laptop ([compute](../compute/README.md)). Queue the fine twin on the hi-fi lane.
5. **Contact that matters is modelled analytically.** Gear teeth, cams, pins: exact contact geometry, not faceted CAD; backlash closed deliberately and the closing recorded.
6. **Check the mesh before the answer.** Every body present, volume matches CAD, no silently dropped slivers ([gotchas](gotchas.md)).
7. **Mesh study with GCI** before any number is claimed at T3 or better; the fast-lane number stays labelled coarse until then.
8. **Persist every solved field** (VTU + `MANIFEST.json` with SHA-256 of params and code, solver versions, residuals). Render static slice PNGs headless; an independent critic looks at the pictures, not only the tables.
9. **Report findings to CAD as facts + severity + confidence**, not as redesigns.

## Methods

- [Assembly contact FEA, fast lane](methods/assembly-contact-fea.md)

## Where this knowledge lives today

To be folded in here during the harvest:

- [`benchmarks/briefs/B-002_hertz_line_contact.md`](../../benchmarks/briefs/B-002_hertz_line_contact.md)
- [`docs/EXTENDED_ENGINEERING_WORKFLOWS.md`](../../docs/EXTENDED_ENGINEERING_WORKFLOWS.md)
