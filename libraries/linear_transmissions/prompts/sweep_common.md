# Linear transmissions sweep brief (library part)

Goal: Build a sourced library of rotary-to-linear screw transmissions—ballscrews, planetary/inverted roller screws, and only >60%-efficiency leadscrews—so robotics designers can compare dynamic/static axial load, nut compactness, axial stiffness, lead/force gain, and forward vs. backdrive efficiency. Real catalog numbers with sources beat raw count.

Rules for every library: `libraries/common/prompts/sweep_rules.md` (read it first). Record format: `libraries/linear_transmissions/SCHEMA.md`; spaces: `libraries/linear_transmissions/COVERAGE.md`; already ingested: `libraries/linear_transmissions/data/registry.json`.

This library's notes:
- **Hard filter:** Do NOT sweep or file standard low-efficiency trapezoidal/ACME leadscrews. A leadscrew record is accepted ONLY when the maker publishes `efficiency_pct > 60` (`build_linear_transmissions.py` rejects any leadscrew without `efficiency_pct > 60`).
- Prioritize miniature and robotics-relevant ballscrews (`screw_d_mm` 4–32 mm) and planetary/inverted roller screws across all sizes.
- Always file `screw_d_mm`, `lead_mm`, `nut_od_mm`, `Ca_kN`, `C0a_kN`, and `nut_L_mm`; add `efficiency_pct`, `backdrive_efficiency_pct`, `stiffness_N_um`, and `mass_nut_kg` whenever published.
- Keep nut vs. assembly price units explicit in `price_unit` (`per_nut`, `nut_plus_shaft`, `per_assembly`).
