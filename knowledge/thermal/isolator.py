"""Soft mount for a small rotating machine: one mass on a spring with viscous damping.

The trade it exists to show: a softer mount isolates better and sags and swings further. On a moving robot the
travel under acceleration, not the sag at rest, sets how soft the mount may be.
"""
import math

G = 9.81


def stiffness(mass_kg: float, f_n: float) -> float:
    """N/m, total in the direction considered."""
    return mass_kg * (2 * math.pi * f_n) ** 2


def travel_mm(f_n: float, accel_g: float) -> float:
    """Slow-acting travel under accel_g (gravity counts as 1). Independent of mass."""
    return accel_g * G / (2 * math.pi * f_n) ** 2 * 1e3


def transmissibility(f: float, f_n: float, zeta: float) -> float:
    """Force passed to the structure over force made by the machine."""
    r = f / f_n
    return math.sqrt((1 + (2 * zeta * r) ** 2) / ((1 - r * r) ** 2 + (2 * zeta * r) ** 2))


def softest_for(travel_allowed_mm: float, accel_g: float) -> float:
    """Lowest natural frequency (Hz) that stays inside the allowed travel."""
    return math.sqrt(accel_g * G / (travel_allowed_mm * 1e-3)) / (2 * math.pi)
