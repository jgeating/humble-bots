"""Update-cascade test on the demo arm: edit a skeleton sketch dimension, then Get Latest down the chain, and measure
what followed. One step per MCP call (saves need to land before the next document reads them)."""
import json

import adsk.core
import adsk.fusion

from fx import CM, app, find_file, keep_active


def _open(name):
    doc = app().documents.open(find_file(name), True)
    return doc, adsk.fusion.Design.cast(doc.products.itemByProductType("DesignProductType"))


def _bbox(b):
    bb = b.boundingBox
    return [[round(v * CM, 1) for v in bb.minPoint.asArray()], [round(v * CM, 1) for v in bb.maxPoint.asArray()]]


@keep_active
def edit_skeleton(lid="L2", skel="L2 upper arm Skeleton", param="L2_x", mm=350.0):
    doc, des = _open(skel)
    p = des.allParameters.itemByName(param)
    before = p.expression
    p.expression = f"{mm} mm"
    des.computeAll()
    root = des.rootComponent
    holders = {o.name: [round(v * CM, 1) for v in o.transform2.translation.asArray()] for o in root.occurrences}
    triads = {}
    for s in root.sketches:
        if s.name.startswith("F_"):
            g = s.sketchCurves.sketchLines.item(0).startSketchPoint.worldGeometry
            triads[s.name] = [round(g.x * CM, 1), round(g.y * CM, 1), round(g.z * CM, 1)]
    lay = next(s for s in root.sketches if s.name == f"{lid} layout")
    end = lay.sketchCurves.sketchLines.item(0).endSketchPoint.worldGeometry
    doc.save(f"update test: {param} {before} -> {mm} mm")
    print(json.dumps({"param": param, "before": before, "after": p.expression,
                      "layout_end_mm": [round(end.x * CM, 1), round(end.y * CM, 1), round(end.z * CM, 1)],
                      "triads": triads, "holders": holders, "version": doc.dataFile.versionNumber}))
    doc.close(False)


@keep_active
def get_latest(name, save=True):
    doc, des = _open(name)
    refs = []
    for i in range(doc.documentReferences.count):
        r = doc.documentReferences.item(i)
        refs.append({"file": r.dataFile.name, "out_of_date": r.isOutOfDate, "version": r.version})
    doc.updateAllReferences()
    des.computeAll()
    after = [{"file": doc.documentReferences.item(i).dataFile.name,
              "out_of_date": doc.documentReferences.item(i).isOutOfDate} for i in range(doc.documentReferences.count)]
    root = des.rootComponent
    bodies = {}
    for b in root.bRepBodies:
        bodies[b.name] = _bbox(b)
    for o in root.allOccurrences:
        for b in o.bRepBodies:
            if b.isVisible:
                bodies[o.fullPathName + "/" + b.name] = _bbox(b)
    unhealthy = [t.name for t in des.timeline if t.healthState not in (adsk.fusion.FeatureHealthStates.HealthyFeatureHealthState,)]
    if save:
        doc.save("update test: Get Latest")
    print(json.dumps({"doc": name, "refs_before": refs, "refs_after": after, "bodies": bodies, "unhealthy": unhealthy}))
    doc.close(False)


# ---------- minimal Derive refresh probe: which build order gives a Derive that Get Latest can refresh? ----------

def _line_src(name, mm):
    from fx import folder, new_doc
    doc, des = new_doc(name)
    root = des.rootComponent
    sk = root.sketches.add(root.xYConstructionPlane)
    sk.name = "S"
    ln = sk.sketchCurves.sketchLines.addByTwoPoints(sk.originPoint, adsk.core.Point3D.create(mm / CM * 1.1, 0, 0))
    sk.geometricConstraints.addHorizontal(ln)
    d = sk.sketchDimensions.addDistanceDimension(sk.originPoint, ln.endSketchPoint,
                                                 adsk.fusion.DimensionOrientations.HorizontalDimensionOrientation,
                                                 adsk.core.Point3D.create(1, 1, 0))
    d.parameter.value = mm / CM
    d.parameter.name = "len"
    doc.saveAs(name, folder(), "derive probe source", "")
    return doc


