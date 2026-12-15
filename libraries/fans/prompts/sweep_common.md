# Cooling fans and blowers sweep brief (library part)

Goal: pick a fan for a robot's electronics or motors by how much air a frame size moves and how loud it is. A fan
with frame size, voltage, noise and max airflow (L1) beats three fans with half of them; a P-Q curve (L2) beats a
fourth fan.

Rules for every library: `libraries/common/prompts/sweep_rules.md` (read it first). Record format:
`libraries/fans/SCHEMA.md`; spaces: `libraries/fans/COVERAGE.md`; already ingested:
`libraries/fans/data/registry.json`.

This library's notes:
- One record per variant that changes a number (speed code, voltage, bearing).
- Makers publish a range table in the datasheet or catalogue PDF: take the whole table, one record per row.
- Airflow in CFM and pressure in inches of water: file them as `airflow_max_cfm` / `pressure_max_inH2O`; the builder converts.
- Noise is in dB(A), usually at 1 m; write the distance in notes when it is stated.
- The P-Q curve is a chart in the datasheet: read 4 to 6 points (free air, shut-off and between); flag `from_drawing:pq_curve`.
- Distributor parametric tables (Digi-Key, Mouser) give L1 for hundreds of fans at once; cite the row and the maker's datasheet.
- Tag every seller as `maker` or `reseller`; for a reseller give the `maker` it names.
