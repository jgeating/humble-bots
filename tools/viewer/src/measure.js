// What a selection measures, as Onshape shows it: one face gives its area (and diameter for a cylinder), two give
// the distance or angle between them, a circle or hole with another gives minimum, centre and maximum distance.
// Pure geometry on world-space entities (viewer.js makes them from the file's face and edge data); no drawing.
//
// An entity: {kind: 'face'|'edge'|'point'|'part', type, name, ...}
//   face  type p (plane: o, n), c (cylinder: o, d, r, inner), k (cone: o = apex, d, half, inner), s (sphere: o, r, inner),
//         t (torus: o, d, R, r), o (other); area; pts: its tessellation points (Float32Array, xyz...)
//   edge  type l (line: a, b), c (circle or arc: o, d, r), o (other); length; pts: its segment points
//   point p
//   part  volume, area, size (bounding box), pts
// Vectors are THREE.Vector3. Each result row: [label, value, unit?] with value a number (or text).
import { Vector3 as V3 } from './three.js';

const DEG = 180 / Math.PI, PAR = 1e-4;

// The axis an entity turns about (cylinder, cone, circle) or null.
const axisOf = (e) => ((e.kind === 'face' && (e.type === 'c' || e.type === 'k' || e.type === 't')) || (e.kind === 'edge' && e.type === 'c') ? { o: e.o, d: e.d } : null);
const centreOf = (e) => (e.kind === 'point' ? e.p : (e.kind === 'face' && e.type === 's') || (e.kind === 'edge' && e.type === 'c') ? e.o : null);
const radiusOf = (e) => (e.kind === 'face' && (e.type === 'c' || e.type === 's')) || (e.kind === 'edge' && e.type === 'c') ? e.r : e.kind === 'point' ? 0 : null;
const planeOf = (e) => (e.kind === 'face' && e.type === 'p' ? { o: e.o, n: e.n } : null);
const lineOf = (e) => (e.kind === 'edge' && e.type === 'l' ? { o: e.a, d: e.b.clone().sub(e.a).normalize() } : null);

function distLines(a, b) {           // shortest distance between two lines (point o, unit direction d)
  const w = a.o.clone().sub(b.o), c = new V3().crossVectors(a.d, b.d), l = c.length();
  if (l < PAR) return w.sub(a.d.clone().multiplyScalar(w.dot(a.d))).length();
  return Math.abs(w.dot(c)) / l;
}
const distPointLine = (p, L) => { const w = p.clone().sub(L.o); return w.sub(L.d.clone().multiplyScalar(w.dot(L.d))).length(); };
const angle = (u, v) => Math.acos(Math.min(1, Math.abs(u.dot(v)))) * DEG;          // between lines or planes: 0 to 90°
// span of an entity's points along a direction
function span(e, d, o) {
  let lo = Infinity, hi = -Infinity; const P = e.pts;
  if (!P || !P.length) { const c = centreOf(e) || o; const s = c.clone().sub(o).dot(d); return [s, s]; }
  for (let i = 0; i < P.length; i += 3) { const s = (P[i] - o.x) * d.x + (P[i + 1] - o.y) * d.y + (P[i + 2] - o.z) * d.z; if (s < lo) lo = s; if (s > hi) hi = s; }
  return [lo, hi];
}

// Smallest distance between the two point sets (tessellation points, so within the meshing tolerance), and the two
// points. Large sets are thinned to keep it under ~4 million pairs.
export function closest(A, B) {
  const na = A.length / 3, nb = B.length / 3, step = Math.max(1, Math.ceil(Math.sqrt(na * nb / 4e6)));
  let best = Infinity, ia = 0, ib = 0;
  for (let i = 0; i < na; i += step) {
    const x = A[3 * i], y = A[3 * i + 1], z = A[3 * i + 2];
    for (let j = 0; j < nb; j += step) { const dx = B[3 * j] - x, dy = B[3 * j + 1] - y, dz = B[3 * j + 2] - z, d = dx * dx + dy * dy + dz * dz; if (d < best) { best = d; ia = i; ib = j; } }
  }
  const p = new V3(A[3 * ia], A[3 * ia + 1], A[3 * ia + 2]), q = new V3(B[3 * ib], B[3 * ib + 1], B[3 * ib + 2]);
  return { d: Math.sqrt(best), p, q, approx: step > 1 };
}

