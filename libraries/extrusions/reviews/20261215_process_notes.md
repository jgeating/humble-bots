# Extrusions collector: process notes, 2026-12-15

Claude (extrusions collector subagent), one long session. Written as I go: what worked, what was slow, blockers, tools, proposals.

## Start state (data/extrusions.json meta.levels before any drop of mine)

288 records: L0 83, L1 205, L2 0.

## Log

- Read AGENT.md, levels.py, SCHEMA_COMMON.md, sweep_rules.md, SCHEMA.md, COVERAGE.md, SEARCHED.md, the Chalco trace check, section.py, the builder.
- **Builder finding (blocks the fill plan as briefed):** `dup_key` = supplier + series letters + `outer_w_mm` x `bore_mm`. A fill drop that *adds* `outer_w_mm` to a record that lacked it changes the key, so it does not merge: it makes a second record and leaves the L0 original in place. "Same vendor + name/part number so the builder merges" is not true for the one field the fill is for. See proposal 1.
- Verified the dup-key finding in a scratch copy of `libraries/`: a fill of `outer_w_mm` on `omar_tradtap_pnm8040` built a second record `omar_tradtap_pnm8040_b` (n 288 -> 289, L0 unchanged). A 6-line change to `common/pipeline.ingest` (also fold a record into an earlier one with the same `id`) merges it (n stays 288, L0 -1). Diff kept at `scratchpad/extrusions-tools/proposal_ingest_by_id.diff`. **Every outer-size fill is therefore staged outside `drops/` until that lands** (see "Staged" below).
- **INOMETA (Herford, DE; tier B, 0 records before)** is the find of the day: its two public datasheets print kg/m for every stocked pneumatic profile (14 mickey-mouse sizes in two hole variants, 6 compact, 3 short-stroke), plus the MM ear dimensions (D x s, A envelope, B pitch, C ear width, hole). Found by one web search for "cylinder tube kg/m", then the PDFs linked from the product page. 23 records, curl, no login.
- **Pipeline proven on INOMETA MM.** The table fixes the ear shape where A = B + C (semicircular ear end centred on the hole). Built the outline exactly from the numbers (lines + DXF bulges, `extrusions-tools/mm_section.py`) rather than tracing the schematic. All 8 sizes where A = B + C pass the 3 % kg/m check (computed 0.3-0.7 % *under*, consistent with the undimensioned root fillets). The 6 sizes where A != B + C miss by 3-11 %: the ear is a different shape there, so no section filed. Lesson: **a dimension table + published kg/m beats any drawing trace**; the consistency check A = B + C tells you when the shape model holds.
- Basis used: `maker_dimensioned_drawing`, with a flag naming the one shape assumption. Strictly it is "built from the maker's dimensions on a schematic", not "every coordinate read off". See proposal 3.
- HTS page (blocked 2026-12-14 as HTTP 520) loaded fine today: a 520 is a transient origin error, not a refusal. Section images for 14 HTS records matched to their tables by position on the page: fill drop `claude_n_fill-images_20261215`, merges cleanly (key unchanged). L0 83 -> 69.
- Spot-check notes while there (flagged on the fill records, values untouched): HTS "E/S/T" compact drawing shows E = body width and S = height over the top slot lugs, so `outer_h_mm` should probably be S (36 for d20), not E. HTS "t2" and Autoair SI/SU mickey-mouse tables give S = envelope with the ears on the axes (drawing rotated 45 deg), while INOMETA/Omar give A with the ears on the diagonals. Same profile, two envelope conventions. See proposal 4.
- Omar serie 80/90 drawings dimension barrel OD, pitch B, ear width C and hole, and draw the ear end concentric with the hole, so the envelope is B + C. Identical B, C, hole and OD to INOMETA's MM tables (ID58 = Omar 80, ID57 = Omar 90 for d32-80): very likely one die family. 10 of 15 Omar MM sizes get envelope + section (unchecked: Omar prints no kg/m); 5 left null where B + C <= OD or INOMETA's A shows a different ear.
- Coordinator update mid-run (vendor-master session): T-slot out; tier A then tier B zero-record vendors first; vendor_id on every record and makers entry; tier D goes in `makers` only.
- **INOMETA sizes where A != B + C:** pushing the ear-cap centre out along the diagonal by the one offset e that makes the envelope equal A (e = (A - B - C)/sqrt2, 0.7-5 mm) makes 5 of the 6 remaining sizes pass too, all at -0.4 to -0.5 %, the same bias as the others. Only ID57 d100 misses (-3.3 %, filed, unchecked). So **14 INOMETA sections, 13 checked**. The kg/m check is independent of A, so fitting e to A and then passing kg/m is a real test, not a fit.
- **Raster tracing measured, not assumed.** Built `extrusions-tools/trace.py` (threshold, close 3 px to heal the *white* dimension lines Omar draws across the black profile, open 5 px to drop thin lines, largest component, contours with holes, scale bbox to the published envelope). Tested on 8 Omar MM drawings against the exact dimension-built outline: raw trace area is **+12 to +14 % high** on every size (black outline stroke ~1 px each side on a 2.5 mm wall at 6 px/mm). A 1 px inward offset brings 7 of 8 within +-2.5 %, the smallest (d25) goes to -8 %. Verdict: raster tracing of thin-walled barrels cannot meet a 3 % check without per-drawing line-weight calibration; it is only worth doing where a published kg/m exists to catch the bias. Kept to the brief: **no Omar traces filed** (Omar prints no kg/m).
- Omar JPGs say 300 dpi and the PDF says "drawings at 1:2", but the pixel scale is not constant: bbox x 0.1693 mm/px misses known envelopes by +0.4 to +2.4 mm. Do not read sizes off the pixel scale.
- Tier B zero-record sweep (coordinator's order): INOMETA (23 records), Yee Young TW (6, envelope A published, photo only), Honest Prosper/Hinsheng TW (9, pitch + ear width, envelope derived = max(OD, T+E), flagged). Schierle's "Aluminium-Pneumatikrohre" are round only (out). Alusic, MiniTec, igus: T-slot or open rails (out); MiniTec publishes a vector cross-section PDF (`MiniTec_Profilquerschnitte.pdf`), worth remembering if T-slot comes back. Zhongchang: architectural/custom (tier D/T). Golden Asia: HTTP 406 (bot filter: workstation browser). GYLC szgylc.com: no connection from the cloud (workstation browser). Siddhi (IndiaMART only) and Weiyingjia (Alibaba only): marketplace-only, not opened.
- Sinogar's 7 and XCPC's 3 L0 records are **series-level** rows (e.g. "DNC", no bore): the pages give no per-size table, so no outer size can ever be filed. Technomatic (7): a distributor table with kg/m but no envelope and no drawing; its kg/m does not match INOMETA's or Omar's dims, so it is not traceable to a maker. These 17 plus the 6 custom-extruder "terms" rows are structurally L0. See proposal 5.
- **Wellste (existing maker, stage 3):** the public catalogue PDF the earlier drop cited for 9 S008 rows holds 12 in-scope series. Read end to end: 87 new records (11 series), all with outer size and the catalogue as drawing. Wellste's S003 mickey-mouse table has the same T, E, hole and envelope as INOMETA's ID58, so 7 S003 sections were built with the INOMETA-validated construction (unchecked: Wellste prints no kg/m). Lesson: **re-open every catalogue a past drop cited and read it to the last page**; the first pass took one table.
- Ids: `dup_key` takes the series from the *letters* of the id, so `wellste_s002_32` and `wellste_s003_32` would both be series "s" and S003/S004 (same table) would merge. Had to spell series as words (`wellste_mickeyround_32`). Same trap for INOMETA ID57/ID58 at d63 (same A and bore). See proposal 2.
- Searches for more kg/m publishers (EN, DE, IT, ZH; 12 queries) found only INOMETA, Schierle (round) and Technomatic. kg/m for barrel profiles is rare; stockholders (INOMETA, Schierle) publish it, extruders and Chinese makers do not.
- Dead ends this run: Hydro Sweden "available dies" and Hulamin standard catalogue (vector PDFs with kg/m, but standard shapes only, no cylinder or corner-bore sections); the Australian ADC die catalogue PDF (industry.gov.au) failed twice mid-transfer (HTTP/2 stream error, then timeout on HTTP/1.1): try from the workstation.

## End state

| | before | after (as built now) | after proposal 1 + staged fill drop |
|---|---|---|---|
| records | 288 | 413 | 413 |
| L0 | 83 | 69 | 38 |
| L1 | 205 | 323 | 344 |
| L2 | 0 | 21 | 31 |
| checked | 0 | 13 | 13 |

Drops written (all pass `--check` and `test_section.py`): `claude_n_inometa_20261215` (23 records, 14 sections, 13 pass the 3 % kg/m check), `claude_n_fill-images_20261215` (14 HTS image fills), `claude_n_vendor-list_20261215` (15 records + 12 `makers` rows for tier B), `claude_n_wellste_20261215` (87 records, 7 sections).

**Staged, not in `drops/`** (would duplicate records until proposal 1 lands): a staged drop in the collector's scratch folder (`claude_n_fill-outer_20261215.json`), 31 fills (10 Omar MM envelopes + sections, 21 Autoair envelopes). Tested in a scratch copy with the patch: merges cleanly, no `_b` ids, no conflicts.

Raw files: `geats/vendor-files/{inometa-gmbh, omar-srl, technomatic-group, hts-alu, hoberg-driesch-schierle-gmbh, wellste, yee-young-industrial-co-ltd, hinsheng-industrial-co-ltd, yueqing-fangyuan-pneumatic-component-co-ltd}/` with SOURCES.json (URL, date, SHA-256). Not committed.

## Blockers and what would unblock them

| site | what | why blocked | unblock |
|---|---|---|---|
| 1688.com storefronts | ~40 Chinese barrel and module-profile makers in tier C (Foshan Weiyingsi, Wuxi Yagela, Jiangyin Dongze, Yueqing Yuanshun ...) have no own site | login wall | owner account on 1688 (LOGIN_QUEUE); then a workstation-browser session to read listings. This is the largest untouched pool of makers |
| shop.inometa.de | INOMETA prices per metre | configure + login | LOGIN_QUEUE (owner account); INOMETA is the best-documented barrel maker found |
| airhydraulic.com (Golden Asia) | maker site | HTTP 406 bot filter | workstation browser (low value: round tube only per vendor master) |
| szgylc.com (GYLC) | module profiles, 3D download section | no connection from the cloud | workstation browser |
| industry.gov.au ADC die catalogue | Australian die library PDF | transfer fails (stream error / timeout) | workstation download |
| Made-in-China, Alibaba, Global Sources | storefront tables | 403 / 410 / 429 (earlier drops) | workstation browser |
| every Chinese maker | kg/m and CAD | not published | RFQ by the owner (drawings "on request"); ask for DXF + kg/m in the same mail |

## Tools built (moved into `extrusions/tools/`)

- `mm_section.py`: exact mickey-mouse outline (lines + DXF bulges) from bore, OD, pitch, ear width, hole and envelope. The one useful geometry module of the day; generalises to any "round barrel + 4 lugs" maker.
- `trace.py`: raster tracer (close-then-open morphology, contours with holes, bbox snapped to the published envelope). Measured bias on solid-black drawings: +12-14 % area; do not use without a kg/m check.
- `fetch.sh`: curl into `vendor-files/<vendor_id>/` and upsert SOURCES.json with SHA-256. Should become `common/fetch.py`.
- `fill.py`: builds a fill record that keeps the existing id/supplier/name/outer/bore so the key matches.
- `sheet.py`: contact sheet of drawings with filenames, so one image read covers 4 drawings (cut the drawing-reading cost by 4x).
- `proposal_ingest_by_id.diff`: the 6-line `pipeline.ingest` change.

## Proposals

1. **Merge fills by id (blocking).** `pipeline.ingest` should fold a record into an earlier one with the same `id` even when its `dup_key` differs (diff above, 6 lines; tested: 31 fills merge, zero duplicates, all libraries unaffected unless ids repeat). Without it no fill brief for the key fields (`outer_w_mm`, `bore_mm`) can ever work, and the brief's "same vendor + name so it merges" is false.
2. **Key on an explicit series, not id letters.** Add a `series` field (e.g. "S003", "ID58") to SCHEMA and use it in `dup_key`; today digits are stripped from the id, so series codes like S002/S003 or ID57/ID58 collapse and merge wrongly unless the agent invents letter-only ids.
3. **Name the basis honestly.** Add `basis: "maker_dimensions"` (outline built from the maker's dimension table on a lettered schematic, with the shape assumption stated in `section.notes` and a flag). It is neither "every coordinate read off" nor "traced". Keep it checkable by kg/m like the others.
4. **One envelope convention for mickey-mouse barrels.** Makers publish two: ears on the diagonals (INOMETA A, Wellste S, Omar B+C: 42.5 for d32) and ears on the axes (Autoair S, HTS S, Yee Young A: 56.5-57 for the same d32). Same profile, 14 mm apart on the plot. Proposal: `outer_w_mm` = envelope with the corner holes on the ISO square pattern (ears on the diagonals); the axis value goes in a new `envelope_axes_mm`; the builder converts when the pitch and ear width are known. Until decided, every record carries an `outer_is_ear_envelope_*` flag so the library agent can sort them.
5. **Records that can never reach L1 should not count as L0.** 6 custom-extruder "terms" rows and 10 series-level rows (Sinogar, XCPC: no size) sit in L0 for good. Give them `kind: "terms"` / `level: null`, or move terms to the vendor master, so the L0 count measures fillable gaps.
6. **Make kg/m a first-class search target.** The only checked L2 sections came from a stockholder that prints kg/m. Briefs should ask "does this maker publish kg/m?" per vendor and the vendor master should get an `extrusion.mass_published` column; tier A should mean "kg/m + dimensioned drawing", not just "drawings public".
7. **Cross-maker check as a second, weaker tick.** Omar 80/90, Wellste S003/S004, Honest Prosper and INOMETA print identical pitch/ear/hole/OD for d32-80. Allow `section.checked_by_reference: "<record id>"` when another maker's checked section of identical published dimensions exists, shown as a different colour from red and green.
8. **`section.svg` labels.** It prints "exact, maker dimensioned drawing" for any non-CAD basis (also traced), "checked by None" when unchecked, and the width as 42.8998: say the real basis, "unchecked", and round to 0.1 mm.
9. **Raster tracing only with a published kg/m, and with calibration.** Measured +12-14 % area bias on solid-black drawings; if traces are ever filed, the tracer must offset by the measured line weight and the record must carry the calibration residual.
10. **Retry policy for 5xx.** The HTS 520 recorded as "blocked" yesterday loaded today. SEARCHED.md should split refusals (403/406/429/login) from transient errors (5xx, timeouts), and the next sweep should retry the transient ones once.
11. **Brief: re-read cited catalogues to the end.** A fill pass over "sources already cited" (Wellste: 9 -> 96 records from one PDF) is cheaper than any new search. Add a `catalogue-reread` space to COVERAGE.md.

## Round 2

Claude (extrusions collector, second session the same day). Start: 413 records, L0 38, L1 344, L2 31, checked 48.
End (as built with my three new drops): 413 records, **L0 28, L1 350, L2 35, checked 43**. Checked fell by 5 on purpose:
corrections of existing values raise `conflict:` flags (see blocker 1), and conflicts block "checked" until the library agent settles them.

Drops: `claude_n_fixes_20261215b` (70 fix/fill records), `claude_n_vendor-list_20261215b` (237 makers verdicts, 0 records),
`claude_n_fill-envelope_20261215b` (10 fills, 4 sections). All pass `--check` and `test_section.py`.

### What worked

- **Checker findings fixed as fill drops naming each id** (all from `reviews/20261215b_spotcheck.md`):
  HTS E/S/T outer_h = S (8); Fangyuan SAU outer_w = B, outer_h = A (6); Wellste S016 d12/d16 corner_holes = 2 and every
  small Wellste size with E printed "25 x 25" gets outer_h (9); INOMETA ID57 d100 rebuilt with an end circle of radius
  (A - B)/2 centred on the hole: **-0.5 % vs the published 4.92 kg/m, now checked** (was -3.3 %); Wellste S003 d32-125
  rebuilt with the drawing's 8-R3 root fillets as true arcs (+0.4 to +1.3 % area, reproduces the checker's numbers exactly).
- **S -> A envelope conversion** (SCHEMA 2026-12-15) for 39 records: Fangyuan SI/SU/MMB, Chalco SI/SU, HTS t2, Yee Young.
  A self-consistency test came for free: the implied end radius (S - sqrt2 T)/2 must be at least E/2. It fails for
  Chalco/HTS d32 and d50 and Fangyuan SU d32/63/100, which now carry a `doubt:outer_w_mm` flag with the size of the doubt.
  Yee Young's B column (= C sqrt2) makes its conversion exact.
- **A scale-free drawing read, calibrated on knowns.** mm/px from the dimensioned hole pitch, envelope from the opened
  body, hole-stroke bias measured on the dimensioned hole and removed. It reads Omar 8032/8040/8050 within 0.1 mm of B + C,
  and Omar 8063/8080/80100/80125 at 70.0-70.2 / 87.0 / 106.9-107.0 / 132.9-133.4 against INOMETA ID58's printed A of
  70 / 87 / 107 / 133 (identical OD, pitch, ear and hole). So those four Omar sizes left L0 with the INOMETA A and a section;
  the Omar d63 section computes 2.556 kg/m against INOMETA's published 2.56 for the same profile (not counted as checked).
- **Helpers for breadth.** Tier C (101 rows with no evidence yet) and tier D (42) went to three helper contexts with one
  written brief (`scratchpad/r2/slices/BRIEF.md`) and a JSON result format; I judged the T-slot, marketplace and 1688-only
  rows (94) on the vendor master's own stage-2 evidence and merged everything into one drop. About 13 minutes wall time
  for 143 looks.
- Tier C verdicts (195): **T 83, X 39, B 37, D 36, A 0**. Tier D (42): D 41, Wellste re-tiered A. The only in-scope
  tier C makers are 34 1688 storefronts, Beiduolu, Fangyuang, Wuxi Yatai (directory only) and **Daeyeong Metal (KR)**,
  a pneumatic barrel extruder claiming >95 % of the Korean market (moved D -> B by me). No tier C maker publishes a table.
- Tier D die terms found for 10 of 42 (die cost published by 5: Aircraft Extrusion USD 350-750, Alexandria USD 1,000-4,500,
  HLH a few hundred to about GBP 1,000, Get It Made GBP 500-5,000, Gabrian USD 800-1,600; MOQ/lead time for Alumil,
  Bhoruka, Taber, Sign Trade, Profall, Star Rapid, Guang Ya). In `makers[].stage2.got` and a `die` block.

### What did not work

- **No new kg/m publisher.** Five searches (DE, EN, IT, ZH) gave only OEM whole-cylinder catalogues (Festo, Aventics,
  Camozzi) with mass at zero stroke plus mass per 10 mm stroke, never the bare profile's kg/m. INOMETA's other PDFs are
  round tube (out) and compact D x H only. Omar's 2023 catalogue PDF holds the profiles as raster images, not vectors.
- Most tier C/D verdicts rest on search snippets, not the vendor's own page (the helpers say "low confidence" where so).

### Blockers and what would unblock each

| # | blocker | effect | unblock |
|---|---|---|---|
| 1 | **No way to correct a value.** `records.merge` keeps the first drop's value and flags `conflict:`; which value shows depends on drop file names sorting (`claude_n_fixes` sorts before `inometa`/`wellste`/`vendor-list`, after `fill-*`/`drawings`). Text fields (`section`) are silently dropped when the base already has one: the INOMETA d100 and Wellste R3 sections only won because of the sort order | 52 records now carry `conflict:`; checked fell 48 -> 43 | proposal 1 |
| 2 | Old flags survive a fix (e.g. `section_assumption:..._no_root_fillets` on the rebuilt Wellste sections) | misleading flag text | proposal 1 (supersede clears the flags it names) |
| 3 | 1688 login | 34 in-scope tier C makers (largest pool) unreadable | owner account (LOGIN_QUEUE), then workstation browser |
| 4 | al-trion.com / dymetal.com (Daeyeong Metal): self-signed TLS; komachine pages render empty | best new in-scope lead unread | workstation browser |
| 5 | kg/m not published by makers | new sections stay unchecked | RFQ for DXF + kg/m (owner), or proposal 3 |

### Proposals

1. **`supersedes` in a fill record** (blocking for every correction): `"supersedes": {"outer_h_mm": "<reason>", "section": "<reason>"}`
   replaces the base value instead of flagging, records the old value in `history`, and drops base flags listed in
   `"clears_flags": [prefix, ...]`. Honour it only when the base record carries a `spotcheck:` flag on that field or the
   reason cites a review file, so a collector cannot silently overwrite. Until then fixes depend on file-name order.
2. **`envelope_axes_mm` field** for the printed S, and let the builder do S -> A when T is known (and test (S - sqrt2 T)/2 >= E/2).
   Collectors then file only what is printed; the conversion and its doubt become code, not 39 hand-made fills.
3. **kg/m from OEM cylinder catalogues as a second check.** Profile cylinders publish "mass per 10 mm stroke"; minus the
   piston rod (steel, known diameter) that is the barrel's kg/m. Worth a test on Festo DSBC / Aventics PRA against the
   Chinese DSBC/PRA-clone barrels in the library (same die family claims), as a weaker `checked_by_reference`.
4. **Scale-free drawing reads as a sanctioned basis** for envelopes only, with the calibration on the same drawing's
   dimensioned features (pitch, hole) and a residual in the flag. It is not a pixel-scale read and measured to 0.1-0.4 mm here.
5. **Vendor master: take the tier C verdicts** from `claude_n_vendor-list_20261215b` makers[].stage2.tier, and add the
   corrections there (Guang Ya site guangyaaluminium.com; Sinogar = Qingyuan Sinogar Metal; Nantong Chang Hai T;
   Alumag probably KR; Daeyeong Metal B; Xometry X; Wellste A; Gabrian/HLH/Get It Made records lack vendor_id).
6. **Retire 1688-only rows from tier C into a "login" tier** so "scope unknown" stops counting rows nobody can open.
7. Helper briefs work: keep one brief file plus a strict JSON result per slice; the collector merges, so helpers never write drops.

## Evening run, E1 (library agent brief)

Claude (extrusions collector, brief E1, space `fill-l0`). Drop `claude_n_fill-l0_20261215` (36 records: 13 fills, 23 new
per-size records). Passes `--check` and `test_section.py`; no `_b` ids, no conflicts. Library L0 28 -> 22, L1 347 -> 376.
Worklist (21): 6 moved L0 -> L1, 15 stay L0.

### What I filled
- **Sinogar (4 of 7).** The per-size tables were there all along, as pictures in each product page's description
  (bsg-i.nbxc.com), which the 2026-12-14 sweep never opened (it read the attribute table only). Tables: SDNC 6431 square
  d32-125, 6430 square d32-100, "Type B Airtac compact" d20-100 (on the page whose model field says 6431), 6431 mickey
  SMC d32-100 (S printed -> A = S - T(sqrt2 - 1), envelope_from_S; doubt on d32 (end radius < E/2), d50 and d100 (end
  radius > E/2 + 1 mm)). Each series row is filled as its table's smallest size (flag `series_row_filled_as:`) and the
  other sizes are new records with explicit ids. Every value flagged `read_from_image:`.
- **Omar PNM90100**: 106 x 106. By the printed sizes the ear tip (44.5 + 8) sits inside the barrel radius 53, so the
  envelope is the printed OD. Calibrated read (pitch as scale, stroke bias 0.47 mm from bore and hole): barrel 105.9-106.1,
  ears 106.3-106.9. INOMETA ID57 prints 106.5 for the same pitch/hole/OD -> `doubt:outer_w_mm`.
- **Fangyuan ADVU d40**: page still prints A "6o"; filed 60 with `doubt:outer_w_mm` (B + 18 margin as d32/d50).
- **Technomatic (7)**: section outline picture 1223.jpg added (series-level). The table's "phi32X36" is bore x round
  OD, not the envelope; still L0.

### Not fillable (and why)
- Sinogar DNC, CQ2B, SI: no table on their pages (the CQ2B page shows the 6430/6431 tables, not a CQ2B one).
- XCPC x3: own site found, **https://www.xcpc.com/** (vendor master has website null). Its tube page and catalogue
  PDF (pp. 109-110) give bore lists and photos only. Not published.
- TradeKey (CNC Electric): LOGIN: dimension table masked for non-members.
- East Ai: no geometry on any reachable page; its DirectIndustry catalogue returned 403 (stopped there).

### Blockers
| site | why | unblock |
|---|---|---|
| tradekey.com listing 2054412 | LOGIN: geometry table for members only | owner account (LOGIN_QUEUE) |
| pdf.directindustry.com (East Ai catalogue) | HTTP 403 | workstation browser |
| made-in-china.com (XCPC, East Ai) | refuses us | workstation browser; XCPC now reachable on its own site anyway |
| XCPC, Technomatic | profile sizes not published | RFQ by the owner |

### What was slow
- Nothing on the network. The Python here has no PIL/cv2/scipy; a scratch `uv venv` with opencv + pymupdf took a minute.
- Running the builder with `--check` still writes `data/`, `explorer/` and `SEARCHED.md`. A brief that says "edit only your
  drop" and "run `--check`" contradicts itself.

### Proposals
1. **Open the description pictures on every Chinese storefront-style site** (nbxc/"bsg" sites, Made-in-China clones):
   the size tables are pictures there. Add it to `sweep_rules.md` next to "re-read every catalogue to the last page".
2. **Series rows**: a `series_row_filled_as:` flag now marks 4 rows whose name still says "size not stated". Let a fill
   change `name` when that flag is present (or move `name` to most-recent-wins for fills that name an id), or retire series rows
   once per-size records exist.
3. `--check` should be a dry run (no writes), or briefs should say the build output is expected and left for the library agent.
4. Next Sinogar fill: SU (63399186, 63385089) and SC (63378903, 63379935) pages likely carry tables in the same way.
5. Vendor master: XCPC website https://www.xcpc.com/ (second domain china-xcpc.com), from this drop's `makers[]`.
