// fusion-skeleton Derive test (SPEC.md decision 6). Run through the cloud Fusion MCP (same style as the
// trial scripts) BEFORE building anything on parameter Derive. Builds throwaway documents in a new folder
// "zz fskel derive test <stamp>" in the active project's root folder
// (or next to PARENT_FOLDER if set), and returns one JSON report in adsk.result.
//
//   M  master: user params a (favourite), b (not favourite); sketch "S" with a dimension named d_sk, starred;
//      triad sketch "F_T" (three fixed 3D lines); joint origin "JO".
//   A  derives from M: params + F_T in one feature. Uses `a` in its own sketch dimension. Stars derived `a`.
//   B  derives from A: does `a` reach two levels down (the claim in decision 6)?
//   Then M.a 10 -> 15 mm and F_T moved 5 mm; Get Latest in A, then B. Does everything follow?
// Every step records ok / error; nothing stops the run except a failure to create the documents.
const app = adsk.core.Application.get();
const R: any = { started: new Date().toISOString(), fusion: app.version, steps: {} };
const step = (k: string, f: () => any) => { try { R.steps[k] = { ok: true, v: f() }; } catch (e) { R.steps[k] = { ok: false, err: String(e) }; } };
const VI = (s: string) => adsk.core.ValueInput.createByString(s);
const P3 = (x: number, y: number, z: number) => adsk.core.Point3D.create(x / 10, y / 10, z / 10);   // mm -> cm
const PARENT_FOLDER = "";   // optional: a folder id; the test folder is made beside it
const design = (doc: any) => doc.products.itemByProductType("DesignProductType") as any;
const paramsOf = (des: any) => { const o: any = {}; for (let i = 0; i < des.allParameters.count; i++) { const p = des.allParameters.item(i);
  o[p.name] = { expr: p.expression, mm_or_deg: p.unit === "deg" ? p.value * 180 / Math.PI : p.value * 10, fav: p.isFavorite,
    user: !!adsk.fusion.UserParameter.cast(p) }; } return o; };
const deriveFlags = (di: any) => { const out: string[] = []; for (const k in di) if (/aram|avorite/.test(k)) out.push(k); return out; };
const triadEnd = (des: any, name: string) => { const sk = des.rootComponent.sketches.itemByName(name); if (!sk) return null;
  const l = sk.sketchCurves.sketchLines.item(0); const s = l.startSketchPoint.worldGeometry; return [s.x * 10, s.y * 10, s.z * 10]; };

const stamp = new Date().toISOString().replace(/[-:T]/g, "").slice(0, 12);
const parent = (PARENT_FOLDER ? app.data.findFolderById(PARENT_FOLDER) : null);
const folder = (parent && parent.parentFolder ? parent.parentFolder : app.data.activeProject.rootFolder).dataFolders.add(`zz fskel derive test ${stamp}`);
R.folder = folder.id;

// ---------- M: master ----------
const mDoc = app.documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType) as any;
const M = design(mDoc); M.designType = adsk.fusion.DesignTypes.ParametricDesignType;
step("M_params", () => { const a = M.userParameters.add("a", VI("10 mm"), "mm", "favourite"); a.isFavorite = true;
  M.userParameters.add("b", VI("20 mm"), "mm", "not favourite"); return paramsOf(M); });
step("M_sketch_dim_favourite", () => { const r = M.rootComponent; const sk = r.sketches.add(r.xYConstructionPlane); sk.name = "S";
  const l = sk.sketchCurves.sketchLines.addByTwoPoints(P3(0, 0, 0), P3(30, 0, 0));
  sk.geometricConstraints.addHorizontal(l); l.startSketchPoint.isFixed = true;
  const d = sk.sketchDimensions.addDistanceDimension(l.startSketchPoint, l.endSketchPoint,
    adsk.fusion.DimensionOrientations.HorizontalDimensionOrientation, P3(15, 5, 0));
  d.parameter.name = "d_sk"; d.parameter.expression = "30 mm"; d.parameter.isFavorite = true;
  return { fav: d.parameter.isFavorite, fully: sk.isFullyConstrained }; });
