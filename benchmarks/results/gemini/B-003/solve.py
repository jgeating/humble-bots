#!/usr/bin/env python3
"""B-003 — 1-D transient conduction in an insulated/convective slab (blind solve).

Solves 1-D transient heat conduction in a slab of thickness L = 6.00 mm (x = 0 insulated,
x = L convective with h = 25 W/m^2K to T_inf = 25 C from uniform T_0 = 120 C) using:
  1. Exact Fourier-Dini separation-of-variables eigenvalue series (lambda_n tan(lambda_n) = Bi).
  2. 1-D finite-volume / method-of-lines Radau implicit ODE integration (N = 401 nodes)
     as an independent numerical cross-check.
"""

from __future__ import annotations

import json
import time
from pathlib import Path

import numpy as np
from scipy.integrate import solve_ivp
from scipy.optimize import brentq
import yaml

# --- Benchmark parameters ---
L_M = 6.00e-3
K_WMK = 1.0
RHO_KGM3 = 1850.0
CP_JKGK = 1100.0
ALPHA = K_WMK / (RHO_KGM3 * CP_JKGK)
T_INIT_C = 120.0
T_INF_C = 25.0
H_WM2K = 25.0
BI = H_WM2K * L_M / K_WMK


def build_eigenseries(n_terms: int = 80) -> tuple[np.ndarray, np.ndarray]:
    """Compute first n_terms roots of lambda * tan(lambda) = Bi and Fourier coefficients."""
    lambdas = np.empty(n_terms, dtype=float)
    for n in range(n_terms):
        a = n * np.pi + 1e-13
        b = (n + 0.5) * np.pi - 1e-13
        lambdas[n] = brentq(lambda lam: lam * np.tan(lam) - BI, a, b, xtol=1e-15)
    c_n = 4.0 * np.sin(lambdas) / (2.0 * lambdas + np.sin(2.0 * lambdas))
    return lambdas, c_n


def eval_series(x_m: float, t_s: float, lambdas: np.ndarray, c_n: np.ndarray) -> float:
    """Evaluate exact temperature T(x, t) [°C]."""
    fo = ALPHA * t_s / (L_M**2)
    theta = float(
        np.sum(c_n * np.cos(lambdas * (x_m / L_M)) * np.exp(-(lambdas**2) * fo))
    )
    return T_INF_C + (T_INIT_C - T_INF_C) * theta


def solve_mol_fdm(n_nodes: int = 401) -> dict[str, float]:
    """Independent 1-D second-order finite-difference + Radau ODE cross-check."""
    dx = L_M / (n_nodes - 1)
    y0 = np.full(n_nodes, T_INIT_C, dtype=float)

    def rhs(_t: float, u: np.ndarray) -> np.ndarray:
        du = np.empty_like(u)
        # x = 0 insulated: ghost node u[-1] = u[1]
        du[0] = ALPHA * 2.0 * (u[1] - u[0]) / (dx**2)
        du[1:-1] = ALPHA * (u[2:] - 2.0 * u[1:-1] + u[:-2]) / (dx**2)
        # x = L convective: -k du/dx = h (u[-1] - T_inf)
        du[-1] = ALPHA * (
            2.0 * (u[-2] - u[-1]) / (dx**2)
            - 2.0 * H_WM2K * (u[-1] - T_INF_C) / (K_WMK * dx)
        )
        return du

    def hit_60c(_t: float, u: np.ndarray) -> float:
        return float(u[0] - 60.0)

    hit_60c.terminal = False
    hit_60c.direction = -1.0

    sol = solve_ivp(
        rhs,
        (0.0, 600.0),
        y0,
        method="Radau",
        t_eval=[60.0],
        events=hit_60c,
        rtol=1e-10,
        atol=1e-12,
    )
    return {
        "T_center_60s_C": float(sol.y[0, 0]),
        "T_surface_60s_C": float(sol.y[-1, 0]),
        "t_to_60C_center_s": float(sol.t_events[0][0]),
    }


def main() -> None:
    t0 = time.perf_counter()
    lam_40, c_40 = build_eigenseries(40)
    lam_80, c_80 = build_eigenseries(80)

    t_center_60 = eval_series(0.0, 60.0, lam_80, c_80)
    t_surf_60 = eval_series(L_M, 60.0, lam_80, c_80)
    t_to_60c = float(
        brentq(
            lambda t: eval_series(0.0, t, lam_80, c_80) - 60.0,
            1.0,
            2000.0,
            xtol=1e-14,
        )
    )
    mol = solve_mol_fdm(401)
    wall_s = round(time.perf_counter() - t0, 4)

    out_dir = Path(__file__).resolve().parent
    result = {
        "benchmark": "B-003",
        "agent": "gemini",
        "model": "gemini-3.1-pro",
        "method": (
            "Exact 80-term Fourier-Dini separation-of-variables eigenvalue series "
            "(lambda_n tan(lambda_n) = Bi = 0.15), cross-checked against 401-node "
            "second-order finite-difference Radau ODE integration"
        ),
        "wall_s": wall_s,
        "values": {
            "T_center_60s_C": {"value": round(t_center_60, 5), "unit": "degC"},
            "T_surface_60s_C": {"value": round(t_surf_60, 5), "unit": "degC"},
            "t_to_60C_center_s": {"value": round(t_to_60c, 4), "unit": "s"},
        },
        "T_center_60s_C": round(t_center_60, 5),
        "T_surface_60s_C": round(t_surf_60, 5),
        "t_to_60C_center_s": round(t_to_60c, 4),
        "convergence": {
            "series_40_vs_80_terms_diff_C": abs(
                t_center_60 - eval_series(0.0, 60.0, lam_40, c_40)
            ),
            "fdm_401_T_center_60s_C": round(mol["T_center_60s_C"], 5),
            "fdm_401_T_surface_60s_C": round(mol["T_surface_60s_C"], 5),
            "fdm_401_t_to_60C_center_s": round(mol["t_to_60C_center_s"], 4),
        },
    }

    (out_dir / "result.json").write_text(json.dumps(result, indent=2) + "\n")
    (out_dir / "result.yaml").write_text(yaml.safe_dump(result, sort_keys=False))
    print(json.dumps(result, indent=2))


if __name__ == "__main__":
    main()
