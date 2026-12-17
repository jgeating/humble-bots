# fans: process notes, 2026-12-16

Evening run of the library agent: briefs and collector notes.


## Evening run, F2 (library agent brief)

Drop: `drops/claude/claude_n_zfill-pq-gdstime-ystech_20261216.json` (space `zfill-pq-gdstime-ystech`), 298 fill records, field `pq_curve` only.
Worklist: GDSTIME 1,036 rows at L1, 0 with a curve -> 298 filled (all 298 miss only the P-Q curve, so L2 should go 7,346 -> about 7,644;
the brief's target of 7,950 was not reached). YS Tech USA 708 rows: 0 filled (no chart exists on its pages, see below).

### GDSTIME
- 60 series pages (gdstime.com/pro1/N.html, list_45/N, list_47/N). Each page's "page-1" spec image (the JPG just before the table JPG in page order,
  already in the private vendor-files folder) holds a "P@Q CURVE (AT RATED VOLTAGE)" chart in its left half: 4-5 coloured curves, one per speed,
  legend "NNNNRPM", axes CFM and inH2O (converted). 57 of 60 series have such an image saved; pro1/67 and pro1/77 have no page-1 image;
  pro1/106 shows no chart; list_47/96-98 (blowers) show a drawing, not a chart.
- Method: OCR finds the chart header, the chart is cropped (header + 28 px to +300 px, left half) and upscaled 2x, then the unmodified
  pq_color tracer and the library's end gate (10 %, 5 % on multi-curve charts, no change). One check added in a scratch copy of pq_img_fill.py:
  the matched curve's legend entry (swatch hue next to the OCR'd "NNNNRPM" text) must equal the row's speed_rpm (0.5 %). It removed 8 rows whose ends fit
  a curve of another speed (for example a 7000 rpm row whose table ends equal the 5500 rpm curve) and 15 curves with no legible legend entry.
