# Gearboxes and reducers sweep brief (library part)

Goal: Build a sourced robotics gearbox library covering planetary, harmonic (strain-wave), cycloidal/RV, compound planetary, and right-angle reducers so engineers can compare efficiency vs. ratio, peak torque vs. outer diameter, and backdrive vs. forward drive efficiency. Real, sourced catalog numbers beat raw volume.

Rules for every library: `libraries/common/prompts/sweep_rules.md` (read it first). Record format: `libraries/gearboxes/SCHEMA.md`; spaces: `libraries/gearboxes/COVERAGE.md`; already ingested: `libraries/gearboxes/data/registry.json`.

This library's notes:
- One record per distinct ratio / frame size / stage variant that changes a number (distinct names, e.g. `PLE060-010`, `CSF-17-100-2XH`).
- Always tag `packaging` (`component_set`, `housed_unit`, `gearhead`) and `stages` (1, 2, 3) so bare gearsets are never confused with housed units.
- Distinguish `T_rated_Nm` (continuous S1), `T_peak_Nm` (repeatable acceleration / start-stop peak), and `T_max_Nm` (emergency-stop / momentary limit).
- File `backdrive_efficiency_pct` and `T_backdrive_Nm` whenever published (do not compute or guess from forward efficiency; leave `null` if unpublished).
- Convert `mass_g` or `J_in_kgcm2` only if you prefer SI, or file `mass_g` / `J_in_kgcm2` as published and let `build_gearboxes.py` convert with provenance.
