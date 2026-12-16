# cadview: a light 3-D viewer for CAD work

One JavaScript file (`dist/cadview.js`, 146 kB gzipped, three.js included) and a small Python package. It does three jobs:

| Job | How |
|---|---|
| Look at build123d work as you write it | `python -m cadview watch model.py`: the page reloads the model on every save and keeps your view |
| Put a model on humblehustle.dev or in any article | `<cad-view src="model.cvz">` or the page `index.html?src=model.cvz`, light and dark, phone and desktop |
| Make pictures to sketch on | the **Snapshot** button, or `python -m cadview snap`: high resolution, inked outlines, hatched cut faces, to scale in parallel views |


## Viewing build123d work

```bash
python -m cadview watch examples/joint.py      # opens http://127.0.0.1:8790, re-runs the script when any .py next to it changes
```

In the script, send what you want to see:

```python
from cadview import show, save
show(housing, shaft, name="Joint")                            # to the running page
show([housing, {"shape": cover, "alpha": 0.4, "mat": "plastic"}], views=[{"n": "Mid", "normal": [0, 1, 0], "at": 0}])
save(assembly, "joint.cvz", title="Joint")                    # a file, for the site or to send
```

`show()` works from any script, notebook or REPL while `python -m cadview serve` runs; with no server it writes
`<name>.cvz` instead. If the script fails in watch mode, the error appears over the view. Other commands:

```bash
python -m cadview open part.step            # one STEP, STL or .cvz file, reloaded when it changes
python -m cadview convert part.step part.cvz
```

What goes in: any build123d `Shape`. A `Compound` with children is an assembly: labels become the parts tree,
`color` the colour. A dict adds settings for one item: `name`, `color`, `alpha`, `group` ("Arm/Wrist"),
`explode` ([dx, dy, dz] at full explode; otherwise parts move away from the middle), `mat` (steel, aluminium,
brass, copper, plastic, rubber, pcb, glass: used by Photo), `hidden`, `tol` and `ang` (meshing). Identical parts
(the same geometry at another place, such as screws) are meshed once. The real CAD edges are drawn, not mesh
creases; tangent edges (fillet boundaries) are fainter.

## In the viewer

Drag turns freely (no fixed up, as in CAD packages); drag in the band at the edge of the view, or Alt-drag, spins
about the page axis; right-drag or Shift-drag pans; the wheel zooms at the pointer; two fingers pinch, pan and twist.
A click names a part. **Keys** lists the shortcuts.

- Views: Iso, Front, Top, Right, Fit, Square (snap to the nearest straight-on view), Parallel or perspective.
- Sections along X, Y, Z or the presets the file brings, with filled cut faces and the true cut outline; the slider
  moves the plane, a double-click flips it. A section keeps the side its normal points to and looks at it from the
  other side, in parallel projection (a Z section looks down from above).
- Parts tree with show, hide and "only"; Explode; Edges; Photo (physical materials, studio lighting, shadows).
- Measure: two clicks, snapped to corners and to the section outline; Shift-click for a free point.
- Changes: what is new or different from the version before, green; what it replaced, red. Works across live
  versions and across the versions listed in an index file.
- The address keeps the view (`#view=...`): copy it to send someone exactly what you see.
- Drop a `.cvz`, `.stl` or `.json` file on the view to open it.

## Snapshots to sketch on

**Snapshot** (key K) offers three styles: **Light** (pale shading, black outlines, hatched cut faces: the one to
draw over), **Lines** (a line drawing) and **Shaded** (as on screen). Sizes 1× to 4× the view, white or transparent
background, Download or Copy. With *Parallel projection* ticked the picture is to scale: it carries a scale bar
and the panel says how many pixels make a millimetre. Outlines are found in the image, so they keep one width at
any size; neighbouring cut faces hatch in opposite directions.

Without a browser window:

```bash
python -m cadview snap joint.cvz joint_iso.png --view iso --style light --size 1600x1000 --scale 2
python -m cadview snap joint.cvz joint_sec.png --section y:0 --style lines     # parallel, to scale
```

Exact drawing views for underlays (several in one browser session, each exactly W × H pixels about a centre):

