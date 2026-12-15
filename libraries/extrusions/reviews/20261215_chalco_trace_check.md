# Check of the Chalco idea (fetch PDFs, extract, crop, trace), 2026-12-15

The owner's idea: fetch the maker's PDFs, pull out the section drawing, crop it, trace it into a vector outline, and get L2 (area, kg/m, stiffness). Checked against what Chalco publishes and how the agents work today.

## Verdict

**It works for makers that publish vector PDFs or CAD, and a kg/m to check against. It does not get Chalco to L2.** At Chalco, tracing gives a drawn shape, not a section you can trust. Use Chalco for L1, which its 53 records already have through the section images, and spend the tracing effort on makers that publish dimensions and kg/m.

## What Chalco publishes (looked at in the browser today)

| Question | Chalco |
|---|---|
| PDFs? | None found. The two pages the records cite have no PDF, CAD or download links. Drawings are inline JPG/WebP, 800 × 399 px, with the product photo beside them. |
| One drawing per size? | No. **One schematic per series**, with letter dimensions (d, 4-d1, E, T, F) and a size table below it. It is not to scale for any one size. |
| Detail | Outer size, bore, corner holes, some slot widths. **No corner radii, slot depths or cavity coordinates** (already flagged `section_missing:` on all 52 drawn records). |
| kg/m published? | **No** (0 of 53 records). Only Technomatic publishes it (7 records). |
| Fetchable? | Images are hotlink-protected: 404 without the page as Referer (2026-12-14 drop notes). |

So a traced Chalco outline would be one series sketch stretched to each size, with made-up fillets, and there would be no kg/m to check it against. Under the new rules it would plot, but ringed red for good, and its area, kg/m and stiffness would look exact when they aren't.

## How the agents work today, against each step

| Step | Today | Gap |
|---|---|---|
| Fetch PDFs | Claude subagents use web fetch (it returns text, and binary files often fail). The local Claude session can use the browser pane. Overnight ChatGPT: web search only, no shell network. Gemini CLI: sandboxed. | Nothing stores the raw files: the private repository has **no Git LFS rules yet** (0 LFS files). |
| Extract | The pinned solver environment has ezdxf, but **no PDF library** (PyMuPDF) and **no image library** (OpenCV). | A small separate tools environment is needed; the solver lock stays untouched. |
| Crop | A model can find the drawing on a page image and give a crop box. | Fine, but slow at volume. |
| Trace | Raster: threshold, contour, then fit lines and arcs. Vector PDF: read the paths directly, which is exact. | Raster tracing of a 800 px schematic gives about 0.1–0.3 mm per pixel: not enough for fillets. |
| Check | `section.checked()` now passes a traced outline when its kg/m is within 3 % of the published value. | Needs a published kg/m. |

## Recommended order for extrusion L2

1. **Maker CAD** (DXF/STEP): exact. `ezdxf` reads DXF today.
2. **Vector PDF catalogues**: read the outline paths directly (PyMuPDF), scale them to the published outer size, then run the kg/m check.
3. **Raster trace**: only where the maker publishes kg/m, so the check can pass. Mark it `traced_drawing`.
4. **Schematic only** (Chalco and most Chinese tube makers): stay at L1. Ask the maker for CAD through the login queue or a request for quote (the owner does those).

## Next steps (plumbing)

- Git LFS in the private repository for `vendor-files/**` (PDF, DXF, STEP, images), and a fetch helper that stores each file with its URL and access date.
- `libraries/extrusions/trace.py`: vector-PDF paths to a section loop, and a raster trace behind a flag. Run on Technomatic (it publishes kg/m) first, to prove the 3 % check.
- A brief to find which extrusion makers publish CAD or kg/m. That decides where L2 can come from at all.
