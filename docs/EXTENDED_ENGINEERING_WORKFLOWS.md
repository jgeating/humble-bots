# Extended Engineering Workflows: Deep Modules, Data Continuity & Multi-Agent Gates

Human-readable standard for multi-hour hardware, CAD, and FEA projects so physical fidelity, spatial invariants, and context hygiene hold steady across sessions and compactions.

---

## 1. Why Long Sessions Fail (And How We Prevent Each One)

| Failure Mode | Symptom | Structural Prevention |
| :--- | :--- | :--- |
| **1. Monolith Bloat** | A `7,000+`-line `physics_sim.py` mixes 5 physics solvers and inline HTML/Three.js; edits drift and blow out context. | **`< 450`-Line Deep Modules:** Isolate `motor/`, `cycloid/`, and `viewer/` behind a file-based `data/MANIFEST.json` seam. |
| **2. Synthetic Viewer Fields** | Viewer invents algebraic polynomials in JS instead of loading real FEA nodal/element fields; PBR lighting distorts colormaps. | **Dumb Post-Processor Rule:** Viewers read `data/*.npz` / `.vtu` exclusively (`grep`-verified `0` field math) using unlit GLSL fragment colormaps. |
| **3. Scalar-Only Compaction Loss** | Summary JSONs keep scalar torque/stress while discarding 2D/3D spatial fields and coupling equations. | **Stamped Binary Continuity:** `data/MANIFEST.json` records SHA-256 hashes of `canonical_geometry.py` and each solver alongside `.npz`/`.vtu` dumps. |
| **4. Blind Code-Only Audits** | Reviewer checks DOM IDs and table numbers without ever looking at rendered FEA field plots. | **Mandatory Vision Gate:** Solver writes static `Matplotlib` / `PyVista` slice PNGs audited via `read_file` by an independent critic *before* UI work. |

---

## 2. Standard Project Architecture

Keep at most three human-readable anchor files + `canonical_geometry.py` at the project root, with `< 450`-line subsystem modules underneath:

```text
projects/<system>/
├── DESIGN_LEDGER.md           # <60 lines: master envelope, Z-stack & subsystem interface contract
├── canonical_geometry.py      # Single executable geometry + red/green DRC assertions on import
├── REPORT.md                  # Concise executive summary mirroring the two-tab [Motor | Cycloid] split
├── motor/                     # Subsystem 1 (<450 lines/file): MOTOR_SPEC.md + 2D/3D EM & thermal solvers
├── cycloid/                   # Subsystem 2 (<450 lines/file): CYCLOID_SPEC.md + contact/elasticity/shaft solvers
├── viewer/                    # Pure post-processor (<450 lines/file): builds HTML strictly from data/*.npz
├── data/                      # MANIFEST.json + *_summary.json (tracked) & binary *.npz / *.vtu (gitignored)
├── cad_3d/                    # Parametric Onshape .fs + OpenCascade .step deliverables
├── figures/                   # Active high-DPI diagnostic PNGs & interactive HTML explorer
└── archive/                   # Superseded scripts moved immediately (zero root sediment)
```

---

## 3. Four-Role Multi-Agent Gate Pipeline

Execute **one gate per phase**, stopping for human visual check and `/compact` at clean gate boundaries:

1. **Gate 0 — Canonical Geometry & Red/Green DRC (`canonical_geometry.py`):**
   - Encode coupled radial/circumferential packing (e.g., $x_{\text{tooth}}$ derived from $W_{\text{coil}}$), wall floors ($\ge 0.80\text{ mm}$ min, $\ge 1.50\text{ mm}$ structural), and bore clearances as `assert` statements executed on import.
2. **Gate 1 — 2D Physics & Reference Diagnostic PNGs (`em-solver` → `em-physics-critic`):**
   - Solve 2D FEA (`NGSolve` + independent cross-check such as `scikit-fem` or Maxwell-vs-Coenergy), export `data/*_2d.npz` + static flux-line/contour PNGs, and pass an adversarial `research` subagent audit that inspects both conservation math and the rendered PNGs via `read_file`. **Stop for human review + `/compact`.**
3. **Gate 2 — 3D Volumetric Physics & `PyVista` Slices (`em-solver` → `em-physics-critic`):**
   - Solve 3D FEA on literal/sector OCCT solids, export native `.vtu` + `.npz`, render headless `PyVista` (`off_screen=True`) slice PNGs, and pass the independent vision + torque/flux parity audit. **Stop for human review + `/compact`.**
4. **Gate 3 — Dumb Scientific Viewer & Parity Check (`viz-postprocessor` → `viz-parity-auditor`):**
   - Build the interactive two-tab explorer strictly from `data/*.npz` using per-pixel GLSL colormap lookup and discrete iso-contours; verify `0` synthetic field formulas and 1:1 visual match against the `PyVista` / `Matplotlib` reference PNGs.

---

## 4. Recovery & Context Hygiene Checklist

- **Wakeup / Post-Compaction First Read:** Always read `DESIGN_LEDGER.md`, the active subsystem `*_SPEC.md`, and `data/MANIFEST.json` before editing or running code.
- **When `canonical_geometry.py` Changes:** `data/MANIFEST.json` SHA-256 mismatch flags exactly which downstream `.npz`/`.vtu` caches must re-run.
- **Persist Lessons Immediately (`/learn`):** When a physics or CAD bug is caught, encode it as an executable assertion in `canonical_geometry.py` or `audit_*_physics.py`—not just chat prose.
