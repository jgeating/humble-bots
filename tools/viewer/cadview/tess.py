"""build123d / Open CASCADE shapes to viewer meshes, with their real CAD edges.

    meshes, parts = collect([housing, {"shape": shaft, "color": "#b0b5ba", "mat": "steel"}, screws_compound])

Accepted items: any build123d Shape (a Compound with children is walked as an assembly, its labels becoming the
parts tree), a dict with "shape" and part fields (name, color, alpha, group, explode, mat, hidden), a
(points, triangles) pair, or a list of those. Repeated parts (the same geometry at different locations, such as
screws) are meshed once and placed by matrix.
"""
from __future__ import annotations

import hashlib
import json

import numpy as np

from .cvz import Mesh, Part

PALETTE = ["#9aa7b4", "#c8a26b", "#7d9e86", "#b48a8a", "#8c8fb8", "#a3a3a3", "#c9b25b", "#6f9bb0", "#b08cb0", "#93a96b"]


def _occ():
    from OCP.BRep import BRep_Tool
    from OCP.BRepAdaptor import BRepAdaptor_Curve
    from OCP.BRepLib import BRepLib
    from OCP.BRepMesh import BRepMesh_IncrementalMesh
    from OCP.BRepTools import BRepTools
    from OCP.GCPnts import GCPnts_TangentialDeflection
    from OCP.GeomAbs import GeomAbs_C0
    from OCP.TopAbs import TopAbs_EDGE, TopAbs_FACE, TopAbs_REVERSED
    from OCP.TopExp import TopExp, TopExp_Explorer
    from OCP.TopLoc import TopLoc_Location
    from OCP.TopoDS import TopoDS
    return locals()


def _as(o, kind):
    """TopoDS.Face_s in most OCP builds, TopoDS.Face in some."""
    t = o["TopoDS"]
    return getattr(t, kind + "_s", None) or getattr(t, kind)


def mesh_shape(topo, tol: float = 0.02, ang: float = 0.25, edges: bool = True) -> Mesh:
    """Triangles of an OCP TopoDS_Shape, welded, and its edges as polyline segments. tol: chord error in model
    units; ang: angle between neighbouring facets in radians (0.25: 25 facets round a circle)."""
    o = _occ()
    o["BRepTools"].Clean_s(topo)
    o["BRepMesh_IncrementalMesh"](topo, tol, False, ang, True)
    P, T, base = [], [], 0
    ex = o["TopExp_Explorer"](topo, o["TopAbs_FACE"])
    while ex.More():
        face = _as(o, "Face")(ex.Current())
        loc = o["TopLoc_Location"]()
        tri = o["BRep_Tool"].Triangulation_s(face, loc)
        if tri is not None:
            tr = loc.Transformation()
            n = tri.NbNodes()
            pts = np.empty((n, 3))
            for i in range(n):
                p = tri.Node(i + 1).Transformed(tr)
                pts[i] = (p.X(), p.Y(), p.Z())
            m = tri.NbTriangles()
            tt = np.empty((m, 3), np.int64)
            for i in range(m):
                a, b, c = tri.Triangle(i + 1).Get()
                tt[i] = (a, b, c)
            tt -= 1
            if face.Orientation() == o["TopAbs_REVERSED"]:
                tt = tt[:, [0, 2, 1]]
            P.append(pts)
            T.append(tt + base)
            base += n
        ex.Next()
    if not P:
        return Mesh(np.zeros((0, 3)), np.zeros((0, 3), np.int64))
    pos, tri = np.concatenate(P), np.concatenate(T)
    # weld points shared by neighbouring faces so the viewer can smooth across tangent faces
    key = np.round(pos / max(tol * 1e-3, 1e-7)).astype(np.int64)
    _, first, inv = np.unique(key, axis=0, return_index=True, return_inverse=True)
    pos, tri = pos[first], inv.reshape(-1)[tri]
    tri = tri[(tri[:, 0] != tri[:, 1]) & (tri[:, 1] != tri[:, 2]) & (tri[:, 2] != tri[:, 0])]
    sharp, soft = (_edges(topo, tol, ang, o) if edges else (None, None))
    return Mesh(pos.astype(np.float32), tri, sharp, soft)


def _edges(topo, tol, ang, o):
    """Each edge as segments; seams of closed faces and degenerate edges left out; edges where the two faces meet
    tangentially (fillet boundaries) apart, as `soft`."""
    from build123d import Shape
    o["BRepLib"].EncodeRegularity_s(topo, 1e-3)
    owners: dict = {}                                   # edge -> the faces it bounds (hash ignores orientation)
    for f in Shape.cast(topo).faces():
        for e in f.edges():
            owners.setdefault(hash(e), (e, []))[1].append(f.wrapped)
    sharp, soft = [], []
    for e_, fl in owners.values():
        e = e_.wrapped
        if o["BRep_Tool"].Degenerated_s(e):
            continue
        faces = fl
        if faces and any(o["BRep_Tool"].IsClosed_s(e, f) for f in faces):
            continue                                                       # a seam: not a real edge
        smooth = len(faces) == 2 and not faces[0].IsSame(faces[1]) and o["BRep_Tool"].Continuity_s(e, faces[0], faces[1]) != o["GeomAbs_C0"]
        try:
            c = o["BRepAdaptor_Curve"](e)
            d = o["GCPnts_TangentialDeflection"](c, ang, tol)
            pts = np.array([[q.X(), q.Y(), q.Z()] for q in (d.Value(k) for k in range(1, d.NbPoints() + 1))])
        except Exception:
            continue
        if len(pts) < 2:
            continue
        seg = np.stack([pts[:-1], pts[1:]], 1)
        (soft if smooth else sharp).append(seg)
    cat = lambda L: np.concatenate(L).astype(np.float32) if L else None
    return cat(sharp), cat(soft)


