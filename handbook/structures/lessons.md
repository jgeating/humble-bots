---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - owner feedback 2026-11-27 to 2026-12-07
---

# Structural analysis: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-07 **Rigid backlash pre-close moved gaps and holes but not the gear mesh and cam**, so the solved ratio and the loads came out low → export the posed bodies, then solve; always compare solved ratio with the design ratio. ([method](methods/assembly-contact-fea.md))
- 2026-12-07 **Bonded countersunk heads modelled on a flat gave wrong head loads** → bond on the cone. ([method](methods/assembly-contact-fea.md))
- 2026-12-05 **Gear ratio from input-lever bookkeeping drifted several % from the design ratio** → report ratios and loads from output torque.
- 2026-12-04 **Faceted CAD gear contact was noisy and slow** → analytic tooth geometry with a frozen high-order surface space for contact.
- 2026-12-04 **A ~4 h full-mesh iteration was "not sustainable"** (owner) → fast lane (coarse, order 1) for every iteration, fine mesh for the final only.
- 2026-11-27 **A first campaign launched at full size burned 12 h+ on unchecked assumptions** → first runs take minutes, the owner checks BCs, mesh refinement is a later step.
