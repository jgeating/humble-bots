"""2-D current constriction, circular-disk conduction, and 1-D lap-joint TLM.

Analytical models for current entering a conducting sheet of width W from one
side and leaving through a circular contact of radius a (< W/2), plus the
in-pad disk traversal and transmission-line transfer terms of a two-sheet lap
joint. Self-checked analytical models (T5 pending peer review).
"""
from __future__ import annotations

from dataclasses import dataclass
import math
import numpy as np
from scipy.special import ellipk, ellipkm1


@dataclass(frozen=True)
class StripCircleResult:
    squares_over_edge: float
    squares_over_center: float
    r_over_edge_ohm: float
    r_over_center_ohm: float
    bc_residual: float
    mode: str


@dataclass(frozen=True)
class TlmLapResult:
    lambda_t: float
    r_parallel_ohm: float
    r_transfer_ohm: float
    r_total_ohm: float


def _coth_multipoles(z: np.ndarray, k_max: int, width: float) -> list[np.ndarray]:
    """Periodic strip multipoles M_1..M_{k_max} with dV/dy=0 on y=+-width/2 and M_k(-inf)=0."""
    p = math.pi / width
    c = 1.0 / np.tanh(p * z)
    poly = np.array([0.0, 1.0], dtype=float)
    out: list[np.ndarray] = []
    for k in range(1, k_max + 1):
        val = np.polyval(poly[::-1], c)
        mk = (p ** k) * ((-1) ** (k - 1)) / math.factorial(k - 1) * val
        if k == 1:
            mk = mk + p  # shift so M_1(-inf) = 0
        out.append(mk)
        dpoly = np.arange(1, len(poly)) * poly[1:]
        if len(dpoly) == 0:
            poly = np.array([0.0])
        else:
            p1 = np.zeros(len(dpoly) + 2)
            p1[: len(dpoly)] += dpoly
            p1[2:] -= dpoly
            poly = p1
    return out


def strip_circle_constriction(
    width: float,
    radius: float,
    r_sheet: float = 1.0,
    mode: str = "equipotential",
    n_terms: int = 24,
    n_theta: int = 128,
) -> StripCircleResult:
    """2-D constriction resistance from a uniform strip of width W into a centered circle of radius a.

    Strip occupies y in [-W/2, +W/2], x in (-inf, +inf) with insulated walls dV/dy=0 on y=+-W/2,
    uniform current entering from x -> -inf, and zero flux as x -> +inf.
    - mode='equipotential': constant potential on r=a via method-of-images ln(1 - exp(-2*pi*z/W))
      plus periodic coth multipoles solved by boundary collocation.
    - mode='uniform': uniform vertical current density inside r<=a, closed-form via 2-D shell theorem
      and harmonic mean value theorem.
    """
    if width <= 0 or radius <= 0 or 2.0 * radius >= width:
        raise ValueError(f"require 0 < 2*radius < width; got radius={radius}, width={width}")
    if r_sheet <= 0:
        raise ValueError(f"r_sheet must be positive; got {r_sheet}")

    if mode == "uniform":
        sq_ctr = (1.0 / (2.0 * math.pi)) * math.log(width / (2.0 * math.pi * radius)) + 1.0 / (8.0 * math.pi)
        sq_edge = radius / width + sq_ctr
        return StripCircleResult(
            squares_over_edge=sq_edge,
            squares_over_center=sq_ctr,
            r_over_edge_ohm=sq_edge * r_sheet,
            r_over_center_ohm=sq_ctr * r_sheet,
            bc_residual=0.0,
            mode=mode,
        )
    if mode != "equipotential":
        raise ValueError(f"unknown mode {mode!r}; expected 'equipotential' or 'uniform'")

    thetas = np.linspace(0.0, math.pi, n_theta)
    zs = radius * np.exp(1j * thetas)
    phi0 = np.log(1.0 - np.exp(-2.0 * math.pi * zs / width)).real
    mks = _coth_multipoles(zs, n_terms, width)

    mat = np.zeros((n_theta, n_terms + 1), dtype=float)
    mat[:, 0] = -1.0
    for k in range(n_terms):
        mat[:, k + 1] = (radius ** (k + 1)) * mks[k].real

    sol, _, _, _ = np.linalg.lstsq(mat, -phi0, rcond=None)
    c0 = float(sol[0])
    res = float(np.max(np.abs(mat @ sol + phi0)))
    sq_ctr = -c0 / (2.0 * math.pi)
    sq_edge = radius / width + sq_ctr
    return StripCircleResult(
        squares_over_edge=sq_edge,
        squares_over_center=sq_ctr,
        r_over_edge_ohm=sq_edge * r_sheet,
        r_over_center_ohm=sq_ctr * r_sheet,
        bc_residual=res,
        mode=mode,
    )


def lap_joint_1d_tlm(
    r_sheet: float,
    rho_interface: float,
    gap: float,
    l_overlap: float,
    w_eff: float,
) -> TlmLapResult:
    """1-D transmission-line lap joint between two equal sheets of sheet resistance r_sheet.

    Current enters sheet 1 at x=0 and leaves sheet 2 at x=l_overlap. Splits total overlap
    resistance into parallel two-sheet copper traversal (r_sheet * l_overlap / (2 * w_eff))
    plus the two-edge vertical transfer drop (r_sheet * lambda_t / w_eff * coth(l_ov / (2 * lambda_t))).
    """
    if min(r_sheet, rho_interface, gap, l_overlap, w_eff) <= 0:
        raise ValueError("all physical inputs must be positive")
    r_c = rho_interface * gap
    lam = math.sqrt(r_c / (2.0 * r_sheet))
    r_par = r_sheet * l_overlap / (2.0 * w_eff)
    arg = l_overlap / (2.0 * lam)
    coth_arg = 1.0 / math.tanh(arg) if arg < 30.0 else 1.0
    r_tr = (r_sheet * lam / w_eff) * coth_arg
    return TlmLapResult(
        lambda_t=lam,
        r_parallel_ohm=r_par,
        r_transfer_ohm=r_tr,
        r_total_ohm=r_par + r_tr,
    )


def disk_arc_resistance(r_sheet: float, phi_half_rad: float) -> float:
    """Exact conformal resistance of a circular disk between two opposite arcs of half-angle phi_0.

    Returns r_sheet * K'(k) / (2 * K(k)) with k = tan^2(phi_0 / 2), for 0 < phi_0 < pi/2.
    Uses ellipkm1 to avoid float64 underflow as phi_0 -> 0 or phi_0 -> pi/2.
    """
    if r_sheet <= 0 or not (0.0 < phi_half_rad < 0.5 * math.pi):
        raise ValueError(f"require r_sheet > 0 and 0 < phi_half_rad < pi/2; got {r_sheet}, {phi_half_rad}")
    k = math.tan(0.5 * phi_half_rad) ** 2
    m = k * k
    m_comp = (1.0 - k) * (1.0 + k)
    k_val = ellipk(m) if m < 0.5 else ellipkm1(m_comp)
    kp_val = ellipkm1(m) if m < 0.5 else ellipk(m_comp)
    return float(r_sheet * kp_val / (2.0 * k_val))
