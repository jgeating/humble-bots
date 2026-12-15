"""Operations the bridge runs on Fusion's main thread. Every function takes and returns JSON-able values.

Units at this boundary: mm, deg, kg, kg*mm^2 (Fusion's internal units are cm and kg*cm^2; converted here).
STATUS (2026-12-15, Fusion 2707.1.23, run inside Fusion through the local MCP): ping, set_params, get_params,
write_frames (create and move), read_frames, mass_properties, export_step, export_stl and derive_probe all verified;
place_occurrences and update_references failed their first test and were fixed (see each docstring), then passed;
derive() and the HTTP bridge itself not yet. See fusion/derive_test/README.md.

Frames are realised as triad sketches named "F_<name>": three fixed 3D sketch lines from the frame origin along its
x (10 mm), y (10 mm) and z (20 mm) axes, each tagged with an attribute (group "fsk", name "axis"). Updates move the
existing points (unfix, move, refix) so that Derive features downstream keep their source entities.
"""
from __future__ import annotations

import math
import os
import struct
import tempfile

import adsk.core
import adsk.fusion

CM = 10.0                    # mm per cm
KGCM2 = 100.0                # kg*mm^2 per kg*cm^2
AXIS_LEN = {"x": 10.0, "y": 10.0, "z": 20.0}   # mm
ATTR = "fsk"
# PhysicalProperties.getXYZMomentsOfInertia, measured by fusion/checks/massprops_check.py on 2026-12-15:
MOI_ABOUT = "origin"          # moments are about the world origin (not the centre of mass)
PRODUCTS_ARE_PRODUCTS = False  # xy, yz, xz come back as tensor elements, -integral(xy dm)


def _app():
    return adsk.core.Application.get()


def _design() -> adsk.fusion.Design:
    d = adsk.fusion.Design.cast(_app().activeProduct)
    if d is None:
        raise RuntimeError("the active document has no Fusion design")
    return d


def ping(version: str = "") -> dict:
    doc = _app().activeDocument
    return {"version": version, "active_document": doc.name if doc else None,
            "user": _app().currentUser.displayName if _app().currentUser else None}


# ---------- documents ----------

def _folder(path: str):
    """'a/b/c' under the active project's root folder; created when missing."""
    f = _app().data.activeProject.rootFolder
    for part in [p for p in path.split("/") if p]:
        nxt = f.dataFolders.itemByName(part)
        f = nxt if nxt else f.dataFolders.add(part)
    return f


def open_document(name: str = "", folder: str = "", urn: str = "") -> dict:
    """Open by lineage URN, or by name inside a folder path of the active project."""
    if urn:
        df = _app().data.findFileById(urn)
    else:
        df = next((f for f in _folder(folder).dataFiles if f.name == name), None)
    if df is None:
        raise FileNotFoundError(urn or f"{folder}/{name}")
    doc = _app().documents.open(df, True)
    return {"name": doc.name, "urn": df.id, "version": df.versionNumber}


def new_design(name: str, folder: str, description: str = "") -> dict:
    doc = _app().documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType)
    _design().designType = adsk.fusion.DesignTypes.ParametricDesignType
    if not doc.saveAs(name, _folder(folder), description, ""):
        raise RuntimeError(f"saveAs {name} failed")
    return {"name": doc.name, "urn": doc.dataFile.id}


def save(description: str) -> dict:
    doc = _app().activeDocument
    if not doc.save(description):
        raise RuntimeError("save failed")
    return {"name": doc.name, "version": doc.dataFile.versionNumber}


def close(save_changes: bool = False) -> bool:
    return _app().activeDocument.close(save_changes)


def update_references() -> dict:
    """Get Latest on everything the active document references (Derives and inserted designs), then recompute.

    Tested 2026-12-15 (2707.1.23): on a document opened by script, documentReferences reads 0 and
    getLatestVersion() throws, so the old loop reported nothing and changed nothing. What works: read isOutOfDate
    from each Derive's and each referenced occurrence's documentReference, then doc.updateAllReferences().
    Derived geometry follows; a part's own sketches built on it do NOT re-solve, so agent parts regenerate instead
    (METHOD.md section 5). Save the consumer only after checking its geometry: an early save pins old geometry."""
    doc = _app().activeDocument
    d = _design()
    refs = []
    for f in d.rootComponent.features.deriveFeatures:
        try:
            r = f.documentReference
            refs.append({"kind": "derive", "feature": f.name, "file": r.dataFile.name, "out_of_date": r.isOutOfDate})
        except Exception as e:  # noqa: BLE001 - a broken reference is reported, not hidden
            refs.append({"kind": "derive", "feature": f.name, "error": str(e)[:80]})
    for o in d.rootComponent.allOccurrences:
        if o.isReferencedComponent:
            try:
                r = o.documentReference
                refs.append({"kind": "insert", "occurrence": o.fullPathName, "file": r.dataFile.name,
                             "out_of_date": r.isOutOfDate})
            except Exception as e:  # noqa: BLE001
                refs.append({"kind": "insert", "occurrence": o.fullPathName, "error": str(e)[:80]})
    stale = any(r.get("out_of_date") for r in refs)
    updated = doc.updateAllReferences() if stale else False
    d.computeAll()
    return {"references": refs, "out_of_date": stale, "updated": bool(updated),
            "document_references_count": doc.documentReferences.count}


