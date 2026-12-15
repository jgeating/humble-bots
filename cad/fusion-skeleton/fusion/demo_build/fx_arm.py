"""Demo arm, steps 3-5: link skeletons, link parts, link assemblies and the arm assembly (see fx.py for how to run).
Frames come from arm3c_frames.json, written by `python -m skeleton frames examples/arm3_coincident.yaml`."""
import json
import math
import os

import adsk.core
import adsk.fusion

from fx import (ACT, CM, HERE, VI, app, appearance, colour, dim_diameter, find_file, finish, keep_active, material, new_doc, pt)


# ---------- step 3: link skeletons (layout sketch, frame triads, actuator interface holders) ----------

LINKS = {"L0": "base", "L1": "turret", "L2": "upper arm", "L3": "forearm"}
ACT_OF = {"J1": "ACT50", "J2": "ACT50", "J3": "ACT40"}
DISTAL = {"L0": "J1", "L1": "J2", "L2": "J3", "L3": "J4"}
PROXIMAL = {"L1": "J1", "L2": "J2", "L3": "J3"}
TRIAD = {"x": 10.0, "y": 10.0, "z": 20.0}


def cframes():
    with open(os.path.join(HERE, "arm3c_frames.json")) as f:
        return json.load(f)


def axes(rpy):
    r, p, y = (math.radians(a) for a in rpy)
    cr, sr, cp, sp, cy, sy = math.cos(r), math.sin(r), math.cos(p), math.sin(p), math.cos(y), math.sin(y)
    R = [[cy * cp, cy * sp * sr - sy * cr, cy * sp * cr + sy * sr],
         [sy * cp, sy * sp * sr + cy * cr, sy * sp * cr - cy * sr],
         [-sp, cp * sr, cp * cr]]
    return {k: [R[0][i], R[1][i], R[2][i]] for i, k in enumerate("xyz")}


def matrix(xyz, rpy):
    ax = axes(rpy)
    m = adsk.core.Matrix3D.create()
    m.setWithCoordinateSystem(pt(*xyz), *(adsk.core.Vector3D.create(*ax[k]) for k in "xyz"))
    return m


def triad(root, name, xyz, rpy):
    ax = axes(rpy)
    sk = root.sketches.add(root.xYConstructionPlane)
    sk.name = "F_" + name
    o = sk.modelToSketchSpace(pt(*xyz))
    first = None
    for k in "xyz":
        tip = [xyz[i] + ax[k][i] * TRIAD[k] for i in range(3)]
        ln = sk.sketchCurves.sketchLines.addByTwoPoints(first.startSketchPoint if first else o,
                                                        sk.modelToSketchSpace(pt(*tip)))
        ln.attributes.add("fsk", "axis", k)
        first = first or ln
    for ln in sk.sketchCurves.sketchLines:
        ln.isFixed = True
    return sk


def layout(root, lid, end):
    """One line from the link origin (its proximal joint) to its distal joint, in whichever origin plane holds it.
    Dimensioned by its two components, so a person edits the link by typing a number."""
    x, y, z = end
    if abs(y) < 1e-9:
        plane, a, b, an, bn = root.xZConstructionPlane, x, z, "x", "z"
    elif abs(x) < 1e-9:
        plane, a, b, an, bn = root.yZConstructionPlane, y, z, "y", "z"
    else:
        plane, a, b, an, bn = root.xYConstructionPlane, x, y, "x", "y"
    sk = root.sketches.add(plane)
    sk.name = f"{lid} layout"
    o = sk.originPoint
    p_end = sk.modelToSketchSpace(pt(*end))
    ln = sk.sketchCurves.sketchLines.addByTwoPoints(o, adsk.core.Point3D.create(p_end.x * 1.03 + 0.01, p_end.y * 0.97 + 0.01, 0))
    ln.isConstruction = False
    dims, cons = sk.sketchDimensions, sk.geometricConstraints
    H, V = adsk.fusion.DimensionOrientations.HorizontalDimensionOrientation, adsk.fusion.DimensionOrientations.VerticalDimensionOrientation
    for val, orient, nm in ((p_end.x, H, an), (p_end.y, V, bn)):
        if abs(val) < 1e-6:
            (cons.addVertical if orient == H else cons.addHorizontal)(ln)
        else:
            d = dims.addDistanceDimension(o, ln.endSketchPoint, orient,
                                          adsk.core.Point3D.create(p_end.x / 2 + 0.8, p_end.y / 2 + 0.8, 0))
            d.parameter.value = abs(val)
            d.parameter.name = f"{lid}_{nm}"
    return sk