const TYPE = { p: 'Plane', c: 'Cylinder', k: 'Cone', s: 'Sphere', t: 'Torus', o: 'Surface', l: 'Line', a: 'Arc' };
export function describe(e) {
  if (e.kind === 'part') return 'Part';
  if (e.kind === 'point') return 'Point';
  if (e.kind === 'edge') return e.type === 'c' ? (Math.abs(e.length - 2 * Math.PI * e.r) < 1e-3 * e.r ? 'Circle' : 'Arc') : e.type === 'l' ? 'Line' : 'Edge';
  const t = TYPE[e.type] || 'Face';
  return (e.type === 'c' || e.type === 'k' || e.type === 's') ? (e.inner ? t + ' (hole)' : t) : t;
}

// One entity on its own.
function one(e) {
  const r = [];
  if (e.kind === 'part') {
    if (e.volume) r.push(['Volume', e.volume, '³']);
    if (e.area) r.push(['Surface area', e.area, '²']);
    if (e.size) r.push(['Size', e.size.map((x) => x.toFixed(2)).join(' × '), '']);
    return r;
  }
  if (e.kind === 'point') return [['x', e.p.x, ''], ['y', e.p.y, ''], ['z', e.p.z, '']];
  if (e.kind === 'edge') {
    if (e.type === 'c') { const full = Math.abs(e.length - 2 * Math.PI * e.r) < 1e-3 * e.r; r.push(['Diameter', 2 * e.r], ['Radius', e.r]); if (!full) r.push(['Arc length', e.length]); }
    else r.push(['Length', e.length]);
    return r;
  }
  if (e.type === 'c') r.push(['Diameter', 2 * e.r]);
  if (e.type === 's') r.push(['Diameter', 2 * e.r]);
  if (e.type === 'k') r.push(['Half-angle', e.half * DEG, '°']);
  if (e.type === 't') r.push(['Major radius', e.R], ['Minor radius', e.r]);
  r.push(['Area', e.area, '²']);
  if (e.type === 'c' && e.pts) { const [lo, hi] = span(e, e.d, e.o); r.push(['Length along axis', hi - lo]); }
  return r;
}

// min, centre and max distance between two round things with parallel axes, allowing for an offset along the axis
function roundPair(a, b, A, B) {
  const D = distLines(A, B), ra = radiusOf(a), rb = radiusOf(b);
  let radMin, radMax = D + ra + rb;
  if (D >= ra + rb) radMin = D - ra - rb; else if (D <= Math.abs(ra - rb)) radMin = Math.abs(ra - rb) - D; else radMin = 0;
  const [a0, a1] = span(a, A.d, A.o), [b0, b1] = span(b, A.d, A.o);
  const gap = Math.max(0, b0 - a1, a0 - b1), far = Math.max(Math.abs(b1 - a0), Math.abs(a1 - b0));
  const r = [['Centre distance', D]];
  if (gap > 1e-6) r.push(['Axial gap', gap]);
  r.unshift(['Minimum distance', Math.hypot(radMin, gap)]); r.push(['Maximum distance', Math.hypot(radMax, far)]);
  return r;
}