step("M_triad", () => { const r = M.rootComponent; const sk = r.sketches.add(r.xYConstructionPlane); sk.name = "F_T";
  const L = sk.sketchCurves.sketchLines; const x = L.addByTwoPoints(P3(10, 20, 30), P3(20, 20, 30));
  L.addByTwoPoints(x.startSketchPoint, P3(10, 30, 30)); L.addByTwoPoints(x.startSketchPoint, P3(10, 20, 50));
  for (let i = 0; i < L.count; i++) L.item(i).isFixed = true; return { lines: L.count, fully: sk.isFullyConstrained }; });
step("M_joint_origin", () => { const r = M.rootComponent; const g = adsk.fusion.JointGeometry.createByPoint(r.originConstructionPoint);
  const ji = r.jointOrigins.createInput(g); const jo = r.jointOrigins.add(ji); jo.name = "JO"; return jo.name; });
step("M_save", () => mDoc.saveAs("M master params", folder, "fskel derive test: master", ""));

// ---------- A: derives from M ----------
const aDoc = app.documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType) as any;
const A = design(aDoc); A.designType = adsk.fusion.DesignTypes.ParametricDesignType;
step("A_derive_probe", () => { const di = A.rootComponent.features.deriveFeatures.createInput(M); return { flags: deriveFlags(di) }; });
step("A_derive", () => { const di = A.rootComponent.features.deriveFeatures.createInput(M);
  di.sourceEntities = [M.rootComponent.sketches.itemByName("F_T")];
  const set: string[] = []; for (const k of deriveFlags(di)) { try { (di as any)[k] = true; set.push(k); } catch (e) { } }
  const f = A.rootComponent.features.deriveFeatures.add(di); return { feature: f.name, set, params: paramsOf(A) }; });
step("A_derive_joint_origin", () => { const di = A.rootComponent.features.deriveFeatures.createInput(M);
  di.sourceEntities = [M.rootComponent.jointOrigins.itemByName("JO")]; const f = A.rootComponent.features.deriveFeatures.add(di);
  return { feature: f.name, jointOrigins: A.rootComponent.jointOrigins.count }; });
step("A_has_a", () => { const p = A.allParameters.itemByName("a"); return p ? { expr: p.expression, fav: p.isFavorite } : null; });
step("A_has_b", () => !!A.allParameters.itemByName("b"));
step("A_has_d_sk", () => !!A.allParameters.itemByName("d_sk"));
step("A_derived_a_read_only", () => { const p = A.allParameters.itemByName("a"); const before = p.expression;
  try { p.expression = "99 mm"; } catch (e) { return { read_only: true, err: String(e) }; }
  const after = p.expression; p.expression = before; return { read_only: after === before }; });
step("A_uses_a_in_sketch_dim", () => { const r = A.rootComponent; const sk = r.sketches.add(r.xYConstructionPlane); sk.name = "uses a";
  const l = sk.sketchCurves.sketchLines.addByTwoPoints(P3(0, 0, 0), P3(5, 0, 0)); l.startSketchPoint.isFixed = true;
  sk.geometricConstraints.addHorizontal(l);
  const d = sk.sketchDimensions.addDistanceDimension(l.startSketchPoint, l.endSketchPoint,
    adsk.fusion.DimensionOrientations.HorizontalDimensionOrientation, P3(2, 3, 0));
  d.parameter.name = "uses_a"; d.parameter.expression = "a * 2"; return { mm: d.parameter.value * 10 }; });
step("A_star_derived_a", () => { const p = A.allParameters.itemByName("a"); p.isFavorite = true; return p.isFavorite; });
step("A_triad", () => triadEnd(A, "F_T"));
step("A_save", () => aDoc.saveAs("A derives M", folder, "fskel derive test: level 1", ""));