def holder(root, label, xyz, rpy, source):
    occ = root.occurrences.addNewComponent(matrix(xyz, rpy))
    occ.component.name = label
    occ.isGroundToParent = False
    src = app().documents.open(find_file(source), False)
    try:
        sdes = adsk.fusion.Design.cast(src.products.itemByProductType("DesignProductType"))
        sroot = sdes.rootComponent
        ents = [sroot.sketches.item(i) for i in range(sroot.sketches.count)]
        ents += [sroot.constructionPlanes.item(i) for i in range(sroot.constructionPlanes.count)]
        des = adsk.fusion.Design.cast(app().activeProduct)
        occ.activate()          # Derive goes into the ACTIVE component, whatever collection add() is called on
        di = occ.component.features.deriveFeatures.createInput(sdes)
        di.sourceEntities = ents
        di.isPlaceObjectsAtOrigin = True   # else the sketches keep their source position and ignore the holder's frame
        occ.component.features.deriveFeatures.add(di)
        des.activateRootComponent()
    finally:
        src.close(False)
    occ.isGrounded = True
    return occ


@keep_active
def link_skeleton(lid):
    fr = {f["name"]: f for f in cframes()["links"][lid]["frames"]}
    name = f"{lid} {LINKS[lid]} Skeleton"
    doc, des = new_doc(name)
    root = des.rootComponent
    j = DISTAL[lid]
    lay = layout(root, lid, fr[j]["xyz"])
    made = [lay.name]
    for n, f in fr.items():
        if n in ("origin",) or n.endswith("_act"):
            continue
        made.append(triad(root, n, f["xyz"], f["rpy"]).name)
    if j in ACT_OF and f"{j}_act" in fr:
        a = fr[f"{j}_act"]
        holder(root, f"{j} mount ({ACT_OF[j]})", a["xyz"], a["rpy"], f"{ACT_OF[j]} Mount Skeleton")
        made.append(f"{j} mount holder")
    if lid in PROXIMAL:
        jp = PROXIMAL[lid]
        a = fr[f"{jp}_act"]
        holder(root, f"{jp} output ({ACT_OF[jp]})", a["xyz"], a["rpy"], f"{ACT_OF[jp]} Output Skeleton")
        made.append(f"{jp} output holder")
    print(json.dumps({"doc": name, "made": made, "layout_constrained": lay.isFullyConstrained}))
    finish(doc, des, name, "agent-fusion", "link skeleton (demo arm, coincident actuators)")


# ---------- step 4: link parts, each deriving its link skeleton once ----------

def derive_link_skeleton(root, lid):
    """One Derive of the whole link skeleton: its sketches plus the holder components (with their derived interfaces)."""
    src = app().documents.open(find_file(f"{lid} {LINKS[lid]} Skeleton"), False)
    try:
        sdes = adsk.fusion.Design.cast(src.products.itemByProductType("DesignProductType"))
        sroot = sdes.rootComponent
        ents = [sroot.sketches.item(i) for i in range(sroot.sketches.count)]
        if FLAT:   # the holders' sketches and planes as proxies: they land in the part's root and keep updating
            for i in range(sroot.occurrences.count):
                o = sroot.occurrences.item(i)
                ents += [s.createForAssemblyContext(o) for s in o.component.sketches]
                ents += [pl.createForAssemblyContext(o) for pl in o.component.constructionPlanes]
        else:      # the holder occurrences: their placement is copied once and then FREEZES (2026-12-15 test)
            ents += [sroot.occurrences.item(i) for i in range(sroot.occurrences.count)]
        di = root.features.deriveFeatures.createInput(sdes)
        di.sourceEntities = ents
        f = root.features.deriveFeatures.add(di)
        f.name = f"Derive {lid} skeleton"
        return f
    finally:
        src.close(False)


