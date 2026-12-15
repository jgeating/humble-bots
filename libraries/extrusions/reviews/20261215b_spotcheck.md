# Extrusions spot-check 2026-12-15 (b): today's 31 sections + 40 random records

Independent reviewer (claude-subagent, claude-opus-5-5); I did not collect this data. Flags in
[`20261215b_spotcheck_flags.json`](20261215b_spotcheck_flags.json), never edits. Seed **20261215** (`random.Random(seed).sample` over the
sorted ids of each drop's records without a section).

**Bottom line: 71 records checked, 48 match (in `checked`), 23 flagged: 11 wrong (`differs`), 1 `missed`, 11 `doubtful`.**
The geometry the collector built is exactly what it says it is (31/31 outlines reproduce my own build to 0.1 mm²). The errors sit in
*readings of drawings* (which letter is the width) and in *shape assumptions* that no published number pins down.

| drop | checked | match | differs | missed | doubtful | main finding |
|---|---|---|---|---|---|---|
| inometa | 22 (14 sections + 8) | 19 | 0 | 0 | 3 | ID57 d100 section fails kg/m (-3.3 %); compact 50/63 published D x H cannot be the envelope |
| wellste | 15 (7 + 8) | 9 | 1 | 1 | 4 | S003 d63-125 ear shape assumed; S016 d12/16 have 2 holes, not 4 |
| vendor-list | 8 | 4 | 0 | 0 | 4 | Yee Young printed wall > (OD-ID)/2; Honest Prosper d63 derived envelope 1.5 mm under INOMETA's |
| fill-images | 8 | 2 | 6 | 0 | 0 | images right; HTS E/S/T `outer_h` = E, should be S (value re-filed from an earlier drop) |
| fill-outer | 18 (10 + 8) | 14 | 4 | 0 | 0 | Fangyuan SAU "4-fold symmetric" is false: width is B, not A |
| **total** | **71** | **48** | **11** | **1** | **11** | |

Field error rates (non-matching / compared): outer_w 7/71 (4 wrong, 3 doubtful), outer_h 8/71 (6 wrong, 2 missed), bore 0/71,
hole 0/47, pitch 0/47, corner_holes 1/47, published kg/m copied 0/22, wall 3/22 doubtful, image-to-table mapping 0/8,
section outline vs stated construction 0/31, section vs published kg/m 1/14 outside 3 %, section shape assumption doubtful 5/31.

## How I checked

- **Sections:** typed the maker's numbers myself from the raw files (INOMETA `INOMETA-MM-Profile-DE.pdf` p.2, Wellste catalogue p.2,
  the ten Omar JPGs), then built each profile two ways: an analytic area (annulus + ear strips outside the barrel + caps - holes) and a
  0.02 mm raster (`check-tools/mm_check.py`), not `tools/mm_section.py`. I rasterised the filed outline with my own bulge decoder and took
  the XOR area (0.2-0.6 %, i.e. pixel-edge noise), checked extent, barrel arc radius, bore and hole circles, then kg/m at 2.69 g/cm³.
- **Shape hypotheses:** where A > B + C, I tried two ear models against kg/m: the collector's (cap pushed out along the diagonal)
  and a larger cap centred on the hole, R = (A - B)/2 (`check-tools/bulb.py`).
