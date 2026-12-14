"""Reference solutions for B-001..B-003 (claude, 2026-11-08). Run: .venv-cad/bin/python3 benchmarks/answers/ref_solutions.py"""
import numpy as np
from scipy.optimize import brentq

mu0 = 4e-7 * np.pi


def b001():
    tau, ap, hm, g, mur, Br, p, L = 12e-3, 0.8, 3e-3, 9e-3, 1.05, 1.2, 7, 12e-3
    R = p * tau / np.pi

    def amp(n, y):
        k = n * np.pi / tau
        Mn = 4 * Br / (mu0 * n * np.pi) * np.sin(n * ap * np.pi / 2)
        A = Mn / (k * (mur * np.cosh(k * hm) + np.sinh(k * hm) / np.tanh(k * (g - hm))))
        B = A * np.sinh(k * hm) / np.sinh(k * (g - hm))
        return mu0 * k * B * np.cosh(k * (g - y))

    y = hm + 3e-3
    x = np.linspace(0, tau, 20001)
    By = sum(amp(n, y) * np.cos(n * np.pi / tau * x) for n in range(1, 400, 2))
    B1 = amp(1, y)
    return {"B_y_fund_T": B1, "B_y_peak_T": By.max(), "Kt_Nm_per_A": 2 * p * 2 * B1 * L * R, "R_mm": R * 1e3}


def b002():
    F, Lc, Rc, E, nu = 400.0, 5e-3, 1.5e-3, 210e9, 0.3
    Es = E / (2 * (1 - nu**2))
    b = np.sqrt(4 * F * Rc / (np.pi * Lc * Es))
    pmax = 2 * F / (np.pi * b * Lc)
    return {"half_width_mm": b * 1e3, "p_max_MPa": pmax / 1e6, "tau_max_MPa": 0.300 * pmax / 1e6, "z_tau_max_mm": 0.786 * b * 1e3}


def b003():
    Ls, k, rho, cp, Ti, Ta, h = 6e-3, 1.0, 1850.0, 1100.0, 120.0, 25.0, 25.0
    alpha, Bi = k / (rho * cp), h * Ls / k
    z = np.array([brentq(lambda s: s * np.tan(s) - Bi, n * np.pi + 1e-9, n * np.pi + np.pi / 2 - 1e-9) for n in range(60)])
    C = 4 * np.sin(z) / (2 * z + np.sin(2 * z))

    def T(x, t):
        return Ta + (Ti - Ta) * np.sum(C * np.exp(-(z**2) * alpha * t / Ls**2) * np.cos(z * x / Ls))

    return {"T_center_60s_C": T(0, 60), "T_surface_60s_C": T(Ls, 60), "t_to_60C_center_s": brentq(lambda t: T(0, t) - 60, 1, 1e6)}


if __name__ == "__main__":
    for name, fn in (("B-001", b001), ("B-002", b002), ("B-003", b003)):
        print(name, {k: round(float(v), 5) for k, v in fn().items()})