# Plates of each link part. A centre is ("iface", holder, sketch) = the centre of that interface's biggest circle,
# ("triad", sketch) = a frame origin, or ("along", sketch, mm) = a point on a projected layout line, mm from the
# previous centre. Holes are the interface sketches' bolt holes, projected.
PLATES = {
    "L0": [{"plane": ("J1 mount (ACT50)", "Mount face"), "t": -10,
            "centres": [(("iface", "J1 mount (ACT50)", "Mount interface"), 120)],
            "holes": [("J1 mount (ACT50)", "Mount interface")]}],
    "L1": [{"plane": ("J1 output (ACT50)", "Output face"), "t": 10,
            "centres": [(("iface", "J1 output (ACT50)", "Output interface"), 80)],
            "holes": [("J1 output (ACT50)", "Output interface")]},
           {"plane": ("J2 mount (ACT50)", "Mount face"), "t": -10,
            "centres": [(("iface", "J2 mount (ACT50)", "Mount interface"), 70), (("along", "L1 layout", 55), 70)],
            "holes": [("J2 mount (ACT50)", "Mount interface")]}],
    "L2": [{"plane": ("J2 output (ACT50)", "Output face"), "t": 10,
            "centres": [(("iface", "J2 output (ACT50)", "Output interface"), 76),
                        (("iface", "J3 mount (ACT40)", "Mount interface"), 60)],
            "holes": [("J2 output (ACT50)", "Output interface"), ("J3 mount (ACT40)", "Mount interface")]}],
    "L3": [{"plane": ("J3 output (ACT40)", "Output face"), "t": 10,
            "centres": [(("iface", "J3 output (ACT40)", "Output interface"), 52), (("triad", "F_J4"), 44)],
            "holes": [("J3 output (ACT40)", "Output interface")]}],
}


FLAT = True


def find_iface(root, holder, kind, name):
    """(entity, occurrence or None): a holder's sketch or plane, inside the holder, or flat in root after a FLAT derive.
    Flat names: Fusion keeps the source names; with two holders of the same kind the first one wins."""
    try:
        o = occ_named(root, holder)
        coll = o.component.sketches if kind == "sketch" else o.component.constructionPlanes
        return next(e for e in coll if e.name.startswith(name)), o
    except (KeyError, StopIteration):
        coll = root.sketches if kind == "sketch" else root.constructionPlanes
        return next(e for e in coll if e.name.startswith(name)), None


def occ_named(root, prefix):
    for o in root.allOccurrences:
        if o.component.name.startswith(prefix):
            return o
    raise KeyError(prefix)


def proxy(ent, occ):
    return ent.createForAssemblyContext(occ)


def tangent_pair(sk, a, b):
    """The two outer tangent lines between circles a and b, constrained tangent and ending on the circles."""
    pa, pb = a.centerSketchPoint.geometry, b.centerSketchPoint.geometry
    ra, rb = a.radius, b.radius
    dx, dy = pb.x - pa.x, pb.y - pa.y
    d = math.hypot(dx, dy)
    ux, uy = dx / d, dy / d
    c = (ra - rb) / d
    s = math.sqrt(max(0.0, 1 - c * c))
    cons = sk.geometricConstraints
    for sign in (1, -1):
        nx, ny = c * ux - sign * s * uy, c * uy + sign * s * ux
        p1 = adsk.core.Point3D.create(pa.x + ra * nx, pa.y + ra * ny, 0)
        p2 = adsk.core.Point3D.create(pb.x + rb * nx, pb.y + rb * ny, 0)
        ln = sk.sketchCurves.sketchLines.addByTwoPoints(p1, p2)
        cons.addCoincident(ln.startSketchPoint, a)
        cons.addCoincident(ln.endSketchPoint, b)
        cons.addTangent(ln, a)
        cons.addTangent(ln, b)


