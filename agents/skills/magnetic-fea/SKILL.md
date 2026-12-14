---
name: magnetic-fea
description: Formulate, solve, cross-check, and post-process 2D and 3D magnetostatic FEA for permanent-magnet and PCB-stator electric machines. Use whenever modeling magnetic circuits, motor torque/saturation/demagnetization, flux-line plots, or 3D electromagnetic viewers.
---

# Rock-Solid 2D & 3D Magnetic FEA Standard

Follow this exact physics, verification, and visualization pipeline for every electromagnetic simulation in the repository.

## 1. Symmetry & Boundary Conditions (Derive Sign First)

Before meshing a reduced sector of an $N_s$-slot, $N_p$-pole machine ($p = N_p / 2$ pole pairs, $\gcd(N_s, p)$ or $\gcd(N_s, N_p)$):
- Check the mechanical shift $\Delta \theta_m = 2\pi / K$. Under $\theta \mapsto \theta + \Delta\theta_m$, magnet index shifts by $\Delta m = N_p / K$ and electrical angle shifts by $\Delta \theta_e = p \Delta \theta_m$:
  - **Even pole shift ($\Delta m$ even, $\Delta \theta_e \equiv 0 \pmod{2\pi}$):** **Periodic (`+1`)** — $\mathbf{B}(r, \theta+\Delta\theta_m, z) = +\mathbf{B}(r, \theta, z)$, `Periodic(fes, phase=[+1])`.
  - **Odd pole shift ($\Delta m$ odd, $\Delta \theta_e \equiv \pi \pmod{2\pi}$, e.g. `12s/14p` on $180^\circ$ where $K=2, \Delta m = 7$):** **Anti-Periodic (`-1`)** — $\mathbf{B}(r, \theta+\pi, z) = -\mathbf{B}(r, \theta, z)$, $A_z(s + \pi R, z) = -A_z(s, z)$, $\psi(r, \theta+\pi, z) = -\psi(r, \theta, z)$. In `netgen.occ` + `NGSolve`, always pass `IdentificationType.PERIODIC` on every `Identify(...)` pair (since boolean `Cut` can reverse edge/face orientation) AND pass `Periodic(fes, phase=[-1] * n_identifications)` — a single-element `phase=[-1]` only flips the *first* identification pair and defaults the rest to `+1`!
- Always assert boundary residual $\|u_{\text{slave}} \mp u_{\text{master}}\|_\infty < 10^{-10}$ after solving, and reconstruct the full $360^\circ$ `.vtu`/`.npz` mesh using the exact $\pm 1$ sign flip on vector components $(B_x, B_y, B_z)$ while scalar invariants $(|\mathbf{B}|, \mu_r)$ stay positive.

## 2. Geometry & Material Fidelity

1. **Import `canonical_geometry.py` Exclusively:** Never inline tooth, magnet, airgap, or trace dimensions.
2. **Discrete Winding Conductors & Exact 3D End-Turns:**
   - In 2D $(r\theta, z)$ cuts, model discrete PCB board/turn conductor regions (`w_trace` × copper/bundle height separated by `e_clear` from the tooth flank) rather than filling the entire slot with uniform current density.
   - In 3D volumetric solves, compute coil source field $\mathbf{H}_s(\mathbf{r})$ or $\mathbf{J}(\mathbf{r})$ directly from the 3D analytical Steiner spiral centerlines (including inner and outer circumferential end-turns) so end-turn leakage and radial fringing are physical.
3. **$C^1$-Monotone Nonlinear Silicon Steel ($B$-$H$):**
   - Formulate nonlinear energy density $W(|\mathbf{B}|^2)$ (for $A_z$ / $\mathbf{A}$) or co-energy density $W^*(|\mathbf{H}|^2)$ (for scalar potential $\psi$) with continuous derivative $\nu(|\mathbf{B}|^2)$ / $\mu(|\mathbf{H}|^2)$ smoothly approaching vacuum $\mu_0$ above saturation ($J_{\text{sat}} \approx 2.00\text{ T}$ for `M270-35A`, scaled by lamination stacking factor $k_{\text{lam}}$). Solve via `ngsolve.solvers.NewtonMinimization` (`linesearch=True`, `sparsecholesky`).
4. **Dedicated Airgap Integration Ring (Arkkio Shell):**
   - Split every airgap axially into **at least 3 explicit mesh layers** (`stator_side`, `arkkio_mid`, `rotor_side`). Evaluate Maxwell Stress Tensor torque and axial pull exclusively over the interior `arkkio_mid` shell, detached from tooth-corner mesh singularities.

## 3. Mandatory Physics Cross-Checks (`audit_em_physics.py`)

Every 2D/3D solve must pass automated quantitative gates recorded in `data/MANIFEST.json`:
1. **Dual-Method Torque Parity (`< 1.5%`):** Cross-check Arkkio Maxwell Stress Tensor torque against magnetic co-energy derivative $\partial W'(\theta_m, I)/\partial\theta_m$ (and at low current against $\sum_\phi i_\phi \, \partial\lambda_\phi / \partial\theta_m$).
2. **Multi-Station Radial Integration (2D Axial-Flux):** Solve unrolled cylindrical cuts at **3 Gauss-Legendre radial stations** ($R_1, R_2, R_3 \in [R_{\text{in}}, R_{\text{out}}]$) rather than a single unverified mean radius, capturing inner-radius tooth taper and local saturation.
3. **Stepped-Rotor Waveforms:** Step rotor angle across a full electrical cycle to extract 3-phase back-EMF $e_{abc}(\theta_e)$, harmonic THD, cogging torque $T_{\text{cog}}(\theta_e)$, and loaded torque ripple.
4. **Independent Second-Library Check (2D):** Cross-check open-circuit airgap $B_z(\theta)$ fundamental against `scikit-fem` (`skfem`) on the same geometry (`< 1.5%` delta).

## 4. Scientific Visualization & Adversarial Vision Gate

1. **Static Reference Renders Before Any Web UI:**
   - **2D (`Matplotlib`):** `1:1` physical millimeter aspect ratio, unlit `|B|` (`0.0–2.3 T`), $\log_{10}\mu_r$, and magnet $B_z$ demag maps overlaid with **equipotential $A_z$ flux lines** (`tricontour`) + tooth-tip zoom inset.
   - **3D (`PyVista` `off_screen=True` on `.vtu`):** Slice mid-tooth $z$, yoke hole-throat $z$, radial-axial $\theta$, and 3D cutaway with scalar bar and mesh edges.
   - **Independent Critic Gate:** Dispatch a `research` subagent to visually inspect every rendered PNG via `read_file` (checking flux refraction at iron-air interfaces, `12s/14p` pole-beat asymmetry, bolt-hole flux pinching, and tooth-tip corner hotspots) *before* touching HTML/JS.
2. **Dumb WebGL Post-Processor (GLSL Per-Fragment Colormap):**
   - Load exact solver `.npz` meshes and nodal/element fields (`0` JS polynomial field modifiers, enforced by `grep`/AST check).
   - Pass raw scalar values to an **unlit GLSL fragment shader** that evaluates colormap lookup (`tex1D`) and anti-aliased iso-contour lines (`fwidth`) per pixel—never RGB vertex interpolation or metallic PBR `MeshStandardMaterial` over scalar fields. Render non-magnetic CAD context in neutral matte grey/ghost during magnetic inspection.