```python
from cadview.snap import ortho
out = ortho("arm.cvz", [{"name": "front", "width": 1200, "height": 900, "center": [0, 0, 300],
                         "right": [1, 0, 0], "up": [0, 0, 1], "look": [0, 1, 0], "px_per_mm": 2.0}], style="light")
out["front"]["png"]   # PNG bytes; pixel (x, y) is at center + ((x + .5 - W/2) right - (y + .5 - H/2) up) / px_per_mm
out["front"]["ids"]   # (H, W) ints, top-down: 0 background, k + 1 for part k, + 0x800000 on a cut face
```

In the browser the same is `snapshot(viewer, {width, height, scale: 1, ids: true, ortho: {center, right, up, look, pxPerUnit}})`.
`ortho()` runs Google Chrome directly (no Playwright), on the GPU when there is one: two 6000 × 4000 views take
about 6 s. Outlines come from three passes: where the part changes, where the facing turns, and where the depth
steps within one part (a wall standing on a flange seen square on). Islands of one or two pixels of another part,
left where coplanar faces of two parts fight, are cleaned up before inking.

Each picture gets a `.json` next to it with its size and pixels per mm. Views: `iso`, `front`, `back`, `left`,
`right`, `top`, `bottom`, `iso-back`, `preset-1` …, or `--section x:12.5[:flip]`. Needs Playwright and Google Chrome.

## Embedding

As a page (the site embeds this one):

```
index.html?src=model.cvz                full controls
index.html?src=model.cvz&ui=min         the view and three small buttons
index.html?src=model.cvz&ui=none&view=preset-1
```

Other options: `title`, `view` (as for snap, or `section-x`), `edges=0`, `model` (in an index), `wheel=ctrl`
(a plain wheel scrolls the page). Inside an article, without a frame:

```html
<script type="module" src="/viewer/dist/cadview.js"></script>
<cad-view src="joint.cvz" view="iso" style="height: 380px"></cad-view>
```

`examples/widget.html` shows two in a page. The widget defaults to `ui="min"` and leaves the wheel to the page.

Framed, the parent page can drive it with `postMessage({cadview: {id, do, arg}})`: `view`, `section`, `explode`,
`edges`, `photo`, `ortho`, `only`, `showAll`, `select`, `getState`, `setState`, `snapshot` (answers with the PNG).
The frame posts `{cadview: {event: 'load' | 'select', ...}}` back.

From code: `import { mountApp, createViewer, snapshot, parse } from './dist/cadview.js'`. `createViewer(element)` is
the bare engine (no controls) with the API listed at the end of `src/viewer.js`.

Several versions of several models: give `src` an index file,
`{"models": [{"id", "title", "versions": [{"v", "file", "note", "time"}]}]}`; the page shows a tab per model and a
version slider.

## Size

A model of a few dozen parts is 50–300 kB: positions are 16-bit inside each part's box (15 µm on a 1 m part),
indices 16-bit where they fit, normals are worked out in the browser, and the file is gzipped (undone by the
browser's own `DecompressionStream`). `FORMAT.md` has the layout. The page loads nothing from other hosts.

## Building

```bash
cd tools/viewer && npm install && npm run build        # dist/cadview.js (commit it: the site serves it as is)
npm run watch                                          # while working on src/
```

`src/three.js` lists the parts of three.js the viewer uses; add to it when you use another. Python: build123d,
numpy; Playwright for `snap`. Tests: `python -m pytest tools/viewer/tests`.

| File | What |
|---|---|
| `src/viewer.js` | the engine: scene, CAD camera, sections, picking, measuring, explode, photo, compare |
| `src/snapshot.js` | pictures: id and normal passes, ink, hatching, scale bar |
| `src/ui.js` | the controls, parts tree, keys, live updates, postMessage |
| `src/format.js` | reading .cvz, index .json, the older base64 .json, STL |
| `src/main.js` | the entry: `<cad-view>`, the page, exports |
| `cadview/` | Python: `tess.py` (build123d to meshes and edges), `cvz.py` (the file), `server.py` (live), `snap.py` |