- **Omar envelope:** scale-free pixel measurement (envelope px / pitch px x B, corrected by the bore's stroke bias): +0.2 to +0.8 mm over
  B + C on all ten. That fits concentric caps within the accuracy of the drawing.
- **Samples:** values against the PDF pages and saved HTML (`vendor-files/`). Fangyuan's tables were not saved, so I fetched its 2
  product pages and the A13 drawing (3 requests, ≥1 s apart). Everything else came from local files.

### Sections (31, all re-derived)

| id | drop | env (pub/derived) | my area mm² = filed | pub kg/m | my kg/m (dev) | verdict | finding |
|---|---|---|---|---|---|---|---|
| inometa_mmselftap_32 | inometa | 42.9 | 509.7 = 509.7 | 1.38 | 1.371 (-0.7 %) | match |  |
| inometa_mmselftap_40 | inometa | 48.4 | 602.3 = 602.3 | 1.63 | 1.620 (-0.6 %) | match |  |
| inometa_mmselftap_50 | inometa | 60 | 832.2 = 832.2 | 2.25 | 2.239 (-0.5 %) | match |  |
| inometa_mmselftap_63 | inometa | 70 | 962.2 = 962.2 | 2.6 | 2.588 (-0.4 %) | match |  |
| inometa_mmselftap_80 | inometa | 87 | 1354.7 = 1354.7 | 3.66 | 3.644 (-0.4 %) | match |  |
| inometa_mmselftap_100 | inometa | 106.5 | 1768.0 = 1768.0 | 4.92 | 4.756 (-3.3 %) | doubtful | section (pushed-cap ear gives 4.756 kg/m, -3.3 % vs published 4.92; a cap of radius (A-B)/2 = 8.75 centred on the hole gives -0.5 %) |
| inometa_mmmetric_32 | inometa | 42.5 | 489.4 = 489.4 | 1.32 | 1.316 (-0.3 %) | match |  |
| inometa_mmmetric_40 | inometa | 48 | 583.2 = 583.2 | 1.58 | 1.569 (-0.7 %) | match |  |
| inometa_mmmetric_50 | inometa | 58.5 | 768.4 = 768.4 | 2.08 | 2.067 (-0.6 %) | match |  |
| inometa_mmmetric_63 | inometa | 70 | 946.8 = 946.8 | 2.56 | 2.547 (-0.5 %) | match |  |
| inometa_mmmetric_80 | inometa | 87 | 1342.9 = 1342.9 | 3.63 | 3.612 (-0.5 %) | match |  |
| inometa_mmmetric_100 | inometa | 107 | 1817.5 = 1817.5 | 4.91 | 4.889 (-0.4 %) | match |  |
| inometa_mmmetric_125 | inometa | 133 | 2622.6 = 2622.6 | 7.09 | 7.055 (-0.5 %) | match |  |
| inometa_mmmetric_160 | inometa | 172 | 4536.7 = 4536.7 | 12.26 | 12.204 (-0.5 %) | match |  |
| wellste_mickeyround_32 | wellste | 42.5 | 512.7 = 512.7 | - | - | match (R3 note) |  |
| wellste_mickeyround_40 | wellste | 48 | 563.1 = 563.1 | - | - | match (R3 note) |  |
| wellste_mickeyround_50 | wellste | 58.5 | 780.8 = 780.8 | - | - | match (R3 note) |  |
| wellste_mickeyround_63 | wellste | 70 | 940.5 = 940.5 | - | - | doubtful | section (S 70 > T+E 68.5: ear end not fixed by the table; drawing shows the end arc R concentric with the hole, the outline pushes it out; concentric R=(S-T)/2 gives +2.3 % area; no kg/m) |
| wellste_mickeyround_80 | wellste | 87.5 | 1344.1 = 1344.1 | - | - | doubtful | section (S 87.5 > T+E 86: ear end not fixed by the table; concentric R=(S-T)/2 gives +1.8 % area; no kg/m) |
| wellste_mickeyround_100 | wellste | 107 | 1820.3 = 1820.3 | - | - | doubtful | section (S 107 > T+E 104: ear end not fixed by the table; concentric R=(S-T)/2 gives +3.8 % area; no kg/m) |
| wellste_mickeyround_125 | wellste | 133 | 2812.8 = 2812.8 | - | - | doubtful | section (S 133 > T+E 128.5: ear end not fixed by the table; concentric R=(S-T)/2 gives +5.0 % area; no kg/m) |
| omar_tradtap_pnm8020 | fill-outer | 29.4 | 274.9 = 274.9 | - | - | match |  |
| omar_tradtap_pnm8025 | fill-outer | 32.5 | 271.5 = 271.5 | - | - | match |  |
| omar_tradtap_pnm8032 | fill-outer | 42.5 | 489.4 = 489.4 | - | - | match |  |
| omar_tradtap_pnm8040 | fill-outer | 48 | 583.2 = 583.2 | - | - | match |  |
| omar_tradtap_pnm8050 | fill-outer | 58.5 | 768.4 = 768.4 | - | - | match |  |
| omar_rolltap_pnm9032 | fill-outer | 42.9 | 509.7 = 509.7 | - | - | match |  |
| omar_rolltap_pnm9040 | fill-outer | 48.4 | 602.3 = 602.3 | - | - | match |  |
| omar_rolltap_pnm9050 | fill-outer | 60 | 832.2 = 832.2 | - | - | match |  |
| omar_rolltap_pnm9063 | fill-outer | 70 | 962.2 = 962.2 | - | - | match |  |
| omar_rolltap_pnm9080 | fill-outer | 87 | 1354.7 = 1354.7 | - | - | match |  |

### Random sample (seed 20261215, 8 per drop, records without a section)

| id | drop | filed outer w x h, bore, hole, pitch | verdict | finding |
|---|---|---|---|---|
| inometa_compact_80 | inometa | 94 x 89.2, 80, None, None | match |  |
| inometa_compact_32 | inometa | 45 x 45, 32, None, None | match |  |
| inometa_compact_50 | inometa | 55 x 59, 50, None, None | doubtful | outer_w_mm (published 3.82 kg/m = 1420 mm2 exceeds a solid 55 x 59 block minus the 50 bore, 1282 mm2: D x H cannot be the envelope as read) |
| inometa_compact_40 | inometa | 53 x 53, 40, None, None | match |  |
| inometa_compact_63 | inometa | 64 x 76.5, 63, None, None | doubtful | outer_w_mm (published 5.69 kg/m = 2115 mm2 exceeds a solid 64 x 76.5 block minus the 63 bore, 1779 mm2; D 64 would leave a 0.5 mm side wall) |
| inometa_shortstroke_63 | inometa | 79 x 85, 63, None, None | match |  |
| inometa_shortstroke_20 | inometa | 36 x 38, 20, None, None | match |  |
| inometa_compact_100 | inometa | 114 x 109.2, 100, None, None | match |  |
| wellste_compacttopblock_25 | wellste | 40 x 42, 25, 4.6, 28 | match |  |
| wellste_compactsensor_16 | wellste | 29 x None, 16, 4.2, None | differs | corner_holes (catalogue p.10 small-size sketch for d12/d16: 2-d1 on one diagonal, T 28 is the diagonal TO; record 4); outer_h_mm (E 29 x 29 dimensioned both ways, no lug) |
| wellste_mickeyslotted_50 | wellste | 58.5 x 58.5, 50, 6.8, 46.5 | match |  |
| wellste_compacttopblock_63 | wellste | 75 x 84.5, 63, 6.8, 60 | match |  |
| wellste_compactsensor_32 | wellste | 44 x 50, 32, 4.6, 34 | match |  |
| wellste_mickeyslotted_32 | wellste | 42.5 x 42.5, 32, 5.2, 32.5 | match |  |
| wellste_compacttoplug_12 | wellste | 25 x None, 12, 3.2, 15.5 | missed | outer_h_mm (catalogue p.6: E 25 x 25, no top lug at d12 per the small-size sketch) |
| wellste_compactflat_80 | wellste | 98 x 104.5, 80, 11, 77 | match |  |
| honestprosper_alp_200 | vendor-list | 212 x 212, 200, 17.5, 175 | match |  |
| yeeyoung_ytt6aprofile_40 | vendor-list | 64.84 x 64.84, 40, 5.4, 38 | doubtful | wall_mm (page prints 2.8, but (OD 45 - ID 40)/2 = 2.5) |
| honestprosper_alp_80 | vendor-list | 87 x 87, 80, 8.7, 72 | match |  |
| honestprosper_alp_125 | vendor-list | 132.5 x 132.5, 125, 13.5, 110 | match |  |
| yeeyoung_ytt6aprofile_32 | vendor-list | 57.06 x 57.06, 32, 5.4, 32.5 | doubtful | wall_mm (page prints 2.8, but (OD 36 - ID 32)/2 = 2.0) |
| yeeyoung_ytt6aprofile_50 | vendor-list | 78.76 x 78.76, 50, 7.3, 46.5 | doubtful | wall_mm (page prints 3, but (OD 55 - ID 50)/2 = 2.5) |
| honestprosper_alp_50 | vendor-list | 58.5 x 58.5, 50, 6.8, 46.5 | match |  |
| honestprosper_alp_63 | vendor-list | 68.5 x 68.5, 63, 6.8, 56.5 | doubtful | outer_w_mm (derived T+E 68.5; INOMETA ID58 d63 with the same T 56.5, E 12, OD 68 publishes A 70) |
| hts_t2_32 | fill-images | 55.3 x 55.3, 32.0, None, None | match |  |
| hts_e_s_t_25 | fill-images | 40.0 x 40.0, 25.0, None, None | differs | outer_h_mm (drawing cylinder-extrusion-4: E is the body width, S 42 is the height over the top slot lugs; record files E) |
| hts_e_s_t_80 | fill-images | 94.0 x 94.0, 80.0, None, None | differs | outer_h_mm (drawing cylinder-extrusion-4: E is the body width, S 104 is the height over the top slot lugs; record files E) |
| hts_e_s_t_50 | fill-images | 62.0 x 62.0, 50.0, None, None | differs | outer_h_mm (drawing cylinder-extrusion-4: E is the body width, S 71.5 is the height over the top slot lugs; record files E) |
| hts_e_s_t_40 | fill-images | 52.0 x 52.0, 40.0, None, None | differs | outer_h_mm (drawing cylinder-extrusion-4: E is the body width, S 58.5 is the height over the top slot lugs; record files E) |
| hts_e_s_t_20 | fill-images | 34.0 x 34.0, 20.0, None, None | differs | outer_h_mm (drawing cylinder-extrusion-4: E is the body width, S 36 is the height over the top slot lugs; record files E) |
| hts_e_s_t_100 | fill-images | 114.0 x 114.0, 100.0, None, None | differs | outer_h_mm (drawing cylinder-extrusion-4: E is the body width, S 124 is the height over the top slot lugs; record files E) |
| hts_t2_40 | fill-images | 65.0 x 65.0, 40.0, None, None | match |  |
| fangyuan_su6430_50 | fill-outer | 78.5 x 78.5, 50.0, None, None | match |  |
| fangyuan_sau_50 | fill-outer | 61 x 61, 50.0, None, None | differs | outer_w_mm (drawing A25 is not 4-fold: slotted flats top and bottom only; A 61 is the height over the flats, the width over the ears is B 57) |
| fangyuan_sau_80 | fill-outer | 88 x 88, 80.0, None, None | differs | outer_w_mm (drawing A25 is not 4-fold: slotted flats top and bottom only; A 88 is the height over the flats, the width over the ears is B 85.5) |
| fangyuan_si6431_80 | fill-outer | 118.0 x 118.0, 80.0, None, None | match |  |
| fangyuan_si6431_50 | fill-outer | 78.5 x 78.5, 50.0, None, None | match |  |
| fangyuan_sau_32 | fill-outer | 46.5 x 46.5, 32.0, None, None | differs | outer_w_mm (drawing A25 is not 4-fold: slotted flats top and bottom only; A 46.5 is the height over the flats, the width over the ears is B 43) |
| fangyuan_si6431_100 | fill-outer | 145.0 x 145.0, 100.0, None, None | match |  |
| fangyuan_sau_63 | fill-outer | 72.5 x 72.5, 63.0, None, None | differs | outer_w_mm (drawing A25 is not 4-fold: slotted flats top and bottom only; A 72.5 is the height over the flats, the width over the ears is B 68) |

## What the section check found

1. **All 31 outlines are exact to their stated construction** (area to 0.1 mm², extent, bore, holes, OD arc). 13 of 14 INOMETA
   sections are within 0.3-0.7 % *under* the published kg/m, consistent with undimensioned root fillets. I confirm the collector's numbers.
2. **inometa_mmselftap_100 has the wrong ear model.** The pushed-cap ear gives -3.3 %. A cap of R = (A - B)/2 = 8.75 centred on the
   hole gives **-0.5 %**. That model fails on ID58 d100/125/160 (+3.3 to +7.7 %), where the pushed cap passes. So the ear shape changes
   between dies, and kg/m is the only thing that tells which shape a size has. For ID58 d63/d80 both models fit within 3 %, so for those
   sizes "checked" confirms the mass, not the shape.
3. **Wellste S003 d63-125 copy INOMETA's shape without INOMETA's evidence.** S > T + E there. The Wellste drawing shows the ear end
   as an arc "R" centred on the hole. The two models differ by 1.8-5.0 % in area, and Wellste prints no kg/m. d63/d100 have the same
   S/T/E/OD as INOMETA ID58 d63/d100, which points to the pushed cap; d80 and d125 have no match. Flagged doubtful.
4. **Wellste drawing dimensions 8-R3 root fillets**, but the outlines leave them sharp: area 0.4-1.3 % low. This is small, but the basis
   is "maker_dimensioned_drawing", so the outline should carry every dimensioned feature.
5. Omar: the 8 sizes that share dimensions with INOMETA (8032-8050 = ID58, 9032-9080 = ID57) inherit a kg/m pass by reference. 8020 and
   8025 rest only on the drawing.

## Envelope convention: `outer_w_mm` should be A (ears on the diagonals)

Makers draw the same mickey-mouse barrel in two orientations. A is the envelope with the corner-hole square parallel to the axes, so the
ears sit on the diagonals (INOMETA A, Wellste S, Omar B + C). S is the envelope with the ears on the axes (HTS t2 S, Fangyuan SI/SU S,
Yee Young A). For d32 that is 42.5 versus 55-57 mm.

**Recommendation: `outer_w_mm` = A, the width measured parallel to a side of the corner-hole square, the same rule as for every square
and compact profile in the library.** The evidence:

- **It is the packaging number.** The barrel's holes line up with the corner holes of the square ISO 15552 head, so the barrel is fitted
  with the ears on the diagonals. A says whether the barrel fits inside the head (d32: 42.5 < 45 mm); S says it does not.
- **It plots like with like.** At the same 32.5 pitch, Wellste S002 (square) is 44 wide and S003 (mickey) is 42.5. Under S the lighter
  mickey profile would plot as 56.5, above the square one.
- **One maker publishes both.** Fangyuan's A13 table gives A2 = 42.5 for d32 with the hole square axis-aligned, equal to INOMETA's A.
  Its A10 (ears on the axes) gives S 56.5 for the same family. HTS's t2 drawing is Wellste's S003 drawing turned 45° (same R, 8-R3, E,
  T, D letters). S versus A is how the drawing is turned, not a different product.
- **S converts.** For a cap centred on the hole, A = S - T(√2 - 1). Fangyuan SI6431 d32/50/80/100 gives 43.0/59.2/88.2/108.1, against
  INOMETA's 42.5-42.9/58.5/87/107, all within 1.2 mm. Yee Young d32 gives 43.6. HTS t2 is not consistent with itself: its T column
  equals Wellste S010's A column, and its d50 hole is 5.2. Do not convert HTS without a flag.
- Keep the other number: store the published S as `envelope_axes_mm`. The builder derives `outer_w_mm` from it only when T is
  published, flagged `derived:outer_w_from_S`. Also compute the circumscribed diameter (= S) from the section, for rotating clearance.

Until the owner decides, the S-convention records I checked (Fangyuan SI/SU, HTS t2) are in `checked` because they match their pages.
Under rule A they would need conversion, not correction.

## Proposals: how checking should work

1. **Physical-consistency gates in the builder, before any human check.** Each is one line of code and catches what faithful copying
   cannot: published kg/m ≤ (W x H - bore area) x ρ (caught INOMETA compact 50/63); wall ≈ (OD - ID)/2 (Yee Young); for mickey
   profiles A ≥ B + C and envelope ≥ OD; pitch + hole < envelope; W/H ratio against the drawing's bounding box when a drawing is on file.
2. **Weight the sample by risk, not uniformly.** Check every field the collector *derived*, *inferred* or justified by symmetry
   (`derived:`, `letters_inferred:`, `from_drawing:`, any "symmetric so W = H") on the drawing. Draw 8 at random only from plainly
   copied values. Today all 11 wrong records were derived or re-read readings, and 0 of about 300 plainly copied numbers were wrong.
3. **A fill drop files only the field it fills.** The HTS image fill re-filed `outer_h` = E with a fresh access date, while its own
   note said it was probably S. A collector's doubt should become an open flag (`spotcheck:doubtful` from the collector, or a new
   `self:doubtful`), not a `spotcheck_note` that does not block "checked".
