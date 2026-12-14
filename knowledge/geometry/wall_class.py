"""Wall classification and fastener-head tangency (owner rule HFB-0002, 2026-11-08).

A *local* wall is the point-like minimum where a hole or head circle meets a flat
or a much larger circle: the material thickens quickly away from the minimum.
A *long* (structural) wall keeps its minimum thickness over a length. The owner
allows local walls down to the absolute floor; long walls keep the structural floor.
A fastener head's OD may be tangent to a part OD or wall edge (zero margin, never negative).

Floors are read by the caller from projects/<p>/params/drc_rules.yaml
(wall_abs_min_mm, wall_struct_min_mm); defaults here are example values and exist only for tests.
"""
from __future__ import annotations

import math
from dataclasses import dataclass

WALL_ABS_MIN_MM = 0.80
WALL_STRUCT_MIN_MM = 1.50
# "Much larger circle" (owner's words): r_big >= LARGE_RATIO * r_hole. The ratio is
# Claude's engineering reading, not the owner's number; a reviewer may tighten it.
# Two circles of similar size (e.g. hole-to-hole webs) stay "long": conservative.
LARGE_RATIO = 3.0


@dataclass(frozen=True)
class WallCheck:
    t_min_mm: float          # minimum wall thickness
    thin_span_mm: float      # length over which the wall is thinner than the structural floor
    kind: str                # "local" | "long"
    floor_mm: float
    ok: bool


def thin_span_hole_vs_circle(r_hole: float, d_centres: float, r_big: float, t_floor: float,
                             outer: bool = True) -> float:
    """Chord length of the hole circle over which the wall to a concentric-ish large circle is < t_floor.

    Hole of radius r_hole, centre at distance d_centres from the centre of a large circle r_big.
    outer=True: the large circle is an outside edge (wall = r_big - |p|); False: an inside bore (wall = |p| - r_big).
    Wall at hole-surface point p(phi) measured radially to the large circle. Exact geometry, sampled.
    """
    n = 3600
    thin = 0
    for i in range(n):
        phi = 2 * math.pi * i / n
        x = d_centres + r_hole * math.cos(phi)
        y = r_hole * math.sin(phi)
        rho = math.hypot(x, y)
        w = (r_big - rho) if outer else (rho - r_big)
        if w < t_floor:
            thin += 1
    return 2 * math.pi * r_hole * thin / n


def classify_hole_wall(r_hole: float, d_centres: float, r_big: float, outer: bool = True,
                       t_abs: float = WALL_ABS_MIN_MM, t_struct: float = WALL_STRUCT_MIN_MM) -> WallCheck:
    """Wall between a hole (r_hole at d_centres) and a large circle r_big; classify and check."""
    if r_big <= 0 or r_hole <= 0:
        raise ValueError("radii must be positive; model a flat as a very large r_big")
    t_min = (r_big - d_centres - r_hole) if outer else (d_centres - r_hole - r_big)
    span = thin_span_hole_vs_circle(r_hole, d_centres, r_big, t_struct, outer)  # reported, not used to classify
    kind = "local" if r_big >= LARGE_RATIO * r_hole else "long"
    floor = t_abs if kind == "local" else t_struct
    return WallCheck(t_min, span, kind, floor, t_min >= floor - 1e-9)


def head_tangency_ok(r_head: float, d_centre: float, r_edge: float, outer: bool = True) -> bool:
    """Head OD may touch the edge (zero margin) but never cross it."""
    margin = (r_edge - d_centre - r_head) if outer else (d_centre - r_head - r_edge)
    return margin >= -1e-9


def long_wall_check(t_min: float, t_struct: float = WALL_STRUCT_MIN_MM) -> WallCheck:
    """Sleeves, rims, webs, bearing seats: thickness constant along the feature, always structural."""
    return WallCheck(t_min, math.inf, "long", t_struct, t_min >= t_struct - 1e-9)
