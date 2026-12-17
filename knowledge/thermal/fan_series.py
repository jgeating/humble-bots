"""Fans in a duct, alone or in series: fan laws, operating point, speed and noise for a duty.

Units: flow m3/h, pressure Pa, speed ratio s = rpm / rated rpm, noise dBA at the maker's distance.
Noise law: 50 dB per decade of speed by default. The fan library (605 axial families with 3 or more speeds, 2026-12-16)
gives a median of 60 and a 10-90 % range of 48 to 69, so 50 is the cautious end when a fan is slowed down, and the
optimistic end when it is sped up.
"""
from __future__ import annotations

import math
from dataclasses import dataclass
from typing import Callable, Sequence

NOISE_SLOPE = 50.0


@dataclass(frozen=True)
class Fan:
    name: str
    pq: Sequence[tuple[float, float]]      # (m3/h, Pa) at rated speed, rising flow, from shut-off to free air
    noise: float                           # dBA at rated speed
    rpm: float
    depth: float = 25.0                    # mm

    def pressure(self, q: float, s: float = 1.0) -> float:
        """Static pressure at flow q and speed ratio s. Beyond free air it goes negative, so solvers see a sign change."""
        x = q / s
        pts = self.pq
        for (a, pa), (b, pb) in zip(pts, pts[1:]):
            if x <= b:
                return (pa + (pb - pa) * (x - a) / (b - a)) * s * s
        (a, pa), (b, pb) = pts[-2:]
        return (pb + (pb - pa) / (b - a) * (x - b)) * s * s


def shaped(name: str, like: Fan, q_max: float, p_max: float, noise: float, rpm: float, depth: float) -> Fan:
    """A fan whose maker prints only free air and shut-off: borrow the curve SHAPE of a measured fan of the same size."""
    q0, p0 = like.pq[-1][0], like.pq[0][1]
    return Fan(name, tuple((q / q0 * q_max, p / p0 * p_max) for q, p in like.pq), noise, rpm, depth)


def stack(n: int, gain: float) -> float:
    """Pressure of n equal fans in series, as a multiple of one. gain = what each extra fan adds (1 = ideal)."""
    return 1.0 + (n - 1) * gain


def noise(fan: Fan, n: int, s: float, slope: float = NOISE_SLOPE) -> float:
    return fan.noise + slope * math.log10(s) + 10 * math.log10(n)


def _bisect(f: Callable[[float], float], lo: float, hi: float) -> float:
    for _ in range(80):
        mid = (lo + hi) / 2
        lo, hi = (mid, hi) if f(mid) < 0 else (lo, mid)
    return hi


def operating_point(fan: Fan, n: int, s: float, system: Callable[[float], float], gain: float) -> tuple[float, float]:
    """Flow and pressure where the stack meets the system curve."""
    q = _bisect(lambda q: system(q) - stack(n, gain) * fan.pressure(q, s), 1e-6, 2 * fan.pq[-1][0] * s)
    return q, system(q)


def speed_for(fan: Fan, n: int, q: float, dp: float, gain: float, s_max: float = 3.0) -> float | None:
    """Speed ratio at which the stack gives dp at flow q; None above s_max. Above 1 the fan cannot really do it."""
    f = lambda s: stack(n, gain) * fan.pressure(q, s) - dp
    return None if f(s_max) < 0 else _bisect(f, 1e-3, s_max)