- End error against the table (298 curves): airflow end median 0.29 %, p90 0.70 %, max 1.46 %; pressure end median 0.24 %, p90 0.61 %, max 1.73 %.
- Eye check: 21 random overlays and the 12 worst-end overlays (contact sheets): all sit on the drawn curve of the legend speed. No rejects.
- The chart is "at rated voltage", while the table lists the same speed at 5, 12, 24, 48 V with identical airflow and pressure. The one curve is filed for each of
  those rows (stated in each record's notes). Review: decide whether the curve belongs to the other voltages.
- Why only 298 of 1,036: the chart shows 4-5 speeds per series, the table lists more rows. 636 rows have a speed with no curve on the chart or ends off by more than the gate.

### Not published (do not search again)
- GDSTIME 738 rows: speed not charted (or ends off the gate). 35 rows in 3 series (blowers pro1/96-98): no chart. Rows of pro1/67 and pro1/77: no page-1 image.
- YS Tech USA: product pages (3 read: NYW030100012LH, a YW04015 fan, one DC blower), the 50 mm category page and the sitemap show only a product photo and the text
  "P/Q Curve: N". The raster chart the brief expected is not on ystechusa.com. The numbered charts are in the Yen Sun catalogue on ystech.com.tw (ClaudeBot disallowed). Stopped there.

### Blockers
| site | why | unblock |
|---|---|---|
| www.ystech.com.tw | robots.txt disallows ClaudeBot | owner decision, or a person fetching the Yen Sun catalogue chart sheet per curve number (NYW, YW series) |
No LOGIN items.

### What was slow
- pq_img_fill with a legend check takes about 3 minutes for 1,000 rows (OCR per row on cached images is cheap, the legend reread per row is not).
- First attempt on the whole page image found no frame (grid lines too faint against the page); cropping by the OCR'd header fixed it.

### Proposals
1. Add the legend-speed check (scratch `gds_fill.py`, about 30 lines) to `pq_img_fill.py` as an option for charts that label curves by speed: the end gate alone can accept the wrong speed's curve when the table repeats airflow across speeds.
2. A crop-by-header helper in pq_color for spec sheets with the chart in one corner of a long image.
3. YS Tech charts: a catalogue per series from the owner's browser would turn 708 rows into candidates (curve number maps to a chart, one chart per series).

## Evening run, F1 (library agent brief)

Drop: `drops/claude/claude_n_zfill-pq-protechnic-evercool_20261216.json` (space `zfill-pq-protechnic-evercool`), 55 fill records (pq_curve only).
Worklist: Protechnic 1,033 + Evercool 137 at "P-Q missing" -> expected 1,033 + 82. L2 7,346 -> about 7,401. The target of 7,950 is not reachable from these two makers.

### Result
- **Protechnic Electric: 0 filled.** The brief says the maker prints P-Q charts as raster images on the cited pages. It does not.
  All 46 size pages (every sub-series table the 1,033 rows come from) were fetched once; every image on them was opened
  (photo of the fan + outline drawing "OUTLINE(mm)" per sub-series, 141 images in contact sheets). No P-Q or curve text on any
  page, no PDF link, sitemap (posts, pages, categories) lists no download or catalogue page. The tables print airflow and
  pressure maxima only. Nothing to trace; do not search again.
- **Evercool: 55 of 137 filled.** The 137 are what the round-3 run could not trace. Cause 1 (32 rows, 32 single-model pages):
  no chart on the page (only a photo, dimension drawing, pin-out). Cause 2: the series chart's grey speed line (M or H) has the
  same grey as the grid, so pq_color drops it. Cause 3: coloured curves whose ends differ 5-14 % from the table row.
  Only cause 2 was worked on: 55 rows now filled (EC1708 ... EC14025 series, all on a grey line).

### Method (tool change, nothing edited in libraries/fans/tools)
Scratch copy `pq_grey.py` (wraps `pq_color.color_curves`) adds grey curves: pixels with saturation < 0.2 and gray 120-215 inside the
chart box; grid lines erased as +-3 px bands at the OCR-read tick positions; 3x3 opening (kills the 1-2 px halos around the
coloured curves); a 35 px dilation used only for connectivity (a closing does not bridge a gap in a thin diagonal line); curve
read column by column from the undilated pixels; gaps at the erased bands are interpolated by `sample()`. A copy of
`pq_img_fill.py` imports it. The gate is the tools' own (10 % single curve, 5 % multi-curve; ambiguity rule unchanged).
Without the grey extension the unchanged tool fills 0 of these 105 mapped rows.
- End error vs the table, 55 rows: free-air flow median 0.99 %, p90 1.93 %; shut-off pressure median 2.02 %, p90 3.88 % (max 4.48 %).
  The pressure end sits low by design: the table prints rounded inH2O, the chart's curve starts on the left axis.
- Checked by eye: 20 random overlays and the 10 worst-end overlays (contact sheets), all points on the drawn grey line.
- Families sharing a chart: rows with the same table values (12 V / 24 V / 05 V variants) get the same curve.
- Not checked: that the grey line is the speed the table row means (matched by ends only, as in the earlier drops).

### Not published (do not search again)
- Protechnic: no P-Q data on the public site (above).
- Evercool single-model pages (32 rows: EC12025H12BP, EC4010TH12BP, EC9225M05E, EC7530M05E-B, RCFAN-3 ...): no chart.
- 50 Evercool series rows: best chart curve 5-14 % off the table row, or two curves fit about equally (EC6025HH 12/24 V). Gate kept.

### Blockers
| site | why | unblock |
|---|---|---|
| none | protechnic.com.tw and evercool.com.tw answered every request (about 190, 1 per second) | - |
No LOGIN items.

### Slow spots
- A morphological closing cannot join pieces of a thin sloping line; the first three grey attempts found nothing because of it.
- The brief's premise about Protechnic cost the hour: 141 images had to be looked at to be sure.

### Proposals
1. Put the grey-curve extension into `pq_color.py` (needs a test chart with a grey line; EC12025-PQ.jpg is one).
2. Ask Protechnic for a catalogue is not possible (no contact); mark the 1,033 rows `not_published: ["pq_curve"]` once proposal 1 of the 12-15 F1 notes exists.
3. A 5 % gate on rounded table pressures rejects correct curves at low pressure (inH2O printed to 2-3 digits); a gate on absolute error in Pa plus relative error would be fairer. Not applied.