4. **Make "checked" say what was confirmed.** Split it into `checked` (values match the source, second reader) and `confirmed` (an
   independent physical number agrees: kg/m, a second maker, or CAD). Today one bit covers "copied right" and "physically right", and
   a section that passes kg/m under two different ear shapes counts as checked.
5. **Test shape assumptions as alternatives.** Whenever a table leaves the shape open (A > B + C, undimensioned R), the builder or
   checker runs at least two shape models against kg/m and records which passed. When no kg/m exists, the section stays unchecked
   ("shape assumed") even if a second agent rebuilds it. A rebuild by the same recipe repeats the same assumption.
6. **Dimensioned features belong in the outline.** Support `fillets: [{"r": 3, "at": "ear_root"}]` in `section`, or require a flag
   `section_omits:R3` with the area effect.
7. **Formalise the cross-maker reference** (collector's proposal 7). Omar 8032-9080 = INOMETA ID57/58 and Wellste S003 d63/100 =
   ID58. Record `checked_by_reference: <id>` and draw it in its own colour.
8. **Save every cited page, not just the images.** This review fetched nothing but Fangyuan's two tables and one drawing, because the
   PDFs, HTML and SHA-256 were in `vendor-files/`. That made the check cheap and repeatable. Make `SOURCES.json` coverage of every
   cited URL a builder warning.
9. **Checkers write their own builder.** Rebuilding the outline from the table took minutes and gives a hard number (area to
   0.1 mm², XOR) instead of eyeballing an SVG. Keep the checker's code out of `tools/` so the two do not converge.
10. **Report the seed and stratify by drop**, as here. Increase to 100 % for any drop whose first 8 show more than 1 differs
    (fill-images 6/8 and fill-outer SAU 4/4 would have triggered it). The `patterns` in the flags file already extend the systematic
    findings to the unsampled rows of the same table.

## Commands run

`python3 libraries/extrusions/build_extrusions.py --check` → 413 profiles, 31 sections drawn, no unknown spot-check ids. Note that
`--check` also rewrites `data/`, `explorer/`, `svg/` and `COVERAGE.md`. After it: 48 records checked, 26 of them L2.
`python3 libraries/extrusions/test_section.py` → section tests pass. Reviewer scripts are in the session scratchpad `check-tools/`
(`mm_check.py`, `bulb.py`, `omar_px.py`, `sheet2.py`).
