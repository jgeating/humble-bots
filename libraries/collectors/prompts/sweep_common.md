# robot data collection devices sweep brief (library part)

Goal: compare devices for collecting robot training data (what they record, how fast, what they cost, open or not) and see which gripper, arm and actuators each one goes with. Real, sourced numbers beat volume.

Rules for every library: `libraries/common/prompts/sweep_rules.md` (read it first). Record format:
`libraries/collectors/SCHEMA.md`; spaces: `libraries/collectors/COVERAGE.md`; already ingested:
`libraries/collectors/data/registry.json`.

This library's notes:
- One record per variant that changes a number.
- An open design with a bill of materials: `price_route` `diy`, `price_usd` the published BOM total.
- `dof_captured`: what the device records (a 6-joint leader arm with a gripper trigger is 7).
- Fill `related` for the gripper the rig carries or mirrors, the arm it drives, and the actuators or servos a leader arm is built from, each with the source that says so.
