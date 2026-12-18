"""Section properties of a solid at a planar cut (build123d / OCP). Ranks bracket shapes; it is not a stiffness solve."""
from __future__ import annotations

import build123d as bd


def section(solid, origin, normal, size=1000.0):
    """Cut `solid` with the plane through `origin` with `normal`. Returns area A (mm^2), the centroid, and the inertia
    tensor of the cut about its centroid in world axes (mm^4): I[i][i] is the second moment about world axis i."""
    from OCP.BRepAlgoAPI import BRepAlgoAPI_Common
    from OCP.BRepGProp import BRepGProp
    from OCP.GProp import GProp_GProps
    f = bd.Plane(origin=origin, z_dir=normal) * bd.Rectangle(size, size)
    s = BRepAlgoAPI_Common(solid.wrapped, f.wrapped).Shape()
    g = GProp_GProps()
    BRepGProp.SurfaceProperties_s(s, g)
    m, c = g.MatrixOfInertia(), g.CentreOfMass()
    return {"A": g.Mass(), "centroid": (c.X(), c.Y(), c.Z()),
            "I": [[m.Value(i, j) for j in (1, 2, 3)] for i in (1, 2, 3)]}