// ---------- B: derives from A ----------
const bDoc = app.documents.add(adsk.core.DocumentTypes.FusionDesignDocumentType) as any;
const B = design(bDoc); B.designType = adsk.fusion.DesignTypes.ParametricDesignType;
step("B_derive", () => { const di = B.rootComponent.features.deriveFeatures.createInput(A);
  di.sourceEntities = [A.rootComponent.sketches.itemByName("uses a")];
  for (const k of deriveFlags(di)) { try { (di as any)[k] = true; } catch (e) { } }
  const f = B.rootComponent.features.deriveFeatures.add(di); return { feature: f.name, params: paramsOf(B) }; });
step("B_has_a", () => { const p = B.allParameters.itemByName("a"); return p ? p.expression : null; });
step("B_has_uses_a", () => { const p = B.allParameters.itemByName("uses_a"); return p ? p.expression : null; });
step("B_save", () => bDoc.saveAs("B derives A", folder, "fskel derive test: level 2", ""));

// ---------- change M, propagate ----------
step("M_change", () => { M.userParameters.itemByName("a").expression = "15 mm";
  const sk = M.rootComponent.sketches.itemByName("F_T"); const L = sk.sketchCurves.sketchLines;
  for (let i = 0; i < L.count; i++) L.item(i).isFixed = false;
  L.item(0).startSketchPoint.move(adsk.core.Vector3D.create(0.5, 0, 0));   // shared origin, then each tip: whole triad +5 mm x
  for (let i = 0; i < L.count; i++) { const e = L.item(i).endSketchPoint; e.move(adsk.core.Vector3D.create(0.5, 0, 0)); }
  for (let i = 0; i < L.count; i++) L.item(i).isFixed = true;
  return { a: M.userParameters.itemByName("a").expression, triad: triadEnd(M, "F_T"), saved: mDoc.save("a 15 mm, triad +5 mm x") }; });
const latest = (doc: any) => { const out: any[] = []; const refs = doc.documentReferences;
  for (let i = 0; i < refs.count; i++) { const r = refs.item(i); const o: any = { name: r.dataFile.name, outOfDate: r.isOutOfDate };
    try { r.getLatestVersion(); o.updated = true; } catch (e) { o.err = String(e); } out.push(o); } return out; };
step("A_update", () => { const refs = latest(aDoc); const p = A.allParameters.itemByName("a");
  return { refs, a: p ? p.expression : null, uses_a_mm: A.allParameters.itemByName("uses_a").value * 10, triad: triadEnd(A, "F_T"),
    saved: aDoc.save("get latest M") }; });
step("B_update", () => { const refs = latest(bDoc); const p = B.allParameters.itemByName("a"); const u = B.allParameters.itemByName("uses_a");
  return { refs, a: p ? p.expression : null, uses_a: u ? u.expression : null, saved: bDoc.save("get latest A") }; });

// ---------- verdicts ----------
const v = (k: string) => R.steps[k] && R.steps[k].ok ? R.steps[k].v : undefined;
R.verdicts = {
  api_can_derive_params: (v("A_derive_probe") || { flags: [] }).flags.length > 0 || v("A_has_a") != null,
  favourite_user_param_reaches_A: v("A_has_a") != null,
  non_favourite_stays_out: v("A_has_b") === false,
  favourite_sketch_dim_reaches_A: v("A_has_d_sk") === true,
  derived_param_drives_sketch_in_A: (v("A_uses_a_in_sketch_dim") || {}).mm === 20,
  two_levels_reach_B: v("B_has_a") != null,
  change_flows_to_A: (v("A_update") || {}).a != null && Math.abs((v("A_update") || {}).uses_a_mm - 30) < 1e-6,
  change_flows_to_B: v("B_update") != null && v("B_update").a === v("A_update").a,
  triad_move_flows_to_A: (v("A_update") || {}).triad != null && Math.abs(v("A_update").triad[0] - 15) < 1e-6,
  joint_origin_derivable: (v("A_derive_joint_origin") || {}).jointOrigins > 0,
};
for (const d of [bDoc, aDoc, mDoc]) { try { d.close(false); } catch (e) { } }
adsk.result = JSON.stringify(R);
