# robot grippers sweep brief (library part)

Goal: compare grippers and hands for research arms and humanoids on stroke, grip force, mass and price, and see which arms and data collection rigs each one goes with. Real, sourced numbers beat volume.

Rules for every library: `libraries/common/prompts/sweep_rules.md` (read it first). Record format:
`libraries/grippers/SCHEMA.md`; spaces: `libraries/grippers/COVERAGE.md`; already ingested:
`libraries/grippers/data/registry.json`.

This library's notes:
- One record per variant that changes a number.
- Grip force is often given per jaw or as a range; record the continuous total force in `grip_force_N`, the peak in `grip_force_peak_N`, and say which in `notes`.
- Stroke: total of both jaws. A dexterous hand has no stroke; give `dof` and `n_fingers`.
- Fill `related` when the maker says the gripper is made for, sold with, or built from a product (an arm, a data collection rig, an actuator).
