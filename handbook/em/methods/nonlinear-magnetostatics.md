---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - nonlinear 2-D magnetostatic review of a PCB-stator slice, 2026-11-01 (NGSolve, A_z formulation)
  - skills/magnetic-fea/SKILL.md (energy-density formulation)
---

# Nonlinear 2-D magnetostatics: energy line-search Newton

**Use it when:** iron saturates (yokes, thin teeth, high current) and a linear μ_r solve over-predicts flux and torque.
**Result you get:** a converged A_z field with saturated iron, flux linkage and torque you can put beside the linear answer (e.g. "10 % below linear at 8 A").

Why this method: on a thin-yoke PCB-stator slice, damped Picard (Kačanov) and NGSolve's stock Newton both failed to converge; a hand-written Newton that minimises the magnetic energy with a backtracking line search converged to residual < 1e-6.

## Steps

1. **Fit the B-H curve as a reluctivity of B²** (Brauer form), from three points of the lamination datasheet (e.g. H at 1.0, 1.5, 2.0 T):
   ν(B²) = k1·exp(k2·B²) + k3  [m/H].
   Why: smooth and monotone in B², so the energy below is convex and Newton has a true minimum to find.
2. **Floor μ_r** in the fit: cap ν at 1/(μ0·μ_r,min) with μ_r,min ≈ 5 (above ~2.2 T), and clamp B² (e.g. ≤ 7 T²) before the exponential. Why: sharp corners give singular B; without the floor the iron there turns into "air holes" and the solve stalls or overflows.
3. **Write the energy that matches ν exactly:** W(B²) = ½·∫₀^{B²} ν(s) ds, which for the Brauer form is
   ½·(k1/k2·(exp(k2·B²) − 1) + k3·B²), continued linearly above the cap. Add ½·ν·B² for air and magnets, the magnet term −ν·B_r·(−∂_x A) and the coil term −J·A.
   Why: the line search compares energies; if W is not the integral of the ν used in the residual, it accepts bad steps.
4. **Residual form:** `a += nu(grad(u)*grad(u)) * grad(u)*grad(v) * dx(iron)` plus the linear regions, so `a.Apply` gives the gradient of the energy and `a.AssembleLinearization` the Hessian.
5. **Start from a linear solve** with μ_r ≈ 300 in the iron (sparse Cholesky), not from zero.
6. **Newton loop**, each iteration:
   - `a.Apply(gf.vec, r)`; `a.AssembleLinearization(gf.vec)`; `du = a.mat.Inverse(free, "sparsecholesky") * r`
   - decrement `dec = |r·du|`; stop when √dec < 1e-6
   - backtrack: α = 1, halve until E(u − α·du) ≤ E(u) − 1e-4·α·dec (Armijo), floor α at 1e-3
   - u ← u − α·du
7. **Allow 40-120 iterations;** print √dec every 5. Keep a Picard fallback behind a flag for comparison only.

## Check it worked

- √dec < 1e-6 at every operating point; if it plateaus (we saw ~1e-3 at some currents) run 40 and 120 iterations and confirm the torque agrees to three digits, then state the values as good to ~1 %.
- Nonlinear Ψ and torque sit at or below the linear solve, and approach it at low current.
- Peak |B| in yoke and teeth stays below the point where the μ_r floor takes over; if not, the answer depends on the floor, so say so.
- Maxwell-stress vs co-energy torque parity < 1.5 %, as for any solve.

## Known limits

- 2-D slice at the mean radius: no end effects and no radial variation; use it to rank yoke and tooth sizes, not as the final torque.
- The three-point fit is only as good as the datasheet; refit for each steel and stacking factor.
- Below ~1e-3 residual the floor μ_r,min starts to matter; report it.
