---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - skills/magnetic-fea/SKILL.md
  - owner feedback 2026-11-08 to 2026-11-28 (operating-point reporting)
  - owner feedback 2026-11-13 and 2026-11-17 (viewing FEA results)
---

# Electromagnetics

Magnetic FEA, motors and PCB stators, torque cross-checks.

## Best current method

1. **Benchmark first:** a new EM set-up reproduces [B-001](../../benchmarks/briefs/B-001_axial_slotless_pm_field.md) (slotless axial-flux field and Kt) before it touches a design.
2. **Follow the [`magnetic-fea`](../../skills/magnetic-fea/SKILL.md) skill:** derive the sector symmetry sign first, geometry only from the canonical geometry module, C¹-monotone nonlinear B-H, a dedicated Arkkio shell in every air gap.
3. **Cross-check every solve:** Maxwell-stress vs co-energy torque < 1.5 %; open-circuit field against a second library (scikit-fem); periodic-boundary residual < 1e-10.
4. **Coarse first, on the workstation:** first runs take minutes and the owner sees them; 3-D sweeps go through `sim submit`, with a hi-fi twin on the idle lane ([compute](../compute/README.md)).
5. **Report every operating point with** torque, **watts dissipated** (copper, plus iron/eddy when known), and **average air-gap shear stress** (kPa) over the active annulus ([method](methods/operating-point-report.md)).
6. **Compare with the nearest commercial frameless motor**, every stack length offered in that frame, on the same figures of merit ([method](methods/operating-point-report.md)).
7. **Pictures from real solver output:** export the whole solved mesh (VTU), render stills and frame-sequence sliders headless with ParaView (`pvpython`); interactive ParaView only when images cannot answer the question. No home-made field viewers.

## Methods

- [Operating-point report](methods/operating-point-report.md)

## Where this knowledge lives today

To be folded in here during the harvest:

- [`skills/magnetic-fea/SKILL.md`](../../skills/magnetic-fea/SKILL.md)
- [`benchmarks/briefs/B-001_axial_slotless_pm_field.md`](../../benchmarks/briefs/B-001_axial_slotless_pm_field.md)
- [`knowledge/README.md`](../../knowledge/README.md)
