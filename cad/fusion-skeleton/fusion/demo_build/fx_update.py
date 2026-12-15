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
