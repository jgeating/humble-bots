---
owner: thermals
status: working
last_reviewed: 2026-12-16
sources:
  - owner feedback 2026-11-30 and 2026-12-16
  - quiet-cooling skill, 2026-12-16
---

# Thermal and airflow: lessons

Newest first. One line each: date, what happened, the fix, source link.

- 2026-12-16 **Air wrapping round a motor in narrow curved passages cooled 1.35-1.7× better than the straight-duct formula** (Re 340-900) → the hand model is on the safe side there; use CFD only where it would change a choice. ([method](methods/cfd-first-case.md))
- 2026-12-16 **Thermal results kept coming back to the owner as decisions** after he had already accepted the limits → track the agreed numbers, say how much they moved, no pass/fail questions unless he asks.
- 2026-12-16 **Longer links raised holding heat 2.7×** (heat goes as torque squared) → ask how fixed the geometry is before sizing air; offer a gravity-compensating spring.
- 2026-12-16 **12 mm fins instead of 8 were worth 16 dB** at the same temperature → sweep fins before choosing a fan.
- 2026-12-16 **A soft-mounted fan with a 3 mm gap round it recirculated nearly half its air** → seal with a thin soft lip.
- 2026-12-16 **A second fan in series bought only 9-15 % more air at equal loudness** → series fans for headroom or redundancy, never in place of fins.
- 2026-11-30 **Margin debates on a part at its peak rating stalled first-order sizing** → state the number, queue a thermal check, keep going.
