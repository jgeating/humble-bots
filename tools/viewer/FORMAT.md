# The .cvz model file

gzip of:

| Bytes | What |
|---|---|
| 0–3 | `CVZ1` |
| 4–7 | header length *n*, uint32 little-endian |
| 8 … 8+*n* | the header, UTF-8 JSON, then zero bytes to a multiple of 4 |
| then | the binary block; header offsets count from its start, every array starts on a multiple of 4 |

Header:

```json
{
  "format": "cvz", "version": 1, "title": "Joint", "units": "mm", "note": "wall 3 mm", "time": "2026-12-15 23:27", "v": 3,
  "meshes": [{ "bb": [x0, y0, z0, x1, y1, z1], "nv": 340, "nt": 680,
               "p": [offset, bytes], "i": [offset, bytes], "w": 2, "e": [offset, bytes], "s": [offset, bytes] }],
  "parts":  [{ "n": "Screw M3 #1", "g": "Joint/Screws", "c": "#6f747a", "a": 1, "m": 4,
               "x": [16 numbers, row-major], "e": [dx, dy, dz], "mat": "steel", "h": "3f2a9c01de", "o": 0, "t": 1 }],
  "views":  [{ "n": "Through the axis", "normal": [0, 1, 0], "at": 0, "flip": false }],
  "meta":   {}
}
```

Meshes (shared by any number of parts):

- `p`: points, uint16 ×3. A point is `bb.min + q / 65535 × (bb.max − bb.min)`.
- `i`: triangles, uint16 ×3 when `w` is 2, else uint32 ×3. Counter-clockwise seen from outside.
- `e`: optional CAD edges as segments, two quantized points each (uint16 ×6), same box. Without them the viewer
  draws creases sharper than 30°.
- `s`: optional tangent edges (where two faces meet smoothly), drawn faintly.

No normals: the viewer averages the faces round each point that lie within 35° of each other, so flat faces stay
flat and faceted cylinders read as round. Points shared by neighbouring faces must be welded (one index) for that.

Parts: `n` name, `g` path in the parts tree (`/` between levels), `c` colour, `a` opacity (below 1: see-through,
not inked in snapshots), `m` mesh index, `x` placement of the mesh (none: as stored), `e` explode offset at full
explode (none: away from the middle of the model), `mat` material for photo mode, `h` a fingerprint of the
geometry (equal fingerprints compare as unchanged between versions), `o: 0` hidden at first, `t: 1` cut face drawn
over the others' (a tapped part's thread over a plain screw).

Views are section presets. `normal` and `at` place the plane; the part on the side the normal points to stays and
is seen from the other side; `flip` keeps the other side.

The viewer also reads an index of models and versions (`{"models": [...]}`), the older base64 JSON document
(`meshes[].p/i` as base64 float32 and uint16/uint32, `w: 2` for 16-bit; `parts[].e` an explode level along z),
and STL.