# ---------- parameters ----------

def get_params(include_model_favorites: bool = True) -> dict:
    """{name: {value, unit, expression, favorite, kind}}; value in mm or deg (or unitless)."""
    d = _design()
    out = {}

    def rec(p, kind):
        unit = p.unit
        um = d.unitsManager
        if unit in ("deg", "rad"):
            val = math.degrees(p.value)               # angles are stored in radians
        elif unit and um.isValidExpression(f"1 {unit}", "mm"):
            val = um.convert(p.value, "cm", "mm")     # lengths are stored in cm
        else:
            val = p.value
        out[p.name] = {"value": val, "unit": unit, "expression": p.expression, "favorite": p.isFavorite,
                       "kind": kind}
    for i in range(d.userParameters.count):
        rec(d.userParameters.item(i), "user")
    if include_model_favorites:
        for i in range(d.allParameters.count):
            p = d.allParameters.item(i)
            if p.name in out:
                continue
            if adsk.fusion.DerivedParameter.cast(p):   # from a Derive: named <source>_Ref, read-only
                rec(p, "derived")
            elif p.isFavorite:
                rec(p, "model" if adsk.fusion.ModelParameter.cast(p) else "other")
    return out


def set_params(values: dict, favorite: bool = True, comment: str = "fusion-skeleton master") -> dict:
    """values: {name: [value, unit]}. Creates or updates user parameters; stars them as Favorites (decision 6)."""
    d = _design()
    done = {}
    for name, (v, unit) in values.items():
        expr = f"{v} {unit}" if unit else f"{v}"
        p = d.userParameters.itemByName(name)
        if p is None:
            p = d.userParameters.add(name, adsk.core.ValueInput.createByString(expr), unit, comment)
            done[name] = "created"
        else:
            p.expression = expr
            done[name] = "updated"
        p.isFavorite = favorite
    return done


# ---------- derive ----------

def derive_probe() -> dict:
    """What the DeriveFeatureInput object offers in this Fusion build (parameter-related members in particular)."""
    d = _design()
    names = [n for n in dir(adsk.fusion.DeriveFeatureInput) if not n.startswith("_")]
    return {"members": names, "param_members": [n for n in names if "aram" in n or "avorite" in n],
            "fusion_version": _app().version, "features": d.rootComponent.features.deriveFeatures.count}


def derive(source_urn: str, sketches: list | None = None, planes: list | None = None,
           include_favorite_params: bool = True) -> dict:
    """Insert Derive from the latest version of source_urn into the active design's root component."""
    d = _design()
    src_file = _app().data.findFileById(source_urn)
    src_doc = _app().documents.open(src_file, False)
    try:
        sdes = adsk.fusion.Design.cast(src_doc.products.itemByProductType("DesignProductType"))
        sroot = sdes.rootComponent
        ents = [sroot.sketches.itemByName(n) for n in (sketches or [])]
        ents += [sroot.constructionPlanes.itemByName(n) for n in (planes or [])]
        missing = [n for n, e in zip((sketches or []) + (planes or []), ents) if e is None]
        if missing:
            raise KeyError(f"not in {src_doc.name}: {missing}")
        di = d.rootComponent.features.deriveFeatures.createInput(sdes)  # the design product
        if ents:
            di.sourceEntities = ents
        param_flag = None
        for attr in ("isIncludeFavoriteParameters", "includeFavoriteParameters", "isFavoriteParametersIncluded"):
            if hasattr(di, attr):
                setattr(di, attr, include_favorite_params)
                param_flag = attr
                break
        feat = d.rootComponent.features.deriveFeatures.add(di)
        return {"feature": feat.name, "param_flag": param_flag, "entities": len(ents)}
    finally:
        src_doc.close(False)


# ---------- frames ----------

