// The viewer engine: no page furniture, only a canvas in `host` and an API. ui.js builds the controls around it;
// a site embed can use it bare. Z is up, units are the model's (mm unless the file says otherwise).
//
//   const v = createViewer(hostElement, { background: '#dfe3e8' });
//   await v.load(model);  v.view('iso');  v.section({ axis: 'x', at: 0 });  const png = await v.snapshot({ style: 'light' });
import * as THREE from './three.js';

const V3 = THREE.Vector3, PI = Math.PI;
const FOV = 30 * PI / 180;

// Smooth shading that keeps real edges sharp: a corner's normal averages only the neighbouring faces within 35
// degrees of its own face. Flat faces stay flat; a cylinder meshed as facets reads as round.
export function shaded(P, I) {
  const nt = I.length / 3, nv = P.length / 3, fn = new Float32Array(nt * 3), un = new Float32Array(nt * 3), COS = Math.cos(35 * PI / 180);
  for (let t = 0; t < nt; t++) {
    const a = I[3 * t] * 3, b = I[3 * t + 1] * 3, c = I[3 * t + 2] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z) || 1;
    fn[3 * t] = x; fn[3 * t + 1] = y; fn[3 * t + 2] = z; un[3 * t] = x / l; un[3 * t + 1] = y / l; un[3 * t + 2] = z / l;
  }
  const start = new Uint32Array(nv + 1); for (let k = 0; k < I.length; k++) start[I[k] + 1]++;
  for (let v = 0; v < nv; v++) start[v + 1] += start[v];
  const fill = start.slice(0, nv), adj = new Uint32Array(I.length);
  for (let k = 0; k < I.length; k++) adj[fill[I[k]]++] = (k / 3) | 0;
  const pos = new Float32Array(nt * 9), nor = new Float32Array(nt * 9);
  for (let t = 0; t < nt; t++) for (let c = 0; c < 3; c++) {
    const v = I[3 * t + c], o = 9 * t + 3 * c; let x = 0, y = 0, z = 0;
    for (let q = start[v]; q < start[v + 1]; q++) {
      const f = adj[q] * 3;
      if (un[f] * un[3 * t] + un[f + 1] * un[3 * t + 1] + un[f + 2] * un[3 * t + 2] >= COS) { x += fn[f]; y += fn[f + 1]; z += fn[f + 2]; }
    }
    const l = Math.hypot(x, y, z) || 1;
    pos[o] = P[3 * v]; pos[o + 1] = P[3 * v + 1]; pos[o + 2] = P[3 * v + 2]; nor[o] = x / l; nor[o + 1] = y / l; nor[o + 2] = z / l;
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  g.computeBoundingSphere();
  return g;
}

function lines(arr) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(arr, 3)); return g; }

const EMPTY = new THREE.BufferGeometry();

function geometries(model) {
  if (model._g) return model._g;
  return (model._g = model.meshes.map((m) => {
    // mesh creases (when the file has no CAD edges) are found only when edges are first shown: slow on big meshes
    let edges = m.edges ? lines(m.edges) : null;
    const edgesOf = () => edges || (edges = (() => { const flat = new THREE.BufferGeometry(); flat.setAttribute('position', new THREE.BufferAttribute(m.pos, 3));
      flat.setIndex(new THREE.BufferAttribute(m.idx, 1)); return new THREE.EdgesGeometry(flat, 30); })());
    return { geom: shaded(m.pos, m.idx), edgesOf, soft: m.soft ? lines(m.soft) : null };
  }));
}

