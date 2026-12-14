# Manual hunt: fill joint-level facts from maker manuals

Ranked gaps: `python3 libraries/arms/manual_gaps.py` (writes `reviews/manual_gaps.md`).

1. **Pick a family nobody else holds** (your item names them).
2. **Find the maker's manual or full datasheet.** Official PDF first; mirrors are secondary: flag `secondary_source:<where>`.
3. **File per existing row** with its exact `vendor`, `name` and `id` from `data/registry.json`; a new `id` makes a duplicate.
4. **Fields, copied as published; unknown = null:** `joints[]` ranges, speeds, rated/peak torque (`torque_basis`),
   gear type and ratio, the actuator part inside (`actuator`, `actuator_vendor`, `actuator_id` if in the actuator
   registry), `mass_kg`, `power_W`, `ip_rating`, `repeatability_mm`, `tcp_speed_max_mps`.
5. **Disagreements are not averaged.** File the sheet's value; the builder flags `conflict:<field>`.
6. **Every drop carries a `coverage` list** with an honest `saturated` verdict.
