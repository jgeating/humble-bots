// node --test tests/   (run from tools/viewer; needs `npm install` for three)
import test from 'node:test';
import assert from 'node:assert/strict';
import { Vector3 as V } from 'three';
import { measure, closest, meshProps } from '../src/measure.js';

const near = (a, b, tol = 1e-6) => assert.ok(Math.abs(a - b) < tol, `${a} != ${b}`);
const row = (res, label) => { const r = res.rows.find((x) => x[0].startsWith(label)); assert.ok(r, `no row ${label} in ${JSON.stringify(res.rows.map((x) => x[0]))}`); return r[1]; };
// a cylinder face's points: rings at the two ends
function cyl(o, d, r, z0, z1, inner = false) {
  const pts = []; for (const z of [z0, z1]) for (let k = 0; k < 24; k++) { const a = k / 24 * 2 * Math.PI; pts.push(o.x + r * Math.cos(a), o.y + r * Math.sin(a), z); }
  return { kind: 'face', type: 'c', o: new V(o.x, o.y, 0), d: new V(...d), r, inner, area: 2 * Math.PI * r * (z1 - z0), pts: Float32Array.from(pts) };
}
const plane = (o, n, area = 1) => ({ kind: 'face', type: 'p', o: new V(...o), n: new V(...n).normalize(), area, pts: Float32Array.from(o) });

test('one face: plane area, cylinder diameter and area', () => {
  near(row(measure([plane([0, 0, 0], [0, 0, 1], 12.5)]), 'Area'), 12.5);
  const c = measure([cyl({ x: 0, y: 0 }, [0, 0, 1], 3, 0, 10, true)]);
  near(row(c, 'Diameter'), 6); near(row(c, 'Area'), 2 * Math.PI * 3 * 10, 1e-9); near(row(c, 'Length along axis'), 10, 1e-5);
});

test('parallel planes: distance; tilted planes: angle', () => {
  near(row(measure([plane([0, 0, 0], [0, 0, 1]), plane([5, 5, 12], [0, 0, -1])]), 'Distance'), 12);
  near(row(measure([plane([0, 0, 0], [0, 0, 1]), plane([0, 0, 0], [0, 1, 1])]), 'Angle'), 45, 1e-9);
});

test('two holes side by side: minimum, centre and maximum distance', () => {
  const r = measure([cyl({ x: 0, y: 0 }, [0, 0, 1], 2, 0, 10, true), cyl({ x: 20, y: 0 }, [0, 0, 1], 3, 0, 10, true)]);
  near(row(r, 'Minimum distance'), 15); near(row(r, 'Centre distance'), 20); near(row(r, 'Maximum distance'), Math.hypot(25, 10), 1e-5);
});

test('shaft in a bore (coaxial): the gap all round', () => {
  const r = measure([cyl({ x: 0, y: 0 }, [0, 0, 1], 8, 0, 10), cyl({ x: 0, y: 0 }, [0, 0, 1], 8.2, 0, 10, true)]);
  near(row(r, 'Minimum distance'), 0.2, 1e-6); near(row(r, 'Centre distance'), 0);
});

test('circle and plane, axis parallel to the plane', () => {
  const circle = { kind: 'edge', type: 'c', o: new V(0, 0, 10), d: new V(1, 0, 0), r: 4, length: 2 * Math.PI * 4, pts: Float32Array.from([0, 0, 14, 0, 0, 6]) };
  const r = measure([circle, plane([0, 0, 0], [0, 0, 1])]);
  near(row(r, 'Minimum distance'), 6); near(row(r, 'Centre distance'), 10); near(row(r, 'Maximum distance'), 14);
});

test('points, sums and the closest pair', () => {
  const r = measure([{ kind: 'point', p: new V(0, 0, 0) }, { kind: 'point', p: new V(3, 4, 0) }]);
  near(row(r, 'Distance'), 5); assert.equal(r.line.length, 2);
  near(row(measure([plane([0, 0, 0], [0, 0, 1], 2), plane([0, 0, 1], [0, 0, 1], 3), plane([0, 0, 2], [0, 0, 1], 4)]), 'Total area'), 9);
  near(closest(Float32Array.from([0, 0, 0, 10, 0, 0]), Float32Array.from([10, 1, 0, 50, 50, 50])).d, 1);
});

test('mesh volume and area of a unit cube', () => {
  const P = Float32Array.from([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1]);
  const I = Uint32Array.from([0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7]);
  const m = meshProps(P, I); near(m.volume, 1); near(m.area, 6);
});
