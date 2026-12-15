"""Build the demo arm (examples/arm3.yaml) in Fusion as a test of METHOD.md. Runs inside Fusion through the MCP
`script` operation, one step per call:

    import sys; sys.path.insert(0, "<this folder>"); import fx, fx_arm, importlib
    importlib.reload(fx); importlib.reload(fx_arm); fx.<step>()  or  fx_arm.<step>(...)

Steps, in order: fx.act_skeletons, fx.fix_act_patterns (only for skeletons built before rays() existed),
fx.act_bodies, fx.dress_actuators, fx_arm.link_skeleton(lid), fx_arm.link_part(lid), fx_arm.link_asm(lid),
fx_arm.arm_skeleton, fx_arm.arm_asm. Wait a few seconds between a save and anything that opens or inserts that file.

Every document goes into FOLDER of PROJECT and nowhere else. Each step activates its own document and gives the
previously active one back. Values: mm and deg here, cm and rad inside Fusion.
"""
import json
import math
import os

import adsk.core
import adsk.fusion

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT = "Robotics"
FOLDER = ["agentic", "CAD tests", "Arm test 1"]
CM = 10.0
VI = adsk.core.ValueInput
P3 = adsk.core.Point3D

# Made-up demo actuators: outside diameter, mount and output faces (z in the actuator frame), bolt circles.
ACT = {
    "ACT50": {"od": 59.0, "mount_z": -49.3, "output_z": 0.2, "mount_bc": 52.0, "mount_hole": 3.0,
              "flange": 40.0, "out_bc": 32.0, "out_hole": 3.0, "n": 6},
    "ACT40": {"od": 45.0, "mount_z": -47.0, "output_z": 2.0, "mount_bc": 38.0, "mount_hole": 2.5,
              "flange": 30.0, "out_bc": 24.0, "out_hole": 2.5, "n": 6},
}


def app():
    return adsk.core.Application.get()


def material(name):
    lib = app().materialLibraries.itemByName("Fusion Material Library")
    return next(lib.materials.item(i) for i in range(lib.materials.count) if lib.materials.item(i).name == name)


def appearance(des, name):
    a = des.appearances.itemByName(name)
    if a:
        return a
    lib = app().materialLibraries.itemByName("Fusion Appearance Library")
    src = next(lib.appearances.item(i) for i in range(lib.appearances.count) if lib.appearances.item(i).name == name)
    return des.appearances.addByCopy(src, name)


# Display colours by role: light, non-metal, self-lit paints. On this Mac the viewport lighting is near black
# (2707.1.23, 2026-12-15): metal appearances (Aluminum - Satin, Steel - Satin) draw by reflecting that environment and
# come out black, and a plain light paint comes out dark slate. A little emission, tinted with the same colour, makes
# the role colour read with shading kept. Display only: mass comes from body.material. Never black.
ROLE_RGB = {
    "link plate": (120, 175, 235),        # light blue
    "actuator housing": (245, 165, 70),   # orange
    "output flange": (130, 205, 110),     # light green
}
PAINT_BASE = "Paint - Enamel Glossy (Black)"   # an opaque (non-metal) library appearance; its look is reset below
GLOW_CD_M2 = 300.0


def colour(des, body, role):
    """Give body the design's paint for its role (made once per design from an opaque library paint)."""
    name = f"fsk {role}"
    a = des.appearances.itemByName(name)
    if a is None:
        a = des.appearances.addByCopy(appearance(des, PAINT_BASE), name)
        c = adsk.core.Color.create(*ROLE_RGB[role], 255)
        props = a.appearanceProperties
        props.itemById("opaque_albedo").value = c
        props.itemById("surface_roughness").value = 0.8
        props.itemById("opaque_emission").value = True
        props.itemById("opaque_luminance").value = GLOW_CD_M2
        props.itemById("opaque_luminance_modifier").value = c
    body.appearance = a
    return a


def frames():
    with open(os.path.join(HERE, "arm3_frames.json")) as f:
        return json.load(f)


def folder():
    proj = next(p for p in app().data.dataProjects if p.name == PROJECT)
    f = proj.rootFolder
    for name in FOLDER:
        nxt = f.dataFolders.itemByName(name)
        f = nxt if nxt else f.dataFolders.add(name)
    return f


def archive(name):
    """Move a superseded test document into the folder's archived/ subfolder (never delete). A file of the same name
    already there is renamed first."""
    df = find_file(name)
    if df is None:
        return False
    arch = folder().dataFolders.itemByName("archived") or folder().dataFolders.add("archived")
    n = sum(1 for f in arch.dataFiles if f.name.startswith(name))
    if n:
        df.name = f"{name} (try {n + 1})"
    for d in app().documents:
        if d.dataFile and d.dataFile.id == df.id:
            d.close(False)
    return df.move(arch)