def plate(root, lid, k, spec, body=None):
    pl, hocc = find_iface(root, spec["plane"][0], "plane", spec["plane"][1])
    sk = root.sketches.add(proxy(pl, hocc) if hocc else pl)
    sk.name = f"{lid} plate {k + 1}"
    circles, prev = [], None
    for (kind, *ref), dia in spec["centres"]:
        if kind == "iface":
            src, o = find_iface(root, ref[0], "sketch", ref[1])
            big = max((c for c in src.sketchCurves.sketchCircles if not c.isConstruction), key=lambda c: c.radius)
            pc = sk.project(proxy(big, o) if o else big).item(0)
            pc.isConstruction = True
            centre = pc.centerSketchPoint
        elif kind == "triad":
            src = next(s for s in root.sketches if s.name.startswith(ref[0]))
            centre = sk.project(src.sketchCurves.sketchLines.item(0).startSketchPoint).item(0)
        else:   # along a projected layout line, a dimensioned distance from the previous centre
            src = next(s for s in root.sketches if s.name.startswith(ref[0]))
            pl_line = sk.project(src.sketchCurves.sketchLines.item(0)).item(0)
            pl_line.isConstruction = True
            g0, g1 = pl_line.startSketchPoint.geometry, pl_line.endSketchPoint.geometry
            pg = prev.geometry
            far = g0 if pg.distanceTo(g0) > pg.distanceTo(g1) else g1
            v = adsk.core.Vector3D.create(far.x - pg.x, far.y - pg.y, 0)
            v.normalize()
            v.scaleBy(ref[1] / CM)
            guess = adsk.core.Point3D.create(pg.x + v.x * 1.05, pg.y + v.y * 1.05, 0)
            centre = sk.sketchPoints.add(guess)
            sk.geometricConstraints.addCoincident(centre, pl_line)
            dd = sk.sketchDimensions.addDistanceDimension(prev, centre, adsk.fusion.DimensionOrientations.AlignedDimensionOrientation,
                                                          adsk.core.Point3D.create(guess.x + 1, guess.y + 1, 0))
            dd.parameter.value = ref[1] / CM
            dd.parameter.name = f"{lid}_p{k + 1}_reach"
        cg = centre.geometry
        if centre.isReference:   # own centre point, constrained onto the projected one: a circle that SHARES a
            own = sk.sketchPoints.add(adsk.core.Point3D.create(cg.x + 0.05, cg.y + 0.05, 0))  # projected point keeps
            sk.geometricConstraints.addCoincident(own, centre)  # its old geometry after an update (2707.1.23)
            centre = own
        c = sk.sketchCurves.sketchCircles.addByCenterRadius(centre, dia / 2 / CM)
        dim_diameter(sk, c, f"{lid}_p{k + 1}_d{len(circles) + 1}", adsk.core.Point3D.create(cg.x + dia / 30, cg.y + dia / 30, 0))
        circles.append(c)
        prev = centre
    for a, b in zip(circles, circles[1:]):
        tangent_pair(sk, a, b)
    for hname, sname in spec["holes"]:
        src, o = find_iface(root, hname, "sketch", sname)
        for c in src.sketchCurves.sketchCircles:
            if not c.isConstruction and c.radius * 2 * CM < 5:
                sk.project(proxy(c, o) if o else c)
    profs = adsk.core.ObjectCollection.create()
    for p in sk.profiles:
        if p.areaProperties().area > 0.5:
            profs.add(p)
    ext = root.features.extrudeFeatures
    op = adsk.fusion.FeatureOperations
    ei = ext.createInput(profs, op.JoinFeatureOperation if body else op.NewBodyFeatureOperation)
    ei.setDistanceExtent(False, VI.createByString(f"{spec['t']} mm"))
    if body:
        ei.participantBodies = [body]
    f = ext.add(ei)
    return f.bodies.item(0), sk.isFullyConstrained


@keep_active
def dress_actuators():
    """Materials on the placeholder actuators (saved as a new version)."""
    out = {}
    for t in ACT:
        doc = app().documents.open(find_file(f"{t} (bought, placeholder)"), True)
        des = adsk.fusion.Design.cast(doc.products.itemByProductType("DesignProductType"))
        for b in des.rootComponent.bRepBodies:
            b.material = material("Steel")
            colour(des, b, "actuator housing" if b.name == "Housing" else "output flange")
        out[t] = [b.name for b in des.rootComponent.bRepBodies]
        doc.save("materials")
        doc.close(False)
    print(json.dumps(out))