def _hex(color) -> str | None:
    if color is None:
        return None
    if isinstance(color, str):
        return color
    try:
        t = color.to_tuple() if hasattr(color, "to_tuple") else tuple(color)
        return "#%02x%02x%02x" % tuple(int(round(max(0, min(1, v)) * 255)) for v in t[:3])
    except Exception:
        return None


def _alpha(color) -> float | None:
    try:
        t = color.to_tuple() if hasattr(color, "to_tuple") else None
        return float(t[3]) if t and len(t) > 3 else None
    except Exception:
        return None


def _fingerprint(shape) -> str:
    """What the geometry is, not how it was meshed: box, volume and area, rounded."""
    bb = shape.bounding_box()
    v = [bb.min.X, bb.min.Y, bb.min.Z, bb.max.X, bb.max.Y, bb.max.Z]
    try:
        v += [abs(shape.volume), shape.area]
    except Exception:
        pass
    return json.dumps([round(x, 3) for x in v])


def _matrix(loc) -> list[float]:
    t = loc.wrapped.Transformation()
    return [t.Value(r, c) for r in (1, 2, 3) for c in (1, 2, 3, 4)] + [0.0, 0.0, 0.0, 1.0]


def _leaves(obj, group="", inherited=None):
    """(shape, name, group, color) for every leaf of a build123d assembly."""
    kids = list(getattr(obj, "children", ()) or ())
    label = getattr(obj, "label", "") or ""
    color = getattr(obj, "color", None) or inherited
    if kids:
        g = f"{group}/{label}".strip("/") if label else group
        for k in kids:
            yield from _leaves(k, g, color)
    else:
        yield obj, label, group, color


def collect(items, tol: float = 0.02, ang: float = 0.25, edges: bool = True, instance: bool = True):
    """Meshes and parts for encode(). Returns (meshes, parts)."""
    from build123d import Location, Shape

    if not isinstance(items, (list, tuple)):
        items = [items]
    meshes, parts, cache = [], [], {}

    def add_mesh(m: Mesh) -> int:
        meshes.append(m)
        return len(meshes) - 1

    def add(obj, spec: dict):
        k = len(parts)
        if isinstance(obj, tuple) and len(obj) == 2:                 # (points, triangles)
            mi = add_mesh(Mesh(np.asarray(obj[0], np.float32), np.asarray(obj[1], np.int64)))
            parts.append(Part(name=spec.get("name") or f"mesh {k + 1}", mesh=mi, color=spec.get("color") or PALETTE[k % len(PALETTE)],
                              alpha=spec.get("alpha", 1.0), group=spec.get("group", ""), explode=spec.get("explode"), mat=spec.get("mat", ""),
                              hidden=spec.get("hidden", False)))
            return
        for shape, label, group, color in _leaves(obj, spec.get("group", ""), None):
            if not isinstance(shape, Shape) or shape.wrapped is None or shape.wrapped.IsNull():
                continue
            name = spec.get("name") if spec.get("name") and not getattr(obj, "children", None) else (label or spec.get("name") or f"part {len(parts) + 1}")
            col = spec.get("color") or _hex(color) or PALETTE[len(parts) % len(PALETTE)]
            alpha = spec.get("alpha", _alpha(color) if color is not None else None)
            alpha = 1.0 if alpha is None else alpha
            # mesh the part where it was made (no placement) and place it by its location in the whole assembly
            loc = getattr(shape, "global_location", None) or shape.location
            base = Shape.cast(shape.wrapped.Located(Location().wrapped))
            key = _fingerprint(base) if instance else f"_{len(parts)}"
            if key not in cache:
                cache[key] = add_mesh(mesh_shape(base.wrapped, spec.get("tol", tol), spec.get("ang", ang), edges))
            mi = cache[key]
            matrix = _matrix(loc) if loc is not None else None
            if matrix and np.allclose(matrix, np.eye(4).reshape(-1)):
                matrix = None
            h = hashlib.sha1((key + json.dumps(matrix and [round(v, 4) for v in matrix]) + col + str(alpha)).encode()).hexdigest()[:10]
            parts.append(Part(name=name, mesh=mi, color=col, alpha=alpha, group=group, matrix=matrix, explode=spec.get("explode"),
                              mat=spec.get("mat", ""), hash=h, hidden=spec.get("hidden", False)))

    for it in items:
        if isinstance(it, dict):
            add(it["shape"] if "shape" in it else (it["points"], it["triangles"]), it)
        else:
            add(it, {})
    return meshes, parts