def close_mine():
    """Close, unsaved, only documents that live in the test folder (or its archived/). Never anyone else's."""
    mine = {folder().id}
    arch = folder().dataFolders.itemByName("archived")
    if arch:
        mine.add(arch.id)
    closed = []
    for d in list(app().documents):
        if not d.isValid:
            continue
        df = d.dataFile
        if df is not None and df.parentFolder.id in mine:
            closed.append(d.name)
            d.close(False)
    return closed


def find_file(name):
    return next((df for df in folder().dataFiles if df.name == name), None)


def new_doc(name):
    """A new parametric design, not yet saved."""
    doc = app().documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType)
    des = adsk.fusion.Design.cast(doc.products.itemByProductType("DesignProductType"))
    des.designType = adsk.fusion.DesignTypes.ParametricDesignType
    return doc, des


def finish(doc, des, name, owner, note=""):
    """Tag the owner, hide sketch dimensions, save into the test folder, close."""
    des.rootComponent.attributes.add("cad", "owner", owner)
    for sk in des.rootComponent.sketches:
        sk.areDimensionsShown = False
    if find_file(name) is not None:
        raise RuntimeError(f"{name} already exists in {'/'.join(FOLDER)}")
    if not doc.saveAs(name, folder(), note, ""):
        raise RuntimeError(f"saveAs {name} failed")
    doc.close(False)


def keep_active(fn):
    def wrap(*a, **k):
        before = app().activeDocument
        try:
            return fn(*a, **k)
        finally:
            if before and before.isValid:
                before.activate()
    return wrap


def pt(x, y=0.0, z=0.0):
    return P3.create(x / CM, y / CM, z / CM)


def offset_plane(root, base, mm, name):
    pi = root.constructionPlanes.createInput()
    pi.setByOffset(base, VI.createByString(f"{mm} mm"))
    pl = root.constructionPlanes.add(pi)
    pl.name = name
    return pl


def dim_diameter(sk, circle, name, at):
    d = sk.sketchDimensions.addDiameterDimension(circle, at)
    d.parameter.name = name
    return d


def bolt_pattern(sk, bc_d, hole_d, n, prefix):
    """Construction bolt circle on the sketch origin, one hole on its +x side, circular pattern for the rest."""
    o = sk.originPoint
    circles, lines, cons = sk.sketchCurves.sketchCircles, sk.sketchCurves.sketchLines, sk.geometricConstraints
    bc = circles.addByCenterRadius(o, bc_d / 2 / CM)
    bc.isConstruction = True
    dim_diameter(sk, bc, f"{prefix}_bc", pt(bc_d * 0.35, bc_d * 0.6))
    h = circles.addByCenterRadius(pt(bc_d / 2 * 1.02, 0.3), hole_d / 2 / CM)   # drawn a little off, constraints pull it true
    cons.addCoincident(h.centerSketchPoint, bc)
    ref = lines.addByTwoPoints(o, h.centerSketchPoint)
    ref.isConstruction = True
    cons.addHorizontal(ref)
    dim_diameter(sk, h, f"{prefix}_hole", pt(bc_d / 2 + 4, 4))
    pin = cons.createCircularPatternInput([h], o)
    pin.quantity = VI.createByReal(n)
    pin.totalAngle = VI.createByString("360 deg")
    cons.addCircularPattern(pin)
    rays(sk, hole_d)
    return bc, h


def rays(sk, hole_d):
    """Construction ray from the centre to every hole of the pattern. The pattern constraint already fixes the copies,
    but Fusion reports them loose until each centre carries a ray (2707.1.23); an angle dimension over-constrains."""
    o = sk.originPoint
    have = {ln.endSketchPoint.entityToken for ln in sk.sketchCurves.sketchLines if ln.startSketchPoint.entityToken == o.entityToken}
    for c in list(sk.sketchCurves.sketchCircles):
        if not c.isConstruction and abs(c.radius * 2 * CM - hole_d) < 1e-6 and c.centerSketchPoint.entityToken not in have:
            r = sk.sketchCurves.sketchLines.addByTwoPoints(o, c.centerSketchPoint)
            r.isConstruction = True


# ---------- step 1: actuator standard skeletons (two per type: mount side and output side) ----------