@keep_active
def probe_build():
    """Pair A: source closed before the target is saved. Pair B: source stays open until after."""
    from fx import folder, new_doc
    for tag in ("A", "B"):
        src_doc = _line_src(f"zz probe src {tag}", 100.0)
        sdes = adsk.fusion.Design.cast(src_doc.products.itemByProductType("DesignProductType"))
        doc, des = new_doc(f"zz probe dst {tag}")
        root = des.rootComponent
        di = root.features.deriveFeatures.createInput(sdes)
        di.sourceEntities = [sdes.rootComponent.sketches.item(0)]
        root.features.deriveFeatures.add(di)
        if tag == "A":
            src_doc.close(False)
        doc.saveAs(f"zz probe dst {tag}", folder(), "derive probe target", "")
        print(tag, "refs after save", doc.documentReferences.count)
        doc.close(False)
        if tag == "B":
            src_doc.close(False)


@keep_active
def probe_edit(mm=150.0):
    for tag in ("A", "B"):
        doc, des = _open(f"zz probe src {tag}")
        des.allParameters.itemByName("len").expression = f"{mm} mm"
        doc.save(f"len {mm}")
        doc.close(False)
    print("edited")


@keep_active
def probe_check(save=False):
    out = {}
    for tag in ("A", "B"):
        doc, des = _open(f"zz probe dst {tag}")
        r = {"refs": doc.documentReferences.count}
        try:
            dr = des.rootComponent.features.deriveFeatures.item(0).documentReference
            r["out_of_date"] = dr.isOutOfDate
            if dr.isOutOfDate:
                r["get_latest"] = dr.getLatestVersion()
        except Exception as e:
            r["ref_error"] = str(e)[:60]
        des.computeAll()
        ln = des.rootComponent.sketches.item(0).sketchCurves.sketchLines.item(0)
        r["line_mm"] = round(ln.length * CM, 2)
        if save:
            doc.save("probe get latest")
        doc.close(False)
        out[tag] = r
    print(json.dumps(out))


def _out_of_date(doc, des):
    """True when any Derive or inserted occurrence of doc points at an older version than the latest.
    documentReferences reads 0 on a script-opened document and getLatestVersion() throws, but the Derive's
    documentReference.isOutOfDate and doc.updateAllReferences() work (2707.1.23)."""
    flags = []
    for f in des.rootComponent.features.deriveFeatures:
        try:
            flags.append(f.documentReference.isOutOfDate)
        except Exception:
            pass
    for o in des.rootComponent.occurrences:
        try:
            if o.isReferencedComponent:
                flags.append(o.documentReference.isOutOfDate)
        except Exception:
            pass
    return any(flags), len(flags)


@keep_active
def get_latest_safe(name, wait_s=45, save=False):
    """Poll until the document knows it is out of date, update, recompute, report; save only if it changed.
    Saving a consumer before the source's new version has landed pins it as 'latest' with the old geometry."""
    import time
    doc, des = _open(name)
    t0, ood, n = time.time(), False, 0
    while time.time() - t0 < wait_s:
        adsk.doEvents()
        ood, n = _out_of_date(doc, des)
        if ood:
            break
        time.sleep(1.0)
    waited = round(time.time() - t0, 1)
    updated = doc.updateAllReferences() if ood else False
    des.computeAll()
    root = des.rootComponent
    bodies = {b.name: _bbox(b) for b in root.bRepBodies}
    for o in root.allOccurrences:
        for b in o.bRepBodies:
            if b.isVisible:
                bodies[o.fullPathName + "/" + b.name] = _bbox(b)
    if ood and save:
        doc.save("Get Latest")
    print(json.dumps({"doc": name, "out_of_date": ood, "refs_checked": n, "waited_s": waited, "updated": updated,
                      "saved": bool(ood and save), "bodies": bodies}))
    doc.close(False)


