"""Cell-outline checks for sketch-built stator cells (owner rule HFB-0038, 2026-11-09).

The owner rejected geometry with "sharp edges everywhere" and "a plethora of random
holes". A real cell is a closed chain of lines and tangent arcs (no vertex anywhere),
every arc at or above a process radius, and every hole carries a named purpose.

Input is the cell-file form of REQ-0041 (mm, tooth axis = +y):
  line: {"type": "line", "p0": [x, y], "p1": [x, y]}
  arc:  {"type": "arc", "c": [x, y], "r": r, "p0": [x, y], "p1": [x, y], "ccw": bool}
  hole: {"family": str, "c": [x, y], "d": float, "purpose": str}
check_chain() returns findings instead of raising so a report can list all of them.
Tolerances are geometric, not process limits: the caller supplies r_min_mm from the
fab rules in projects/<p>/params/.
"""
from __future__ import annotations

import math
from dataclasses import dataclass, field

POS_TOL_MM = 1e-3      # joint gap / arc-radius mismatch tolerated as round-off
ANGLE_TOL_DEG = 0.5    # tangent kink above this is a vertex (G0 joint, not G1)


@dataclass
class ChainReport:
    name: str
    n: int
    closed: bool
    vertices: list = field(default_factory=list)   # (joint index, kink deg)
    gaps: list = field(default_factory=list)       # (joint index, gap mm)
    bad_arcs: list = field(default_factory=list)   # (index, |p-c| - r mm)
    small_radii: list = field(default_factory=list)  # (index, r mm)
    r_min_mm: float = math.inf
    shortest_edge_mm: float = math.inf

    @property
    def ok(self) -> bool:
        return self.closed and not (self.vertices or self.gaps or self.bad_arcs or self.small_radii)


def _sub(a, b):
    return (a[0] - b[0], a[1] - b[1])


def _norm(v):
    return math.hypot(v[0], v[1])


def _unit(v):
    n = _norm(v)
    if n == 0.0:
        raise ValueError("zero-length primitive")
    return (v[0] / n, v[1] / n)


def _tangent(prim, at_end: bool):
    """Unit direction of travel at the start (at_end=False) or end of a primitive."""
    if prim["type"] == "line":
        return _unit(_sub(prim["p1"], prim["p0"]))
    if prim["type"] == "arc":
        p = prim["p1"] if at_end else prim["p0"]
        rx, ry = _unit(_sub(p, prim["c"]))
        return (-ry, rx) if prim.get("ccw", True) else (ry, -rx)
    raise ValueError(f"unknown primitive type {prim['type']!r}")


def _length(prim) -> float:
    if prim["type"] == "line":
        return _norm(_sub(prim["p1"], prim["p0"]))
    a0 = math.atan2(*reversed(_sub(prim["p0"], prim["c"])))
    a1 = math.atan2(*reversed(_sub(prim["p1"], prim["c"])))
    sweep = (a1 - a0) if prim.get("ccw", True) else (a0 - a1)
    sweep %= 2 * math.pi
    if sweep == 0.0:
        sweep = 2 * math.pi  # full circle
    return prim["r"] * sweep


def check_chain(prims: list, r_min_mm: float, name: str = "chain") -> ChainReport:
    """Closed-chain, G1-tangency, arc-consistency and process-radius check."""
    if not prims:
        raise ValueError(f"{name}: empty chain")
    rep = ChainReport(name=name, n=len(prims), closed=True)
    for i, p in enumerate(prims):
        rep.shortest_edge_mm = min(rep.shortest_edge_mm, _length(p))
        if p["type"] == "arc":
            for q in (p["p0"], p["p1"]):
                err = _norm(_sub(q, p["c"])) - p["r"]
                if abs(err) > POS_TOL_MM:
                    rep.bad_arcs.append((i, err))
                    break
            rep.r_min_mm = min(rep.r_min_mm, p["r"])
            if p["r"] < r_min_mm:
                rep.small_radii.append((i, p["r"]))
    for i in range(len(prims)):
        a, b = prims[i], prims[(i + 1) % len(prims)]
        gap = _norm(_sub(b["p0"], a["p1"]))
        if gap > POS_TOL_MM:
            if i == len(prims) - 1:
                rep.closed = False
            rep.gaps.append((i, gap))
            continue
        ta, tb = _tangent(a, True), _tangent(b, False)
        dot = max(-1.0, min(1.0, ta[0] * tb[0] + ta[1] * tb[1]))
        kink = math.degrees(math.acos(dot))
        if kink > ANGLE_TOL_DEG:
            rep.vertices.append((i, kink))
    return rep


def check_holes(holes: list) -> list:
    """Every hole needs a family, a purpose and a positive diameter (HFB-0038)."""
    bad = []
    for i, h in enumerate(holes):
        if not str(h.get("family", "")).strip() or not str(h.get("purpose", "")).strip():
            bad.append((i, "no family/purpose"))
        elif not h.get("d", 0) > 0:
            bad.append((i, "non-positive diameter"))
    return bad


def check_cell(cell: dict, r_min_mm: float) -> dict:
    """Run every check on a REQ-0041 cell file; returns {key: ChainReport | list}."""
    out = {k: check_chain(cell[k], r_min_mm, k) for k in ("tooth", "coil", "board") if cell.get(k)}
    out["holes"] = check_holes(cell.get("holes", []))
    return out
