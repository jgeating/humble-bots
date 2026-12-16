"""Draw-axis DFM check for a 3-axis milled part (RULES.md D1, P1-P4, S1).

Classifies every face of a solid against the cutter axis and lists what a 3-axis, two-op job cannot do with flat
end mills and drills alone:

- floor / wall: plane normal along or across the draw axis, cylinder with its axis along it (2.5-D: fine)
- drill:        cone with its axis along the draw axis (drill point, countersink, chamfer tool)
- side:         cylinder or cone with its axis across the draw axis (a hole or bore from the side: another setup)
- 3d:           sloped plane, torus, sphere, B-spline, or a cylinder across the axis that is not a hole (ball or bull-nose)
- sharp:        a straight concave edge along the draw axis with no radius (no rotating tool makes it)
- small_r:      a concave cylinder along the draw axis with radius < the smallest tool radius you name

Usage (any build123d / OCP python):
    python draw_check.py part.step --draw x [--min-r 1.6]

Or from Python: `report(solid, "x", min_r=1.6)` returns a dict. Facts only; a "3d" face may be a deliberate ball-mill
surface or a fillet a bull-nose tool makes, which the reviewer judges.
"""
from __future__ import annotations

import argparse
import json
from collections import Counter

import numpy as np
from OCP.BRepAdaptor import BRepAdaptor_Curve, BRepAdaptor_Surface
from OCP.BRepClass3d import BRepClass3d_SolidClassifier
from OCP.GeomAbs import GeomAbs_Cone, GeomAbs_Cylinder, GeomAbs_Line, GeomAbs_Plane
from OCP.gp import gp_Pnt
from OCP.TopAbs import TopAbs_IN, TopAbs_REVERSED

AX = {"x": (1, 0, 0), "y": (0, 1, 0), "z": (0, 0, 1)}
TOL = 1e-3


def _v(d):
    return np.array([d.X(), d.Y(), d.Z()])


def _inside(solid, p):
    c = BRepClass3d_SolidClassifier(solid.wrapped, gp_Pnt(*map(float, p)), 1e-6)
    return c.State() == TopAbs_IN


def classify(face, d):
    s = BRepAdaptor_Surface(face.wrapped)
    t = s.GetType()
    if t == GeomAbs_Plane:
        n = _v(s.Plane().Axis().Direction())
        c = abs(n @ d)
        if c > 1 - TOL:
            return "floor"
        return "wall" if c < TOL else "3d"
    if t in (GeomAbs_Cylinder, GeomAbs_Cone):
        ax = s.Cylinder().Axis() if t == GeomAbs_Cylinder else s.Cone().Axis()
        c = abs(_v(ax.Direction()) @ d)
        if c > 1 - TOL:
            return "wall" if t == GeomAbs_Cylinder else "drill"
        if c < TOL:
            # concave and closed-ish (a hole) -> side op; open convex or partial -> 3d surface
            # a concave, (nearly) full-turn, small surface is a hole from the side; anything else is a 3-D surface
            r = s.Cylinder().Radius() if t == GeomAbs_Cylinder else s.Cone().RefRadius()
            full = s.LastUParameter() - s.FirstUParameter() > 6.0          # radians
            concave = face.wrapped.Orientation() == TopAbs_REVERSED
            return "side" if (concave and full and r < 15) else "3d"
        return "3d"
    return "3d"


def sharp_edges(solid, d, eps=0.05):
    """Straight concave edges parallel to d between two faces (an inside corner no rotating tool can make)."""
    owners = {}
    for f in solid.faces():
        for e in f.edges():
            owners.setdefault(hash(e), [e, []])[1].append(f)
    out = []
    for e, fs in owners.values():
        c = BRepAdaptor_Curve(e.wrapped)
        if c.GetType() != GeomAbs_Line or abs(_v(c.Line().Direction()) @ d) < 1 - TOL:
            continue
        if len(fs) != 2:
            continue
        m = np.array(tuple(e.center()))
        n1, n2 = (np.array(tuple(f.normal_at(e.center()))) for f in fs)
        if abs(n1 @ n2) > 1 - TOL:
            continue
        a, b = m + eps * (n2 - n1), m + eps * (n1 - n2)
        if _inside(solid, a) and _inside(solid, b):
            out.append({"at": [round(float(v), 1) for v in m], "length": round(e.length, 1)})
    return out


def _concave_arc(solid, face, cy):
    """An arc is an inside corner when its centre (at the face's mid-height) is air; face orientation alone misleads."""
    c = np.array(tuple(face.center()))
    o, a = _v(cy.Axis().Location()), _v(cy.Axis().Direction())
    centre = o + ((c - o) @ a) * a
    return not _inside(solid, centre)


def small_radii(solid, d, min_r):
    out = []
    for f in solid.faces():
        s = BRepAdaptor_Surface(f.wrapped)
        if s.GetType() != GeomAbs_Cylinder:
            continue
        cy = s.Cylinder()
        if abs(_v(cy.Axis().Direction()) @ d) < 1 - TOL or cy.Radius() >= min_r:
            continue
        span = s.LastUParameter() - s.FirstUParameter()
        if span < 6.0 and _concave_arc(solid, f, cy):                      # a partial concave arc = an inside corner
            out.append({"r": round(cy.Radius(), 2), "at": [round(float(v), 1) for v in tuple(f.center())]})
    return out


def report(solid, draw, min_r=None):
    d = np.array(AX[draw], float)
    kinds, area = Counter(), Counter()
    worst = []
    for f in solid.faces():
        k = classify(f, d)
        kinds[k] += 1
        area[k] += f.area
        if k in ("3d", "side"):
            worst.append({"kind": k, "area": round(f.area, 1), "at": [round(float(v), 1) for v in tuple(f.center())]})
    bb = solid.bounding_box()
    size = [round(bb.size.X, 1), round(bb.size.Y, 1), round(bb.size.Z, 1)]
    r = {"draw": draw, "size": size, "stack_mm": round(float(np.abs(np.array(size) @ d)), 1),
         "faces": dict(kinds), "area_mm2": {k: round(v) for k, v in area.items()},
         "sharp_inside_edges": sharp_edges(solid, d),
         "non_2p5d": sorted(worst, key=lambda w: -w["area"])[:12]}
    if min_r:
        r["radius_below_tool"] = small_radii(solid, d, min_r)
    return r


if __name__ == "__main__":
    import build123d as bd
    ap = argparse.ArgumentParser()
    ap.add_argument("step")
    ap.add_argument("--draw", choices="xyz", required=True)
    ap.add_argument("--min-r", type=float)
    a = ap.parse_args()
    sol = max(bd.import_step(a.step).solids(), key=lambda s: s.volume)
    print(json.dumps(report(sol, a.draw, a.min_r), indent=1))