def check_part(lid):
    doc = app().documents.open(find_file(f"{lid} {LINKS[lid]}"), False)
    des = adsk.fusion.Design.cast(doc.products.itemByProductType("DesignProductType"))
    b = des.rootComponent.bRepBodies.item(0)
    cyl = sum(1 for f in b.faces if f.geometry.surfaceType == adsk.core.SurfaceTypes.CylinderSurfaceType)
    bb = b.boundingBox
    r = {"lid": lid, "faces": b.faces.count, "cylindrical": cyl, "volume_cm3": round(b.volume, 1),
         "bbox_mm": [[round(v * CM, 1) for v in bb.minPoint.asArray()], [round(v * CM, 1) for v in bb.maxPoint.asArray()]]}
    doc.close(False)
    return r


@keep_active
def link_part(lid):
    name = f"{lid} {LINKS[lid]}"
    doc, des = new_doc(name)
    root = des.rootComponent
    derive_link_skeleton(root, lid)
    body, ok = None, []
    for k, spec in enumerate(PLATES[lid]):
        body, fc = plate(root, lid, k, spec, body)
        ok.append(fc)
    body.name = f"{LINKS[lid]} plate"
    body.material = material("Aluminum 6061")
    colour(des, body, "link plate")
    for o in root.allOccurrences:          # derived skeleton stays in the part, hidden
        o.isLightBulbOn = False
    for s in root.sketches:
        if not s.name.startswith(f"{lid} plate"):
            s.isLightBulbOn = False
    print(json.dumps({"doc": name, "plates_fully_constrained": ok, "volume_cm3": round(body.volume, 2)}))
    finish(doc, des, name, "agent-fusion", "link part (demo arm), built from its link skeleton")


# ---------- step 5: link assemblies and the arm assembly ----------

def insert(root, name, xyz=(0, 0, 0), rpy=(0, 0, 0), visible=True):
    df = find_file(name)
    if df is None:
        raise FileNotFoundError(name)
    occ = root.occurrences.addByInsert(df, matrix(xyz, rpy), True)
    occ.isLightBulbOn = visible
    return occ


@keep_active
def link_asm(lid):
    fr = {f["name"]: f for f in cframes()["links"][lid]["frames"]}
    name = f"{lid} {LINKS[lid]} Asm"
    doc, des = new_doc(name)
    root = des.rootComponent
    insert(root, f"{lid} {LINKS[lid]} Skeleton", visible=False)
    insert(root, f"{lid} {LINKS[lid]}")
    j = DISTAL[lid]
    if j in ACT_OF:                       # the actuator this link carries: counts toward its mass
        a = fr[f"{j}_act"]
        occ = insert(root, f"{ACT_OF[j]} (bought, placeholder)", a["xyz"], a["rpy"])
        occ.component.name  # referenced component keeps its own name; the occurrence tags the joint
        occ.attributes.add("fsk", "actuator", j)
    if lid in PROXIMAL:                   # preview of the actuator driving this link: mate check only, hidden, no mass
        jp = PROXIMAL[lid]
        a = fr[f"{jp}_act"]
        occ = insert(root, f"{ACT_OF[jp]} (bought, placeholder)", a["xyz"], a["rpy"], visible=False)
        occ.attributes.add("fsk", "preview", jp)
    for o in root.occurrences:
        o.isGrounded = True
    print(json.dumps({"doc": name, "occurrences": [o.name for o in root.occurrences]}))
    finish(doc, des, name, "agent-fusion", "link assembly (demo arm)")


@keep_active
def arm_skeleton():
    name = "Arm Skeleton"
    doc, des = new_doc(name)
    root = des.rootComponent
    for f in cframes()["top"]:
        triad(root, f["name"], f["xyz"], f["rpy"])
    finish(doc, des, name, "agent-fusion", "top skeleton: every joint frame, global, zero pose (computed)")
    print(name)


@keep_active
def arm_asm():
    name = "Arm Asm"
    top = {f["name"]: f for f in cframes()["top"]}
    doc, des = new_doc(name)
    root = des.rootComponent
    insert(root, "Arm Skeleton", visible=False)
    for lid in LINKS:
        if lid == "L0":
            insert(root, f"{lid} {LINKS[lid]} Asm")
        else:
            f = top[PROXIMAL[lid]]
            insert(root, f"{lid} {LINKS[lid]} Asm", f["xyz"], f["rpy"])
    for o in root.occurrences:
        o.isGrounded = True
    print(json.dumps({"doc": name, "occurrences": [o.name for o in root.occurrences]}))
    finish(doc, des, name, "agent-fusion", "demo arm top assembly")