@keep_active
def act_skeletons():
    made = []
    for t, a in ACT.items():
        for side in ("Mount", "Output"):
            name = f"{t} {side} Skeleton"
            doc, des = new_doc(name)
            root = des.rootComponent
            z = a["mount_z"] if side == "Mount" else a["output_z"]
            pl = offset_plane(root, root.xYConstructionPlane, z, f"{side} face")
            sk = root.sketches.add(pl)
            sk.name = f"{side} interface"
            if side == "Mount":
                outer = sk.sketchCurves.sketchCircles.addByCenterRadius(sk.originPoint, a["od"] / 2 / CM)
                dim_diameter(sk, outer, f"{t}_od", pt(a["od"] * 0.4, -a["od"] * 0.6))
                bolt_pattern(sk, a["mount_bc"], a["mount_hole"], a["n"], f"{t}_mount")
            else:
                fl = sk.sketchCurves.sketchCircles.addByCenterRadius(sk.originPoint, a["flange"] / 2 / CM)
                dim_diameter(sk, fl, f"{t}_flange", pt(a["flange"] * 0.4, -a["flange"] * 0.6))
                bolt_pattern(sk, a["out_bc"], a["out_hole"], a["n"], f"{t}_out")
            made.append({name: sk.isFullyConstrained})
            finish(doc, des, name, "agent-fusion", "actuator standard skeleton (demo)")
    print(json.dumps(made))


@keep_active
def fix_act_patterns():
    out = {}
    for t, a in ACT.items():
        for side in ("Mount", "Output"):
            name = f"{t} {side} Skeleton"
            doc = app().documents.open(find_file(name), True)
            des = adsk.fusion.Design.cast(doc.products.itemByProductType("DesignProductType"))
            sk = des.rootComponent.sketches.item(0)
            rays(sk, a["mount_hole"] if side == "Mount" else a["out_hole"])
            sk.areDimensionsShown = False
            out[name] = sk.isFullyConstrained
            doc.save("rays to patterned holes")
            doc.close(False)
    print(json.dumps(out))


# ---------- step 2: actuator placeholder bodies, each deriving its two skeletons ----------

def derive_from(root, names):
    """One Derive per source document (sketches and planes)."""
    out = {}
    for n in names:
        df = find_file(n)
        if df is None:
            raise FileNotFoundError(n)
        src = app().documents.open(df, False)
        try:
            sdes = adsk.fusion.Design.cast(src.products.itemByProductType("DesignProductType"))
            sroot = sdes.rootComponent
            ents = [sroot.sketches.item(i) for i in range(sroot.sketches.count)]
            ents += [sroot.constructionPlanes.item(i) for i in range(sroot.constructionPlanes.count)]
            di = root.features.deriveFeatures.createInput(sdes)
            di.sourceEntities = ents
            f = root.features.deriveFeatures.add(di)
            f.name = f"Derive {n}"
            out[n] = f
        finally:
            src.close(False)
    return out


def sketch_named(root, name):
    for sk in root.sketches:
        if sk.name == name or sk.name.startswith(name):
            return sk
    raise KeyError(name)


def plane_named(root, name):
    for pl in root.constructionPlanes:
        if pl.name == name or pl.name.startswith(name):
            return pl
    raise KeyError(name)


def profile_with_area(sk, want_cm2, tol=0.02):
    best = min(sk.profiles, key=lambda p: abs(p.areaProperties().area - want_cm2))
    if abs(best.areaProperties().area - want_cm2) > tol * want_cm2:
        raise RuntimeError(f"no profile near {want_cm2} cm2 in {sk.name}")
    return best


@keep_active
def act_bodies():
    made = []
    for t, a in ACT.items():
        name = f"{t} (bought, placeholder)"
        doc, des = new_doc(name)
        root = des.rootComponent
        derive_from(root, [f"{t} Mount Skeleton", f"{t} Output Skeleton"])
        msk, osk = sketch_named(root, "Mount interface"), sketch_named(root, "Output interface")
        ext = root.features.extrudeFeatures
        # housing: the outside circle minus nothing (holes are the maker's), mount face up to the housing top (z 0)
        prof = profile_with_area(msk, math.pi * (a["od"] / 2 / CM) ** 2 - a["n"] * math.pi * (a["mount_hole"] / 2 / CM) ** 2
                                 - 0.0, tol=0.5)
        e1 = ext.addSimple(prof, VI.createByString(f"{-a['mount_z']} mm"), adsk.fusion.FeatureOperations.NewBodyFeatureOperation)
        e1.bodies.item(0).name = "Housing"
        # output flange: the flange circle, from the output face down to the housing top
        prof2 = profile_with_area(osk, math.pi * (a["flange"] / 2 / CM) ** 2 - a["n"] * math.pi * (a["out_hole"] / 2 / CM) ** 2, tol=0.5)
        e2 = ext.addSimple(prof2, VI.createByString(f"{-a['output_z']} mm"), adsk.fusion.FeatureOperations.NewBodyFeatureOperation)
        e2.bodies.item(0).name = "Output flange"
        made.append(name)
        finish(doc, des, name, "agent-fusion", "made-up demo actuator, stands in for a bought part")
    print(json.dumps(made))