def _rpy_to_axes(rpy):
    r, p, y = (math.radians(a) for a in rpy)
    cr, sr, cp, sp, cy, sy = math.cos(r), math.sin(r), math.cos(p), math.sin(p), math.cos(y), math.sin(y)
    R = [[cy * cp, cy * sp * sr - sy * cr, cy * sp * cr + sy * sr],
         [sy * cp, sy * sp * sr + cy * cr, sy * sp * cr - cy * sr],
         [-sp, cp * sr, cp * cr]]
    return {k: [R[0][i], R[1][i], R[2][i]] for i, k in enumerate("xyz")}


def _pt(mm):
    return adsk.core.Point3D.create(mm[0] / CM, mm[1] / CM, mm[2] / CM)


def write_frames(frames: list, prefix: str = "F_") -> dict:
    """frames: [{"name", "xyz" (mm), "rpy" (deg), "preview"?}] in the active design's root coordinates."""
    root = _design().rootComponent
    out = {}
    for f in frames:
        o, ax = f["xyz"], _rpy_to_axes(f["rpy"])
        tips = {k: [o[i] + ax[k][i] * AXIS_LEN[k] for i in range(3)] for k in "xyz"}
        name = prefix + f["name"]
        sk = root.sketches.itemByName(name)
        if sk is None:
            sk = root.sketches.add(root.xYConstructionPlane)
            sk.name = name
            first = None
            for k in "xyz":
                start = first.startSketchPoint if first else sk.modelToSketchSpace(_pt(o))
                ln = sk.sketchCurves.sketchLines.addByTwoPoints(start, sk.modelToSketchSpace(_pt(tips[k])))
                ln.attributes.add(ATTR, "axis", k)
                first = first or ln
            out[f["name"]] = "created"
        else:
            lines = {ln.attributes.itemByName(ATTR, "axis").value: ln for ln in sk.sketchCurves.sketchLines
                     if ln.attributes.itemByName(ATTR, "axis")}
            for ln in lines.values():
                ln.isFixed = False
            _move_to(sk, lines["x"].startSketchPoint, o)
            for k in "xyz":
                _move_to(sk, lines[k].endSketchPoint, tips[k])
            out[f["name"]] = "moved"
        for ln in sk.sketchCurves.sketchLines:
            ln.isFixed = True
        sk.isLightBulbOn = not f.get("preview", False)
    return out


def _move_to(sk, sp, mm):
    tgt = sk.modelToSketchSpace(_pt(mm))
    sp.move(sp.geometry.vectorTo(tgt))


def read_frames(prefix: str = "F_") -> list:
    """Triad sketches back to frames (mm, deg): how the agent exports a link a human edited (decision 8)."""
    root = _design().rootComponent
    out = []
    for sk in root.sketches:
        if not sk.name.startswith(prefix):
            continue
        lines = {ln.attributes.itemByName(ATTR, "axis").value: ln for ln in sk.sketchCurves.sketchLines
                 if ln.attributes.itemByName(ATTR, "axis")}
        if set(lines) != set("xyz"):
            continue
        o = lines["x"].startSketchPoint.worldGeometry
        axes = {}
        for k, ln in lines.items():
            e = ln.endSketchPoint.worldGeometry
            v = [e.x - o.x, e.y - o.y, e.z - o.z]
            n = math.sqrt(sum(c * c for c in v))
            axes[k] = [c / n for c in v]
        R = [[axes["x"][i], axes["y"][i], axes["z"][i]] for i in range(3)]
        pitch = math.asin(max(-1.0, min(1.0, -R[2][0])))
        roll, yaw = math.atan2(R[2][1], R[2][2]), math.atan2(R[1][0], R[0][0])
        out.append({"name": sk.name[len(prefix):], "xyz": [o.x * CM, o.y * CM, o.z * CM],
                    "rpy": [math.degrees(a) for a in (roll, pitch, yaw)]})
    return out


# ---------- mass properties and export ----------

def _occ_actuator_tag(path: str) -> str | None:
    """'J2_act' anywhere in the occurrence path tags the body as joint J2's actuator."""
    for part in path.split("+"):
        base = part.split(":")[0]
        if base.endswith("_act") and base[:-4].startswith("J") and base[1:-4].isdigit():
            return base[:-4]
    return None


def _visible_bodies():
    root = _design().rootComponent
    for b in root.bRepBodies:
        if b.isVisible and b.isSolid:
            yield "", b
    for occ in root.allOccurrences:
        for b in occ.bRepBodies:
            if b.isVisible and b.isSolid:
                yield occ.fullPathName, b