// Physical look for photo mode: the part's own `mat`, else the first word rule that matches its name.
const MATS = {
  steel: ['#a9aeb3', 1, 0.3], stainless: ['#c2c6ca', 1, 0.25], aluminium: ['#c4c8cd', 0.95, 0.42], aluminum: ['#c4c8cd', 0.95, 0.42],
  anodized: [null, 0.6, 0.45], brass: ['#c9a85a', 1, 0.3], copper: ['#c47a48', 1, 0.3], chrome: ['#d9dde0', 1, 0.12],
  iron: ['#6d7176', 1, 0.5], plastic: [null, 0, 0.55], rubber: [null, 0, 0.9], pcb: [null, 0, 0.42], glass: ['#e8f0f4', 0, 0.05],
};
const WORDS = [
  [/bearing|\bballs?\b|\broller/i, 'chrome'], [/magnet/i, 'steel'], [/screw|bolt|\bnut\b|washer|dowel|\bpins?\b|stud|shaft|spring|\bkey\b/i, 'steel'],
  [/pcb|board|chip|connector|capacitor/i, 'pcb'], [/copper|coil|wire/i, 'copper'], [/brass/i, 'brass'], [/rubber|o-?ring|tyre|tire|belt/i, 'rubber'],
  [/print|pla\b|petg|nylon|pa11|pa12|abs\b|plastic|cover/i, 'plastic'], [/housing|plate|bracket|carrier|frame|extrusion|profile|hub|flange|body/i, 'aluminium'],
];
const matOf = (p) => MATS[p.mat] || MATS[(WORDS.find((w) => w[0].test(p.n.split(/[:,(]/)[0])) || [])[1]] || [null, 0.15, 0.5];

export function createViewer(host, opts = {}) {
  THREE.ColorManagement.enabled = false;          // colours go to the screen as given, as CAD packages draw them
  const renderer = new THREE.WebGLRenderer({ antialias: true, stencil: true, alpha: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, opts.maxPixelRatio || 2));
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.localClippingEnabled = true;
  const canvas = renderer.domElement; canvas.tabIndex = 0; canvas.style.display = 'block'; canvas.style.width = canvas.style.height = '100%';
  canvas.style.outline = 'none'; canvas.style.touchAction = 'none';
  host.insertBefore(canvas, host.firstChild);

  const scene = new THREE.Scene();
  const pcam = new THREE.PerspectiveCamera(30, 1, 0.1, 5000), ocam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 5000);
  let camera = pcam;
  const hemi = new THREE.HemisphereLight(0xffffff, 0x555a60, 0.85 * PI), sun = new THREE.DirectionalLight(0xffffff, 0.55 * PI);
  scene.add(hemi, sun, sun.target);
  renderer.shadowMap.type = THREE.PCFSoftShadowMap; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.04;
  const clip = new THREE.Plane(new V3(0, 0, -1), 1e9);
  const root = new THREE.Group(), capRoot = new THREE.Group(), ghostRoot = new THREE.Group(); scene.add(root, capRoot, ghostRoot);
  const std = (o) => new THREE.MeshStandardMaterial(Object.assign({ metalness: 0.08, roughness: 0.72, side: THREE.DoubleSide, clippingPlanes: [clip],
    polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }, o));
  const edgeMat = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.38, clippingPlanes: [clip] });
  const softMat = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.12, clippingPlanes: [clip] });
  const hiMat = std({ color: 0xffd84d, emissive: 0x332200 }), addMat = std({ color: 0x2fb35a }), delMat = std({ color: 0xe0403a, transparent: true, opacity: 0.3, depthWrite: false });
  // Section: stencil passes mark where the cut goes through a solid, a plane fills it in the part's colour, and the
  // true outline of the cut is drawn black.
  const stencil = (side, op) => new THREE.MeshBasicMaterial({ depthWrite: false, depthTest: false, colorWrite: false, stencilWrite: true,
    stencilFunc: THREE.AlwaysStencilFunc, side, clippingPlanes: [clip], stencilFail: op, stencilZFail: op, stencilZPass: op });
  const stBack = stencil(THREE.BackSide, THREE.IncrementWrapStencilOp), stFront = stencil(THREE.FrontSide, THREE.DecrementWrapStencilOp);
  let capGeom = new THREE.PlaneGeometry(1, 1);
  const cutLines = new THREE.LineSegments(new THREE.BufferGeometry(), new THREE.LineBasicMaterial({ color: 0x000000 }));
  cutLines.renderOrder = 1e7; cutLines.frustumCulled = false; cutLines.visible = false; scene.add(cutLines);

  const S = {           // everything a view link or a reset needs
    edges: opts.edges !== false, photo: false, ortho: false, explode: 0,
    axis: 'off', normal: new V3(1, 0, 0), at: 0, flip: false, preset: -1,
  };
  const cam = { target: new V3(), dist: 100, q: new THREE.Quaternion(), R: 50 };
  const box = new THREE.Box3(), asmCenter = new V3();
  let model = null, items = [], picked = null, dirty = true, cutRange = [-1, 1], disposed = false;
  const listeners = {};
  const emit = (ev, d) => (listeners[ev] || []).forEach((f) => f(d));
  const changed = () => { dirty = true; emit('change'); };

  // ---- colours of the page (CSS custom properties on the host, so light and dark follow the page)
  function theme() {
    const css = getComputedStyle(host), get = (n, d) => css.getPropertyValue(n).trim() || d;
    scene.background = new THREE.Color(opts.background || get('--cv-view', '#dfe3e8'));
    edgeMat.color.set(get('--cv-edge', '#000000')); softMat.color.copy(edgeMat.color); dirty = true;
  }
  theme();

  // ---- photorealistic mode
  let envTex = null;
  function studio() {             // a grey dome lit from above and four soft boxes: what the metals reflect
    const s = new THREE.Scene(), g = new THREE.SphereGeometry(100, 32, 16), P = g.attributes.position, col = [];
    for (let i = 0; i < P.count; i++) { const t = 0.5 + 0.5 * P.getZ(i) / 100; col.push(0.16 + 0.5 * t, 0.17 + 0.5 * t, 0.19 + 0.52 * t); }
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    s.add(new THREE.Mesh(g, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide })));
    const panel = (w, h, x, y, z, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
    panel(60, 40, 0, 40, 70, 6); panel(40, 30, -70, -30, 20, 3); panel(40, 30, 75, -20, 10, 2.5); panel(80, 20, 0, 60, -60, 1.2);
    const pm = new THREE.PMREMGenerator(renderer), t = pm.fromScene(s, 0.035).texture; pm.dispose(); return t;
  }
  function photoMat(p) {
    const [c, metal, rough] = matOf(p);
    return new THREE.MeshPhysicalMaterial({ color: new THREE.Color(c || p.c).convertSRGBToLinear(), metalness: metal, roughness: rough,
      clearcoat: metal ? 0 : 0.25, clearcoatRoughness: 0.4, transparent: p.a < 1, opacity: p.a, depthWrite: p.a >= 1,
      side: THREE.DoubleSide, clippingPlanes: [clip], clipShadows: true, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  }
  function setPhoto(on) {
    S.photo = !!on;
    if (on && !envTex) envTex = studio();
    renderer.toneMapping = on ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping; renderer.toneMappingExposure = 0.85;
    renderer.outputColorSpace = on ? THREE.SRGBColorSpace : THREE.LinearSRGBColorSpace; renderer.shadowMap.enabled = on;
    scene.environment = on ? envTex : null; sun.castShadow = on; sun.intensity = on ? 1.5 : 0.55 * PI; hemi.intensity = on ? 0.25 : 0.85 * PI;     // photo: the studio environment does most of the lighting
    for (const it of items) {
      if (on && !it.pm) it.pm = photoMat(it.p);
      it.base = on ? it.pm : it.sm; if (it.mat !== addMat) it.mat = it.base; if (it !== picked) it.mesh.material = it.mat;
      it.mesh.castShadow = it.mesh.receiveShadow = on && it.p.a >= 1;
      it.capMat.color.copy(it.capSrgb); if (on) it.capMat.color.convertSRGBToLinear();
    }
    scene.traverse((o) => { if (o.material) o.material.needsUpdate = true; });
    apply(); place();
  }

  // ---- camera: free orbit about the target as in a CAD package. Its orientation is a quaternion with no fixed up:
  // a drag turns it about the screen's own axes; a drag in the rim band (or Alt-drag) spins it about the page axis.
  function place() {
    const w = host.clientWidth || 1, h = host.clientHeight || 1, asp = w / h;
    const dir = new V3(0, 0, 1).applyQuaternion(cam.q), half = cam.dist * Math.tan(FOV / 2), R = cam.R;
    camera = S.ortho ? ocam : pcam;
    const D = S.ortho ? Math.max(cam.dist, 4 * R) : cam.dist;
    camera.position.copy(cam.target).addScaledVector(dir, D); camera.quaternion.copy(cam.q);
    if (S.ortho) Object.assign(ocam, { left: -half * asp, right: half * asp, top: half, bottom: -half, near: 0.01, far: D + 4 * R });
    else Object.assign(pcam, { aspect: asp, near: D > 3.2 * R ? D - 3 * R : Math.max(0.05, D / 300), far: D + 4 * R });
    camera.updateProjectionMatrix(); camera.updateMatrixWorld();
    sun.position.copy(camera.position).addScaledVector(new V3().setFromMatrixColumn(camera.matrixWorld, 0), -0.4 * D).addScaledVector(new V3().setFromMatrixColumn(camera.matrixWorld, 1), 0.6 * D);
    sun.target.position.copy(cam.target); sun.target.updateMatrixWorld();
    if (S.photo) { const s = sun.shadow.camera; s.left = s.bottom = -1.3 * R; s.right = s.top = 1.3 * R; s.near = 0.1; s.far = 2 * D + 6 * R; s.updateProjectionMatrix(); }
    changed();
  }
  const perPixel = () => 2 * cam.dist * Math.tan(FOV / 2) / (host.clientHeight || 1);
  const col = (k) => new V3().setFromMatrixColumn(camera.matrixWorld, k);
  function pan(dx, dy) { const s = perPixel(); cam.target.addScaledVector(col(0), -dx * s).addScaledVector(col(1), dy * s); place(); }
  function zoom(f, px, py) {
    const r = canvas.getBoundingClientRect(), cx = (px ?? r.left + r.width / 2) - r.left - r.width / 2, cy = (py ?? r.top + r.height / 2) - r.top - r.height / 2;
    const nd = Math.min(Math.max(cam.dist * f, cam.R * 0.01), cam.R * 30), k = 1 - nd / cam.dist, s = perPixel();
    cam.target.addScaledVector(col(0), cx * s * k).addScaledVector(col(1), -cy * s * k); cam.dist = nd; place();
  }
  const AX = [new V3(1, 0, 0), new V3(0, 1, 0), new V3(0, 0, 1)], tq = new THREE.Quaternion();
  function turn(yaw, pitch) { cam.q.multiply(tq.setFromAxisAngle(AX[1], yaw)).multiply(tq.setFromAxisAngle(AX[0], pitch)).normalize(); place(); }
  function roll(a) { cam.q.multiply(tq.setFromAxisAngle(AX[2], a)).normalize(); place(); }
  function basis(right, up, back) { cam.q.setFromRotationMatrix(new THREE.Matrix4().makeBasis(right, up, back)); }
  // Named views, z up. Front looks along +y (from -y), as in most CAD packages.
  const VIEWS = { front: [0, -1, 0], back: [0, 1, 0], left: [-1, 0, 0], right: [1, 0, 0], top: [0, 0, 1], bottom: [0, 0, -1],
    iso: [1, -1, 1], 'iso-back': [-1, 1, 1], 'iso-left': [-1, -1, 1], 'iso-right': [1, 1, 1] };
  function lookFrom(d, upHint) {
    const back = new V3(...d).normalize(), up = new V3(...(upHint || (Math.abs(back.z) > 0.99 ? [0, back.z > 0 ? 1 : -1, 0] : [0, 0, 1])));
    if (Math.abs(back.z) > 0.99 && !upHint) up.set(0, 1, 0);
    const right = new V3().crossVectors(up, back).normalize(); up.crossVectors(back, right);
    basis(right, up, back);
  }
  function view(name, keepZoom) {
    if (Array.isArray(name)) lookFrom(name); else if (VIEWS[name]) lookFrom(VIEWS[name]); else return false;
    if (!keepZoom) fitBox(); else place();
    return true;
  }
  function snap() {               // nearest view with the screen's axes along model axes
    const m = new THREE.Matrix4().makeRotationFromQuaternion(cam.q);
    const near = (v, skip) => { let k = -1; for (let i = 0; i < 3; i++) if (i !== skip && (k < 0 || Math.abs(v.getComponent(i)) > Math.abs(v.getComponent(k)))) k = i;
      return [new V3().setComponent(k, v.getComponent(k) < 0 ? -1 : 1), k]; };
    const [back, kb] = near(new V3().setFromMatrixColumn(m, 2), -1), [up] = near(new V3().setFromMatrixColumn(m, 1), kb);
    basis(new V3().crossVectors(up, back), up, back); place();
  }
  function fitBox() {
    box.makeEmpty(); for (const it of items) if (it.holder.visible) box.expandByObject(it.holder);
    if (box.isEmpty()) box.setFromObject(root);
    if (box.isEmpty()) box.set(new V3(-50, -50, -50), new V3(50, 50, 50));
    cam.target.copy(box.getCenter(new V3())); cam.R = box.getSize(new V3()).length() / 2 || 50;
    const asp = (host.clientWidth || 1) / (host.clientHeight || 1);
    cam.dist = cam.R / Math.sin(FOV / 2) * (asp < 1 ? 1 / asp : 1) * 0.86; place();
  }
  // Look square at the cut from the side that was cut away, in parallel projection.
  function faceCut() {
    const back = clip.normal.clone().negate(), right = new V3(), up = new V3();
    if (Math.abs(back.z) < 0.7) { up.set(0, 0, 1); right.crossVectors(up, back).normalize(); up.crossVectors(back, right); }
    else { up.set(0, 1, 0); right.crossVectors(up, back).normalize(); up.crossVectors(back, right); }
    basis(right, up, back); S.ortho = true; place();
  }

  // ---- model
  function explodeOffset(it, f, out) {
    if (!f) return out.set(0, 0, 0);
    const e = it.p.e;
    if (Array.isArray(e)) return out.set(e[0], e[1], e[2]).multiplyScalar(f);
    return out.copy(it.center).sub(asmCenter).multiplyScalar(1.2 * f);     // no direction given: away from the middle
  }
  function build(m, keepView) {
    for (const g of [root, capRoot, ghostRoot]) while (g.children.length) g.remove(g.children[0]);
    const was = new Map(items.map((it) => [it.p.n, it.on])); items = []; picked = null;
    const G = geometries(m), mats = {};
    m.parts.forEach((p, k) => {
      const key = p.c + '|' + p.a, sm = mats[key] || (mats[key] = std({ color: p.c, transparent: p.a < 1, opacity: p.a, depthWrite: p.a >= 1 }));
      const holder = new THREE.Group(), inner = new THREE.Group(), g = G[p.m];
      let world = m.meshes[p.m].pos;
      if (p.x) {
        inner.matrixAutoUpdate = false; inner.matrix.set(...p.x);
        const s = world, x = p.x; world = new Float32Array(s.length);
        for (let j = 0; j < s.length; j += 3) { const a = s[j], b = s[j + 1], c = s[j + 2];
          world[j] = x[0] * a + x[1] * b + x[2] * c + x[3]; world[j + 1] = x[4] * a + x[5] * b + x[6] * c + x[7]; world[j + 2] = x[8] * a + x[9] * b + x[10] * c + x[11]; }
      }
      const pm = S.photo ? photoMat(p) : null, use = pm || sm;
      const mesh = new THREE.Mesh(g.geom, use); mesh.renderOrder = p.a < 1 ? 2 : 0; mesh.castShadow = mesh.receiveShadow = S.photo && p.a >= 1;
      const line = new THREE.LineSegments(EMPTY, edgeMat), soft = g.soft ? new THREE.LineSegments(g.soft, softMat) : null;
      const sb = new THREE.Mesh(g.geom, stBack), sf = new THREE.Mesh(g.geom, stFront), ko = (p.t ? k + m.parts.length : k) * 3;   // t: filled after the rest (a tapped part's teeth over a plain screw)
      sb.renderOrder = ko + 1; sf.renderOrder = ko + 2;
      const capSrgb = new THREE.Color(p.c).multiplyScalar(0.92);
      const capMat = new THREE.MeshBasicMaterial({ color: capSrgb.clone(), transparent: p.a < 1, opacity: p.a < 1 ? 0.3 : 1, depthWrite: p.a >= 1,
        stencilWrite: true, stencilRef: 0, stencilFunc: THREE.NotEqualStencilFunc, stencilFail: THREE.ReplaceStencilOp, stencilZFail: THREE.ReplaceStencilOp,
        stencilZPass: THREE.ReplaceStencilOp, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2, side: THREE.DoubleSide, toneMapped: false });
      if (S.photo) capMat.color.convertSRGBToLinear();
      const cap = new THREE.Mesh(capGeom, capMat); cap.renderOrder = ko + 3; cap.onAfterRender = (r) => r.clearStencil(); cap.frustumCulled = false;
      inner.add(mesh, line, sb, sf); if (soft) inner.add(soft); holder.add(inner); root.add(holder); capRoot.add(cap);
      let lo = new V3(Infinity, Infinity, Infinity), hi = new V3(-Infinity, -Infinity, -Infinity);
      for (let j = 0; j < world.length; j += 3) { lo.min(new V3(world[j], world[j + 1], world[j + 2])); hi.max(new V3(world[j], world[j + 1], world[j + 2])); }
      items.push({ k, p, g, holder, mesh, line, soft, sb, sf, cap, capMat, capSrgb, mat: use, base: use, sm, pm, world, idx: m.meshes[p.m].idx,
        center: lo.clone().add(hi).multiplyScalar(0.5), lo, hi, off: new V3(),
        on: keepView && was.has(p.n) ? was.get(p.n) : p.o !== 0 });       // o: 0 = a part that starts hidden
    });
    root.updateMatrixWorld(true);
    const all = new THREE.Box3(); for (const it of items) { all.expandByPoint(it.lo); all.expandByPoint(it.hi); }
    if (all.isEmpty()) all.set(new V3(-1, -1, -1), new V3(1, 1, 1));
    all.getCenter(asmCenter);
    const size = all.getSize(new V3()).length() || 100;
    capGeom.dispose(); capGeom = new THREE.PlaneGeometry(size * 3, size * 3); for (const it of items) it.cap.geometry = capGeom;
    model = m;
    if (!keepView) { S.axis = 'off'; S.preset = -1; S.explode = 0; apply(); view('iso'); }
    else apply();
    emit('load', m);
  }

  function apply() {
    const cutting = S.axis !== 'off';
    for (const it of items) {
      explodeOffset(it, S.explode, it.off); it.holder.position.copy(it.off); it.holder.visible = it.on;
      it.line.visible = S.edges && !S.photo && it.p.a >= 1; if (it.line.visible && it.line.geometry === EMPTY) it.line.geometry = it.g.edgesOf(); if (it.soft) it.soft.visible = it.line.visible;
      it.sb.visible = it.sf.visible = cutting; it.cap.visible = cutting && it.on;
    }
    const shown = new Map(items.map((it) => [it.p.n, it.on]));
    for (const g of ghostRoot.children) { g.visible = shown.has(g.userData.n) ? shown.get(g.userData.n) : true; }
    if (!cutting) { clip.normal.set(0, 0, -1); clip.constant = 1e9; cutLines.visible = false; }
    else {
      root.updateMatrixWorld(true); const b = new THREE.Box3().setFromObject(root), n = S.normal; let lo = Infinity, hi = -Infinity;
      for (let i = 0; i < 8; i++) { const q = n.x * (i & 1 ? b.max.x : b.min.x) + n.y * (i & 2 ? b.max.y : b.min.y) + n.z * (i & 4 ? b.max.z : b.min.z); lo = Math.min(lo, q); hi = Math.max(hi, q); }
      cutRange = [lo - 0.5, hi + 0.5];
      const v = Math.min(Math.max(S.at, cutRange[0]), cutRange[1]), s = S.flip ? -1 : 1;     // keep the side the normal points to
      clip.normal.copy(n).multiplyScalar(s); clip.constant = -s * v;
      const pos = n.clone().multiplyScalar(v), look = pos.clone().add(clip.normal);
      for (const it of items) { it.cap.position.copy(pos); it.cap.lookAt(look); }
      cancelAnimationFrame(cutTimer); cutTimer = requestAnimationFrame(() => outline(v));
    }
    changed();
  }
  let cutTimer = 0;

  // The true outline of the cut: every triangle the plane crosses gives one segment.
  function outline(v) {
    const n = S.normal, nx = n.x, ny = n.y, nz = n.z; let out = new Float32Array(1 << 16), k = 0;
    const put = (P, i, j, di, dj, o) => { const t = di / (di - dj);
      out[k++] = P[i] + (P[j] - P[i]) * t + o.x; out[k++] = P[i + 1] + (P[j + 1] - P[i + 1]) * t + o.y; out[k++] = P[i + 2] + (P[j + 2] - P[i + 2]) * t + o.z; };
    for (const it of items) {
      if (!it.on) continue;
      const P = it.world, I = it.idx, o = it.off, c = v - (o.x * nx + o.y * ny + o.z * nz);
      for (let t = 0; t < I.length; t += 3) {
        const i = I[t] * 3, j = I[t + 1] * 3, q = I[t + 2] * 3;
        const d0 = P[i] * nx + P[i + 1] * ny + P[i + 2] * nz - c, d1 = P[j] * nx + P[j + 1] * ny + P[j + 2] * nz - c, d2 = P[q] * nx + P[q + 1] * ny + P[q + 2] * nz - c;
        const s0 = d0 > 0, s1 = d1 > 0, s2 = d2 > 0; if (s0 === s1 && s1 === s2) continue;
        if (k + 9 > out.length) { const g = new Float32Array(out.length * 2); g.set(out); out = g; }
        if (s0 !== s1) put(P, i, j, d0, d1, o); if (s1 !== s2) put(P, j, q, d1, d2, o); if (s2 !== s0) put(P, q, i, d2, d0, o);
      }
    }
    cutLines.geometry.dispose(); cutLines.geometry = lines(out.slice(0, k)); cutLines.visible = S.axis !== 'off'; dirty = true;
  }

  // Sections. {axis: 'x'|'y'|'z'} or {normal: [x, y, z]}; at: position along the normal; flip: keep the other side.
  function section(o) {
    if (!o || o.axis === 'off') { S.axis = 'off'; S.preset = -1; apply(); return; }
    if (o.normal) { S.normal.set(...o.normal).normalize(); S.axis = 'n'; }
    else { S.axis = o.axis; S.normal.copy(AX['xyz'.indexOf(o.axis)]); }
    S.at = o.at ?? 0; S.preset = o.preset ?? -1;
    S.flip = o.flip ?? (S.normal.z > 0.9);       // a cut across z keeps what is below and is seen from above
    apply(); if (o.face !== false) { fitBox(); faceCut(); }
  }
  // Presets from the file: {n, normal, at} or the older {k: 'a', deg} (a plane through the z axis) and {k: 'c', z}.
  function preset(i) {
    const p = model?.views?.[i]; if (!p) return false;
    const out = model.out === -1 ? -1 : 1;
    if (p.normal) section({ normal: p.normal, at: p.at || 0, flip: p.flip, preset: i });
    else if (p.k === 'c') section({ normal: [0, 0, 1], at: p.z, flip: out >= 0, preset: i });
    else { const a = (p.deg ?? 90) * PI / 180; section({ normal: [Math.sin(a), -Math.cos(a), 0], at: 0, flip: out <= 0, preset: i }); }
    return true;
  }

  // ---- picking and measuring
  const ray = new THREE.Raycaster();
  function hitAt(x, y) {
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera({ x: (x - r.left) / r.width * 2 - 1, y: -(y - r.top) / r.height * 2 + 1 }, camera);
    const vis = items.filter((it) => it.on), hits = ray.intersectObjects(vis.map((it) => it.mesh), false).filter((h) => clip.distanceToPoint(h.point) >= -1e-6);
    const of = (h) => vis.find((it) => it.mesh === h.object), h = hits.find((q) => of(q).p.a >= 1) || hits[0];
    return h ? { h, it: of(h) } : null;
  }
  function select(it) {
    if (typeof it === 'string') it = items.find((x) => x.p.n === it) || null;
    if (picked) picked.mesh.material = picked.mat;
    picked = it || null; if (picked) picked.mesh.material = hiMat;
    dirty = true; emit('select', picked ? { name: picked.p.n, group: picked.p.g, index: picked.k } : null);
  }
  const toScreen = (v) => { const r = canvas.getBoundingClientRect(), q = v.clone().project(camera); return [(q.x + 1) / 2 * r.width, (1 - q.y) / 2 * r.height]; };
  // A point for measuring: snapped to the nearest mesh corner or section-outline point within 10 px unless free.
  function pointAt(x, y, free) {
    const r = canvas.getBoundingClientRect(), sx = x - r.left, sy = y - r.top, hit = hitAt(x, y);
    let p = null, onCut = false, snapped = false;
    if (S.axis !== 'off' && hit) {
      const q = ray.ray.intersectPlane(clip, new V3());          // inside a solid at the cut: the first face behind the plane looks away
      if (q && q.distanceTo(ray.ray.origin) < hit.h.distance - 1e-6 && hit.h.face.normal.clone().transformDirection(hit.h.object.matrixWorld).dot(ray.ray.direction) > 0) { p = q; onCut = true; }
    }
    if (!p && hit) p = hit.h.point.clone();
    if (!p) return null;
    if (!free) {
      let best = 10, sn = null; const near = 12 * perPixel();
      const test = (v) => { const [u, w] = toScreen(v), d = Math.hypot(u - sx, w - sy); if (d < best) { best = d; sn = v; } };
      if (hit && !onCut) { const P = hit.h.object.geometry.attributes.position, f = hit.h.face; for (const i of [f.a, f.b, f.c]) test(new V3().fromBufferAttribute(P, i).applyMatrix4(hit.h.object.matrixWorld)); }
      const C = cutLines.visible && cutLines.geometry.attributes.position;
      if (C) for (let i = 0; i < C.count; i++) { const v = new V3().fromBufferAttribute(C, i); if (v.distanceTo(p) < near) test(v); }
      if (!sn && C) {          // no corner near: the nearest point on the outline's lines (long straight cut edges have corners only at their ends)
        let bestD = near; const a = new V3(), b = new V3(), q = new V3(), ab = new V3();
        for (let i = 0; i + 1 < C.count; i += 2) {
          a.fromBufferAttribute(C, i); b.fromBufferAttribute(C, i + 1); ab.subVectors(b, a);
          const t = Math.max(0, Math.min(1, ab.lengthSq() ? q.subVectors(p, a).dot(ab) / ab.lengthSq() : 0));
          q.copy(a).addScaledVector(ab, t); const d = q.distanceTo(p); if (d < bestD) { bestD = d; sn = q.clone(); }
        }
      }
      if (sn) { p = sn.clone(); snapped = true; }
    }
    return { p, part: hit ? hit.it.p.n : '', onCut, snapped };
  }

  // ---- what changed against another version: new or altered parts green, what they replaced red and see-through
  function compare(prev) {
    while (ghostRoot.children.length) ghostRoot.remove(ghostRoot.children[0]);
    for (const it of items) { it.mat = it.base; if (it !== picked) it.mesh.material = it.base; }
    if (!prev) { dirty = true; return null; }
    const sig = (p) => p.h || JSON.stringify([p.m, p.x, p.c]);
    // parts are matched by their path in the tree; repeats of one path by their order
    const keyed = (parts) => { const seen = {}; return parts.map((p) => { const b = p.g + '/' + p.n; seen[b] = (seen[b] || 0) + 1; return [b + '#' + seen[b], p]; }); };
    const nowK = keyed(model.parts), oldK = keyed(prev.parts), keyOf = new Map(nowK.map(([k, p]) => [p, k]));
    const old = new Map(oldK), now = new Map(nowK); let add = 0, del = 0;
    for (const it of items) { const o = old.get(keyOf.get(it.p)); if (!o || sig(o) !== sig(it.p) || (!it.p.h && prev.meshes[o.m]?.pos.length !== model.meshes[it.p.m].pos.length)) { it.mat = addMat; if (it !== picked) it.mesh.material = addMat; add++; } }
    const G = geometries(prev);
    for (const [k, p] of oldK) {
      const n = now.get(k); if (n && sig(n) === sig(p) && (p.h || prev.meshes[p.m].pos.length === model.meshes[n.m].pos.length)) continue; del++;
      const holder = new THREE.Group(), inner = new THREE.Group(); if (p.x) { inner.matrixAutoUpdate = false; inner.matrix.set(...p.x); }
      const m = new THREE.Mesh(G[p.m].geom, delMat); m.renderOrder = 3; inner.add(m); holder.add(inner); holder.userData.n = p.n; ghostRoot.add(holder);
    }
    apply(); return { added: add, removed: del };
  }

  // ---- pointer and wheel
  const rimAt = (x, y) => { const r = canvas.getBoundingClientRect(), b = Math.max(28, 0.08 * Math.min(r.width, r.height));
    return x - r.left < b || r.right - x < b || y - r.top < b || r.bottom - y < b; };
  const angAt = (x, y) => { const r = canvas.getBoundingClientRect(); return Math.atan2(y - r.top - r.height / 2, x - r.left - r.width / 2); };
  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  const ptrs = new Map(); let mode = null, moved = 0, pinch = 0, twist = 0;
  const rimOK = opts.rim !== false;
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  canvas.addEventListener('pointerdown', (e) => {
    e.preventDefault(); canvas.focus({ preventScroll: true });
    try { canvas.setPointerCapture(e.pointerId); } catch (x) { /* synthetic events */ }
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY }); moved = 0;
    if (ptrs.size === 1) mode = (e.button === 2 || e.button === 1 || e.shiftKey) ? 'pan' : (e.altKey || (rimOK && rimAt(e.clientX, e.clientY))) ? 'roll' : 'orbit';
    else { mode = 'pinch'; const p = [...ptrs.values()]; pinch = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); twist = Math.atan2(p[1].y - p[0].y, p[1].x - p[0].x); }
    host.classList.toggle('cv-rolling', mode === 'roll');
  });
  canvas.addEventListener('pointermove', (e) => {
    const p = ptrs.get(e.pointerId);
    if (!p) { if (!ptrs.size && rimOK) host.classList.toggle('cv-rim', rimAt(e.clientX, e.clientY)); return; }
    const dx = e.clientX - p.x, dy = e.clientY - p.y, a0 = angAt(p.x, p.y); p.x = e.clientX; p.y = e.clientY; moved += Math.abs(dx) + Math.abs(dy);
    if (mode === 'orbit') turn(-dx * 0.0075, -dy * 0.0075);
    else if (mode === 'roll') roll(wrap(angAt(p.x, p.y) - a0));
    else if (mode === 'pan') pan(dx, dy);
    else if (mode === 'pinch' && ptrs.size >= 2) {
      const q = [...ptrs.values()], d = Math.hypot(q[0].x - q[1].x, q[0].y - q[1].y), t = Math.atan2(q[1].y - q[0].y, q[1].x - q[0].x);
      roll(wrap(t - twist)); twist = t; pan(dx / 2, dy / 2); if (pinch > 0 && d > 0) zoom(pinch / d, (q[0].x + q[1].x) / 2, (q[0].y + q[1].y) / 2); pinch = d;
    }
  });
  canvas.addEventListener('pointerleave', () => { if (!ptrs.size) host.classList.remove('cv-rim'); });
  const lift = (e) => {
    if (!ptrs.has(e.pointerId)) return;
    const tap = ptrs.size === 1 && moved < 6 && e.type === 'pointerup' && (mode === 'orbit' || mode === 'roll' || (mode === 'pan' && e.button === 0));
    ptrs.delete(e.pointerId); try { canvas.releasePointerCapture(e.pointerId); } catch (x) { /* already released */ }
    mode = ptrs.size === 1 ? 'orbit' : null; host.classList.remove('cv-rolling');
    if (tap) emit('tap', { x: e.clientX, y: e.clientY, shift: e.shiftKey });
  };
  canvas.addEventListener('pointerup', lift); canvas.addEventListener('pointercancel', lift); canvas.addEventListener('lostpointercapture', lift);
  canvas.addEventListener('wheel', (e) => {
    if (opts.wheel === 'ctrl' && !e.ctrlKey && !e.metaKey) return;      // embedded in a scrolling page: plain wheel scrolls the page
    e.preventDefault();
    const d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 120 : 1);
    zoom(Math.exp(Math.max(-150, Math.min(150, d)) * (e.ctrlKey ? 0.012 : 0.0016)), e.clientX, e.clientY);
  }, { passive: false });
  canvas.addEventListener('dblclick', () => { if (S.axis !== 'off') { S.flip = !S.flip; apply(); faceCut(); } });

  const resize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); place(); };
  const ro = new ResizeObserver(resize); ro.observe(host);
  (function loop() { if (disposed) return; requestAnimationFrame(loop); if (dirty) { dirty = false; renderer.render(scene, camera); emit('frame'); } })();
  resize();

  // ---- view state, for links and resets
  const r4 = (x) => +x.toFixed(4);
  function getState() {
    return { q: cam.q.toArray().map(r4), t: cam.target.toArray().map(r4), d: r4(cam.dist), o: S.ortho ? 1 : 0, e: S.edges ? 1 : 0, ph: S.photo ? 1 : 0,
      x: r4(S.explode), s: S.axis === 'off' ? null : { n: S.normal.toArray().map(r4), at: r4(S.at), f: S.flip ? 1 : 0, p: S.preset },
      hide: items.filter((it) => !it.on).map((it) => it.k) };
  }
  function setState(s) {
    if (!s) return;
    if (s.q) cam.q.fromArray(s.q).normalize(); if (s.t) cam.target.fromArray(s.t); if (s.d) cam.dist = s.d;
    if (s.o !== undefined) S.ortho = !!s.o; if (s.e !== undefined) S.edges = !!s.e; if (s.x !== undefined) S.explode = s.x;
    if (s.hide) { const h = new Set(s.hide); for (const it of items) it.on = !h.has(it.k); }
    if (s.s) { S.normal.fromArray(s.s.n); S.axis = 'n'; S.at = s.s.at; S.flip = !!s.s.f; S.preset = s.s.p ?? -1; } else if (s.s === null) S.axis = 'off';
    if (s.ph !== undefined && !!s.ph !== S.photo) setPhoto(!!s.ph);
    apply(); place();
  }

  const api = {
    THREE, renderer, scene, canvas, host, get camera() { return camera; }, get model() { return model; }, get items() { return items; },
    state: S, cam, clip, cutLines, get cutRange() { return cutRange; }, edgeMat,
    load(m, o = {}) { build(m, !!o.keepView); },
    view, fit: fitBox, snap, turn, roll, pan, zoom, faceCut, section, preset, place,
    setExplode(f) { S.explode = +f || 0; apply(); },
    setEdges(on) { S.edges = !!on; apply(); },
    setPhoto,
    setOrtho(on) { S.ortho = !!on; place(); },
    setCut(at) { S.at = at; S.preset = -1; apply(); },
    flipCut() { S.flip = !S.flip; apply(); },
    show(names, on = true) { const set = new Set([].concat(names)); for (const it of items) if (set.has(it.p.n) || set.has(it.k)) it.on = on; apply(); },
    showAll() { for (const it of items) it.on = true; apply(); },
    only(names) { const set = new Set([].concat(names)); for (const it of items) it.on = set.has(it.p.n) || set.has(it.k); apply(); },
    refresh: apply,
    select, hitAt, pointAt, toScreen, perPixel, compare, getState, setState, theme,
    get picked() { return picked; },
    on(ev, f) { (listeners[ev] ||= []).push(f); return () => { listeners[ev] = listeners[ev].filter((g) => g !== f); }; },
    redraw() { dirty = true; },
    renderNow() { renderer.render(scene, camera); },
    dispose() { disposed = true; ro.disconnect(); renderer.dispose(); canvas.remove(); },
  };
  return api;
}