@keep_active
def replate(lid="L2"):
    """Rebuild a link part's plates in place (same file, so assemblies keep their reference)."""
    import fx_arm as A
    from fx import colour, material
    doc, des = _open(f"{lid} {A.LINKS[lid]}")
    root = des.rootComponent
    for e in list(root.features.extrudeFeatures):     # agent features first, so nothing hangs on the old geometry
        e.deleteMe()
    for s in [s for s in root.sketches if s.name.startswith(f"{lid} plate")]:
        s.deleteMe()
    for f in root.features.deriveFeatures:            # the one refresh that works every time through the API:
        f.setSourceEntities(list(f.sourceEntities), [])  # re-set the same sources, and the Derive re-reads the
    des.computeAll()                                   # latest saved skeleton
    body, ok = None, []
    for k, spec in enumerate(A.PLATES[lid]):
        body, fc = A.plate(root, lid, k, spec, body)
        ok.append(fc)
    body.name = f"{A.LINKS[lid]} plate"
    body.material = material("Aluminum 6061")
    colour(des, body, "link plate")
    doc.save("plates rebuilt: own centre points constrained to the projected ones")
    print(json.dumps({"doc": doc.name, "constrained": ok, "plate": _bbox(body)}))
    doc.close(False)


@keep_active
def probe2_build():
    """Source: a dimensioned circle. Target: Derive it and extrude the DERIVED profile directly (no own sketch)."""
    from fx import folder, new_doc
    doc, des = new_doc("zz probe2 src")
    root = des.rootComponent
    sk = root.sketches.add(root.xYConstructionPlane)
    sk.name = "S"
    c = sk.sketchCurves.sketchCircles.addByCenterRadius(sk.originPoint, 2.0)
    d = sk.sketchDimensions.addDiameterDimension(c, adsk.core.Point3D.create(3, 3, 0))
    d.parameter.name = "dia"
    doc.saveAs("zz probe2 src", folder(), "probe2 source", "")
    tdoc, tdes = new_doc("zz probe2 dst")
    troot = tdes.rootComponent
    di = troot.features.deriveFeatures.createInput(des)
    di.sourceEntities = [root.sketches.item(0)]
    troot.features.deriveFeatures.add(di)
    prof = troot.sketches.item(0).profiles.item(0)
    troot.features.extrudeFeatures.addSimple(prof, adsk.core.ValueInput.createByString("10 mm"),
                                             adsk.fusion.FeatureOperations.NewBodyFeatureOperation)
    tdoc.saveAs("zz probe2 dst", folder(), "probe2 target", "")
    print("dst body width mm", round((troot.bRepBodies.item(0).boundingBox.maxPoint.x) * 2 * CM, 2))
    tdoc.close(False)
    doc.close(False)


@keep_active
def probe2_edit(mm=60.0):
    doc, des = _open("zz probe2 src")
    des.allParameters.itemByName("dia").expression = f"{mm} mm"
    doc.save(f"dia {mm}")
    doc.close(False)
    print("edited")


@keep_active
def probe2_check():
    import time
    doc, des = _open("zz probe2 dst")
    t0, ood = time.time(), False
    while time.time() - t0 < 45 and not ood:
        adsk.doEvents()
        ood, _ = _out_of_date(doc, des)
        time.sleep(1.0)
    doc.updateAllReferences()
    des.computeAll()
    r = des.rootComponent
    print(json.dumps({"out_of_date": ood,
                      "derived_circle_d_mm": round(r.sketches.item(0).sketchCurves.sketchCircles.item(0).radius * 2 * CM, 2),
                      "body_width_mm": round(r.bRepBodies.item(0).boundingBox.maxPoint.x * 2 * CM, 2)}))
    doc.close(False)


# ---------- option 1 (owner's choice, 2026-12-15): agent parts regenerate after a skeleton edit ----------

@keep_active
def regenerate_part(lid="L2"):
    """Clear the part's own timeline, take a FRESH Derive of the saved skeleton (a new Derive always reads the latest
    version), rerun the plate recipe, save. Same file, so every assembly keeps its reference."""
    import fx_arm as A
    from fx import colour, material
    doc, des = _open(f"{lid} {A.LINKS[lid]}")
    root = des.rootComponent
    tl = des.timeline
    tl.moveToEnd()
    for i in range(tl.count - 1, -1, -1):
        tl.item(i).entity.deleteMe()
    A.derive_link_skeleton(root, lid)
    body, ok = None, []
    for k, spec in enumerate(A.PLATES[lid]):
        body, fc = A.plate(root, lid, k, spec, body)
        ok.append(fc)
    body.name = f"{A.LINKS[lid]} plate"
    body.material = material("Aluminum 6061")
    colour(des, body, "link plate")
    for s in root.sketches:
        if not s.name.startswith(f"{lid} plate"):
            s.isLightBulbOn = False
    root.attributes.add("cad", "regenerated", "fresh Derive + recipe")
    doc.save("regenerated from the latest skeleton")
    print(json.dumps({"doc": doc.name, "timeline": tl.count, "constrained": ok, "plate": _bbox(body)}))
    doc.close(False)