def mass_properties() -> dict:
    """Every visible solid body: mass kg, com mm, inertia kg*mm^2 about its own com, in design (= link) axes."""
    bodies = []
    for path, b in _visible_bodies():
        pp = b.physicalProperties
        m, c = pp.mass, pp.centerOfMass
        com = [c.x * CM, c.y * CM, c.z * CM]
        ok, xx, yy, zz, xy, yz, xz = pp.getXYZMomentsOfInertia()
        s = -1.0 if PRODUCTS_ARE_PRODUCTS else 1.0
        I = [[xx, s * xy, s * xz], [s * xy, yy, s * yz], [s * xz, s * yz, zz]]
        I = [[v * KGCM2 for v in row] for row in I]
        if MOI_ABOUT == "origin":
            d2 = sum(v * v for v in com)
            I = [[I[i][j] - m * ((d2 if i == j else 0.0) - com[i] * com[j]) for j in range(3)] for i in range(3)]
        bodies.append({"path": f"{path}/{b.name}" if path else b.name, "mass": m, "com": com, "inertia": I,
                       "actuator": _occ_actuator_tag(path), "material": b.material.name if b.material else None})
    return {"design": _app().activeDocument.name, "units": "kg, mm, kg*mm^2 about body com",
            "assumptions": {"moi_about": MOI_ABOUT, "products_are_products": PRODUCTS_ARE_PRODUCTS},
            "bodies": bodies}


def export_step(path: str) -> str:
    em = _design().exportManager
    em.execute(em.createSTEPExportOptions(path, _design().rootComponent))
    return path


def export_stl(path: str, include_actuators: bool = True) -> dict:
    """One binary STL in mm of every visible solid (hidden preview actuators drop out by visibility).
    Each body is exported alone and merged; the scale is set from the body's bounding box, not assumed."""
    em = _design().exportManager
    tris, n_bodies = [], 0
    with tempfile.TemporaryDirectory() as td:
        for k, (p, b) in enumerate(_visible_bodies()):
            if not include_actuators and _occ_actuator_tag(p):
                continue
            fn = os.path.join(td, f"b{k}.stl")
            opt = em.createSTLExportOptions(b, fn)
            opt.isBinaryFormat = True
            em.execute(opt)
            raw = open(fn, "rb").read()
            n = struct.unpack("<I", raw[80:84])[0]
            body_tris = [raw[84 + 50 * i: 84 + 50 * (i + 1)] for i in range(n)]
            bb = b.boundingBox
            ext = [(bb.maxPoint.x - bb.minPoint.x), (bb.maxPoint.y - bb.minPoint.y), (bb.maxPoint.z - bb.minPoint.z)]
            ax = max(range(3), key=lambda i: ext[i])          # largest extent sets the scale
            want = ext[ax] * CM
            cs = [struct.unpack("<f", t[12 + 12 * v + 4 * ax: 16 + 12 * v + 4 * ax])[0]
                  for t in body_tris for v in range(3)]
            have = (max(cs) - min(cs)) if cs else 0.0
            scale = want / have if have > 1e-12 else 1.0
            for t in body_tris:
                vals = list(struct.unpack("<12f", t[:48]))
                vals[3:] = [v * scale for v in vals[3:]]
                tris.append(struct.pack("<12f", *vals) + t[48:50])
            n_bodies += 1
    with open(path, "wb") as f:
        f.write(b"fusion-skeleton merged STL, mm".ljust(80, b" "))
        f.write(struct.pack("<I", len(tris)))
        f.writelines(tris)
    return {"path": path, "bodies": n_bodies, "triangles": len(tris)}


# ---------- placement ----------

def place_occurrences(placements: list) -> dict:
    """placements: [{"component", "xyz" (mm), "rpy" (deg), "visible"?}]. Sets the transform of every first-level
    occurrence whose component name equals `component` or starts with `component + " "`, then grounds it.
    The agent does every transform (decision 5); a human can unground and take over.
    In a parametric design a transform set after insert lasts only once its position is captured: each move adds a
    Position item to the timeline. Inserting at the transform (addByInsert(file, matrix)) avoids that."""
    design = _design()
    root = design.rootComponent
    out = {}
    for p in placements:
        ax = _rpy_to_axes(p["rpy"])
        o = _pt(p["xyz"])
        hits = [occ for occ in root.occurrences
                if occ.component.name == p["component"] or occ.component.name.startswith(p["component"] + " ")]
        for occ in hits:
            m = adsk.core.Matrix3D.create()
            m.setWithCoordinateSystem(o, *(adsk.core.Vector3D.create(*ax[k]) for k in "xyz"))
            occ.isGrounded = False
            occ.transform2 = m
            if design.snapshots.hasPendingSnapshot:   # without this the next compute moves it back (2707.1.23)
                design.snapshots.add()
            occ.isGrounded = True
            if "visible" in p:
                occ.isLightBulbOn = bool(p["visible"])
        out[p["component"]] = len(hits)
    return out