function two(a, b) {
  const pa = planeOf(a), pb = planeOf(b), A = axisOf(a), B = axisOf(b), La = lineOf(a), Lb = lineOf(b), ca = centreOf(a), cb = centreOf(b);
  // plane and plane
  if (pa && pb) {
    if (Math.abs(pa.n.dot(pb.n)) > 1 - PAR) return [['Distance', Math.abs(pb.o.clone().sub(pa.o).dot(pa.n))]];
    return [['Angle', angle(pa.n, pb.n), '°'], ...minRow(a, b)];
  }
  // plane and an axis (cylinder, cone, circle) or a line
  const P = pa || pb, X = pa ? (B || Lb) : (A || La), xe = pa ? b : a;
  if (P && X) {
    const dn = Math.abs(X.d.dot(P.n));
    if (dn < PAR) {                                         // axis or line parallel to the plane
      const c = Math.abs(X.o.clone().sub(P.o).dot(P.n)), r = radiusOf(xe);
      if (r) return [['Minimum distance', Math.max(0, c - r)], ['Centre distance', c], ['Maximum distance', c + r]];
      return [['Distance', c]];
    }
    if (dn > 1 - PAR && xe.kind === 'edge' && xe.type === 'c') return [['Distance', Math.abs(xe.o.clone().sub(P.o).dot(P.n))]];   // a circle lying parallel to the plane
    return [['Angle', 90 - angle(X.d, P.n), '°'], ...minRow(a, b)];
  }
  // two axes
  if (A && B) {
    if (Math.abs(A.d.dot(B.d)) > 1 - PAR) return roundPair(a, b, A, B);
    return [['Angle between axes', angle(A.d, B.d), '°'], ['Axis distance', distLines(A, B)], ...minRow(a, b)];
  }
  // a point (vertex, sphere or circle centre) and an axis or line
  const pt = (x) => (x.kind === 'point' ? x.p : null), Pa = pt(a), Pb = pt(b);
  if ((Pa && (B || Lb)) || (Pb && (A || La))) {
    const p = Pa || Pb, L = Pa ? (B || Lb) : (A || La), e = Pa ? b : a, c = distPointLine(p, L), r = radiusOf(e);
    if (r) return [['Minimum distance', Math.abs(c - r)], ['Distance to axis', c], ['Maximum distance', c + r]];
    return [['Distance', c]];
  }
  if ((Pa && pb) || (Pb && pa)) { const p = Pa || Pb, pl = pa || pb; return [['Distance', Math.abs(p.clone().sub(pl.o).dot(pl.n))]]; }
  // two lines
  if (La && Lb) {
    if (Math.abs(La.d.dot(Lb.d)) > 1 - PAR) return [['Distance', distLines(La, Lb)]];
    return [['Angle', angle(La.d, Lb.d), '°'], ...minRow(a, b)];
  }
  if (La && B || Lb && A) { const L = La || Lb, X = A || B; if (Math.abs(L.d.dot(X.d)) > 1 - PAR) { const e = A ? a : b, c = distLines(L, X); return [['Minimum distance', Math.max(0, c - radiusOf(e))], ['Distance to axis', c]]; } }
  // two centres (spheres, circles, points)
  if (ca && cb) { const r = [['Centre distance', ca.distanceTo(cb)]]; const d = cb.clone().sub(ca); r.push(['Δx', d.x], ['Δy', d.y], ['Δz', d.z]); return r; }
  return minRow(a, b);
}

function minRow(a, b) {
  if (!a.pts || !b.pts) return [];
  const c = closest(a.pts, b.pts), d = c.q.clone().sub(c.p);
  return [['Minimum distance' + (c.approx ? ' (approx.)' : ''), c.d], ['Δx', d.x], ['Δy', d.y], ['Δz', d.z]];
}

// The rows for a selection, and the two points of the shortest distance (for a line in the view) when there is one.
export function measure(sel) {
  if (!sel.length) return { rows: [] };
  if (sel.length === 1) return { rows: one(sel[0]) };
  if (sel.length === 2) {
    const rows = two(sel[0], sel[1]);
    let line = null;
    const [a, b] = sel;
    if (a.kind === 'point' && b.kind === 'point') { line = [a.p, b.p]; const d = b.p.clone().sub(a.p); return { rows: [['Distance', d.length()], ['Δx', d.x], ['Δy', d.y], ['Δz', d.z]], line }; }
    if (rows.some((r) => /^Minimum/.test(r[0])) && a.pts && b.pts) { const c = closest(a.pts, b.pts); if (c.d > 1e-6) line = [c.p, c.q]; }
    return { rows, line };
  }
  const faces = sel.filter((e) => e.kind === 'face'), edges = sel.filter((e) => e.kind === 'edge'), rows = [];
  if (faces.length) rows.push([`Total area (${faces.length} faces)`, faces.reduce((s, e) => s + e.area, 0), '²']);
  if (edges.length) rows.push([`Total length (${edges.length} edges)`, edges.reduce((s, e) => s + e.length, 0)]);
  return { rows };
}

// Volume, area and box of a closed triangle mesh in world space (P: xyz..., I: triangles).
export function meshProps(P, I) {
  let vol = 0, area = 0; const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (let i = 0; i < P.length; i += 3) for (let k = 0; k < 3; k++) { lo[k] = Math.min(lo[k], P[i + k]); hi[k] = Math.max(hi[k], P[i + k]); }
  for (let t = 0; t < I.length; t += 3) {
    const a = I[t] * 3, b = I[t + 1] * 3, c = I[t + 2] * 3;
    const ax = P[a], ay = P[a + 1], az = P[a + 2], bx = P[b], by = P[b + 1], bz = P[b + 2], cx = P[c], cy = P[c + 1], cz = P[c + 2];
    vol += (ax * (by * cz - bz * cy) - ay * (bx * cz - bz * cx) + az * (bx * cy - by * cx)) / 6;
    const ux = bx - ax, uy = by - ay, uz = bz - az, vx = cx - ax, vy = cy - ay, vz = cz - az;
    area += Math.hypot(uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx) / 2;
  }
  return { volume: Math.abs(vol), area, size: [0, 1, 2].map((k) => hi[k] - lo[k]) };
}
