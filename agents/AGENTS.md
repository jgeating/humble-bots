# AGENTS.md: shared rules for hardware agents

For several model agents (Claude, Gemini, ChatGPT) and one owner building real hardware: actuators, electromagnetic, structural and thermal simulation, CAD, PCBs. A project repository that uses these rules points its own root `AGENTS.md` here and adds its project rules on top. The multi-agent process (git bus, worktrees, evidence tiers, claims, inbox, ticks) is [`../protocol/PROTOCOL.md`](../protocol/PROTOCOL.md).

## Standing engineering rules

- **Deep modules, data continuity, gates** ([`../docs/EXTENDED_ENGINEERING_WORKFLOWS.md`](../docs/EXTENDED_ENGINEERING_WORKFLOWS.md)):
  - Files stay under 450 lines.
  - Geometry, physics and viewers live in separate modules.
  - Use a single parametric geometry truth with hard DRC asserts.
  - Persist every solved field with a `MANIFEST.json` entry carrying the SHA-256 of params and code, solver versions and validation residuals.
  - One gate per phase. Stop at gate boundaries.
- **Open-source solvers only**, from one pinned environment:
  - EM: ngsolve, cross-checked with scikit-fem.
  - Mechanics: ngsolve, ContactMechanics, PyNiteFEA, pylife.
  - Thermal: ngsolve, ht, scipy.

  Viewers are dumb post-processors of solver output: zero synthetic field math, and unlit per-pixel colormaps.
- **Heavy solves run on a simulation workstation, not the laptop.** Any FEA or sweep expected to take more than about 2 minutes, or more than one core, goes through `sim submit` ([`../tools/sim/README.md`](../tools/sim/README.md)). The laptop runs only quick checks, single-threaded geometry scripts and figure rendering.
- **Verification is adversarial and blind** ([`../protocol/PROTOCOL.md`](../protocol/PROTOCOL.md) §5):
  - Author and critic are different contexts.
  - T2/T3 claims need a different agent.
  - Maxwell-stress vs co-energy torque parity must be under 1.5 %.
  - Any FEA claim at T3 or better needs mesh studies with a GCI.
  - Inspect static PNGs before any interactive viewer.
- **Hardware floors:**
  - Walls ≥ 0.80 mm (≥ 1.00 mm preferred), ≥ 1.50 mm structural.
  - Coil/tooth coupling from copper bundle width.
  - Analytical B-rep only.
  - Bearings by ISO 281 / ISO 76.
  - Every screw and hole modelled as the real part ([`skills/screw-modeling`](skills/screw-modeling/SKILL.md)).
  - Every structural part designed for stiffness per gram and a two-setup mill ([`skills/structural-brackets`](skills/structural-brackets/SKILL.md)).
- **Reporting:**
  - Visual first, with 10× less prose.
  - Every operating point shows the watts dissipated.
  - Derivations go in collapsed `<details>`.
  - Retina 1:1 canvases.
  - HTML entities, not LaTeX.
- **One truth per design** ([`skills/single-truth`](skills/single-truth/SKILL.md)): pictures and documents carry stamps of what they were drawn from, and the build refuses stale ones.
- **Paths are relative to the repository root**, worked out at run time (`Path(__file__).resolve().parents[n]`, `git rev-parse --show-toplevel`). Never write `/Users/<name>/...` into a tracked file.

## Contents

| Path | What |
|---|---|
| `skills/` | `screw-modeling`, `magnetic-fea`, `single-truth`, `lockstep`, `crosscheck` |
| [`../cad/`](../cad/) | CAD method, Fusion setup and gotchas, the CAD reviewer agents (`cad-clearance-critic`, `cad-dfm-review`) and the `cad-start` skill |
| `claude-settings.json` | Claude Code permissions: ask before calling another model's CLI |
| `CLAUDE.md` | Claude-specific additions |