# ---------- checks: extents from the saved file, a wireframe picture, interference ----------

def extents(name, prefixes=("L2", "L3")):
    """Visible body x extents (mm) of a saved assembly, read fresh from its file."""
    doc, des = _open(name)
    des.computeAll()
    out = {}
    for o in des.rootComponent.allOccurrences:
        if o.fullPathName.startswith(prefixes) and o.isVisible:
            for b in o.bRepBodies:
                if b.isVisible:
                    bb = b.boundingBox
                    out[o.fullPathName + "/" + b.name] = [round(bb.minPoint.x * CM, 1), round(bb.maxPoint.x * CM, 1)]
    doc.close(False)
    return out


@keep_active
def picture(name, path, view="front", w=1600, h=900, shaded=False):
    """Picture of a saved document: wireframe, or shaded (needs the fx.colour paints; metal appearances draw black). Opens the document visibly,
    shoots it, closes it unsaved; the owner's active document comes back through keep_active."""
    doc, des = _open(name)
    doc.activate()
    vp = app().activeViewport
    vs = adsk.core.VisualStyles
    vp.visualStyle = vs.ShadedWithVisibleEdgesOnlyVisualStyle if shaded else vs.WireframeWithHiddenEdgesVisualStyle
    cam = vp.camera
    cam.cameraType = adsk.core.CameraTypes.OrthographicCameraType
    eye = {"front": (0, -1, 0), "top": (0, 0, 1), "iso": (1, -1, 1)}[view]
    cam.target = adsk.core.Point3D.create(0, 0, 0)
    cam.eye = adsk.core.Point3D.create(*[100 * v for v in eye])
    cam.upVector = adsk.core.Vector3D.create(0, 1, 0) if view == "top" else adsk.core.Vector3D.create(0, 0, 1)
    cam.isFitView = True
    vp.camera = cam
    vp.fit()
    ok = vp.saveAsImageFile(path, w, h)
    doc.close(False)
    print(json.dumps({"doc": name, "picture": path, "ok": ok}))


@keep_active
def interference(name):
    """Interference between the visible bodies of a saved assembly: pairs and overlap volume (cm3)."""
    doc, des = _open(name)
    des.computeAll()
    bodies = adsk.core.ObjectCollection.create()
    for o in des.rootComponent.allOccurrences:
        if o.isVisible:
            for b in o.bRepBodies:
                if b.isVisible:
                    bodies.add(b)
    ii = des.createInterferenceInput(bodies)
    ii.areCoincidentFacesIncluded = False
    res = des.analyzeInterference(ii)
    hits = []
    for r in res:
        hits.append({"a": r.entityOne.assemblyContext.fullPathName + "/" + r.entityOne.name,
                     "b": r.entityTwo.assemblyContext.fullPathName + "/" + r.entityTwo.name,
                     "cm3": round(r.interferenceBody.volume, 4)})
    print(json.dumps({"doc": name, "bodies": bodies.count, "interferences": hits}))
    doc.close(False)


@keep_active
def recolour():
    """Role colours (fx.colour) on every body of the parts and actuator placeholders, saved as a new version.
    Assemblies show them after their references are updated (fx_update.get_latest_safe)."""
    import fx_arm as A
    from fx import ACT, colour
    names = [f"{lid} {A.LINKS[lid]}" for lid in A.LINKS] + [f"{t} (bought, placeholder)" for t in ACT]
    out = {}
    for n in names:
        doc, des = _open(n)
        done = []
        for b in des.rootComponent.bRepBodies:
            role = "link plate" if "plate" in b.name else ("actuator housing" if b.name == "Housing" else "output flange")
            colour(des, b, role)
            done.append(f"{b.name}: {role}")
        doc.save("role colours: light, self-lit paint (metal appearances drew black)")
        out[n] = done
        doc.close(False)
    print(json.dumps(out))
