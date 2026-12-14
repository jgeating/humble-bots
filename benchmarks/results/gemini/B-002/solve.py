#!/usr/bin/env python3
"""B-002 — Hertz line contact: steel cylinder on steel plane (blind solve).

Solves plane-strain Hertzian line contact of a d = 3.00 mm steel cylinder (R = 1.50 mm)
on a flat steel plane over L = 5.00 mm under F = 400 N (E = 210 GPa, nu = 0.30) using:
  1. Exact Hertz / McEwen (1949) / Johnson (§4.2) closed-form solution.
  2. Numerical Boussinesq-Flamant green's-function integration across the contact strip
     [-b, +b] with adaptive Gauss-Kronrod quadrature and golden-section search along the
     load axis (x = 0, z > 0) as an independent verification.
"""

from __future__ import annotations

import json
import time
from pathlib import Path

import numpy as np
from scipy.integrate import quad
from scipy.optimize import minimize_scalar
import yaml

# --- Benchmark parameters ---
D_CYL_MM = 3.00
R_EFF_MM = D_CYL_MM / 2.0  # 1.50 mm (cylinder on flat plane => R2 = inf)
L_MM = 5.00
F_N = 400.0
E_MPA = 210.0e3
NU = 0.30


def solve_closed_form() -> dict[str, float]:
    """Exact Hertz line-contact & Johnson §4.2 subsurface principal shear on load axis."""
    e_star = E_MPA / (2.0 * (1.0 - NU**2))
    b_mm = float(np.sqrt(4.0 * F_N * R_EFF_MM / (np.pi * L_MM * e_star)))
    p_max_mpa = float(2.0 * F_N / (np.pi * b_mm * L_MM))

    # Along x = 0, zeta = z / b:
    # sigma_x = -p_max * ((1 + 2*zeta^2)/sqrt(1 + zeta^2) - 2*zeta)
    # sigma_z = -p_max / sqrt(1 + zeta^2)
    # tau_1(zeta) = 0.5 * (sigma_x - sigma_z) = p_max * (zeta - zeta^2 / sqrt(1 + zeta^2))
    # Maximized at zeta^4 + zeta^2 - 1 = 0 => zeta* = sqrt((sqrt(5) - 1) / 2).
    zeta_star = float(np.sqrt((np.sqrt(5.0) - 1.0) / 2.0))
    z_tau_max_mm = float(zeta_star * b_mm)
    tau_max_mpa = float(
        p_max_mpa * (zeta_star - (zeta_star**2) / np.sqrt(1.0 + zeta_star**2))
    )
    return {
        "half_width_mm": b_mm,
        "p_max_MPa": p_max_mpa,
        "tau_max_MPa": tau_max_mpa,
        "z_tau_max_mm": z_tau_max_mm,
    }


def solve_boussinesq_flamant_integral(b_mm: float, p_max_mpa: float) -> dict[str, float]:
    """Independent numerical integration of Flamant line-load kernel over [-b, +b]."""

    def tau_at_z(z_mm: float) -> float:
        def integrand_sx(s: float) -> float:
            p_s = p_max_mpa * np.sqrt(max(0.0, 1.0 - (s / b_mm) ** 2))
            r2 = s**2 + z_mm**2
            return (-2.0 / np.pi) * p_s * (s**2 * z_mm) / (r2**2)

        def integrand_sz(s: float) -> float:
            p_s = p_max_mpa * np.sqrt(max(0.0, 1.0 - (s / b_mm) ** 2))
            r2 = s**2 + z_mm**2
            return (-2.0 / np.pi) * p_s * (z_mm**3) / (r2**2)

        sx, _ = quad(integrand_sx, -b_mm, b_mm, epsabs=1e-11, epsrel=1e-11, limit=200)
        sz, _ = quad(integrand_sz, -b_mm, b_mm, epsabs=1e-11, epsrel=1e-11, limit=200)
        return 0.5 * abs(sx - sz)

    opt = minimize_scalar(
        lambda z: -tau_at_z(z),
        bounds=(0.1 * b_mm, 2.0 * b_mm),
        method="bounded",
        options={"xatol": 1e-12},
    )
    return {
        "z_tau_max_mm": float(opt.x),
        "tau_max_MPa": float(-opt.fun),
    }


def main() -> None:
    t0 = time.perf_counter()
    exact = solve_closed_form()
    flamant = solve_boussinesq_flamant_integral(exact["half_width_mm"], exact["p_max_MPa"])
    wall_s = round(time.perf_counter() - t0, 4)

    out_dir = Path(__file__).resolve().parent
    result = {
        "benchmark": "B-002",
        "agent": "gemini",
        "model": "gemini-3.1-pro",
        "method": (
            "Closed-form Hertzian line contact & McEwen/Johnson (§4.2) subsurface "
            "stress solution, cross-checked by numerical Boussinesq-Flamant half-space "
            "integral quadrature"
        ),
        "wall_s": wall_s,
        "values": {
            "half_width_mm": {"value": round(exact["half_width_mm"], 6), "unit": "mm"},
            "p_max_MPa": {"value": round(exact["p_max_MPa"], 4), "unit": "MPa"},
            "tau_max_MPa": {"value": round(exact["tau_max_MPa"], 4), "unit": "MPa"},
            "z_tau_max_mm": {"value": round(exact["z_tau_max_mm"], 6), "unit": "mm"},
        },
        "half_width_mm": round(exact["half_width_mm"], 6),
        "p_max_MPa": round(exact["p_max_MPa"], 4),
        "tau_max_MPa": round(exact["tau_max_MPa"], 4),
        "z_tau_max_mm": round(exact["z_tau_max_mm"], 6),
        "convergence": {
            "flamant_quadrature_tau_max_MPa": round(flamant["tau_max_MPa"], 6),
            "flamant_quadrature_z_tau_max_mm": round(flamant["z_tau_max_mm"], 6),
            "rel_diff_tau_max": abs(exact["tau_max_MPa"] - flamant["tau_max_MPa"])
            / exact["tau_max_MPa"],
            "rel_diff_z_tau_max": abs(exact["z_tau_max_mm"] - flamant["z_tau_max_mm"])
            / exact["z_tau_max_mm"],
        },
    }

    (out_dir / "result.json").write_text(json.dumps(result, indent=2) + "\n")
    (out_dir / "result.yaml").write_text(yaml.safe_dump(result, sort_keys=False))
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
