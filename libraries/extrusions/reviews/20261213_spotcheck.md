# Spot-check of extrusion drops, 2026-12-13

- Date: 2026-12-13
- Checker: claude-subagent, model claude-sonnet-5-5
- Method: 15 records (5 per drop) re-read against their cited pages, fetched once each with curl (4 fetches, all HTTP 200, no refusals). Table cells were parsed from the HTML table markup, not from flattened text. Read-only: no drop edited.
- Verdicts: confirmed / differs / not_found / unreadable / inferred_plausible / inferred_doubtful.
- Plausibility reference: ISO 15552 tie-rod pitch (32.5, 38, 46.5, 56.5, 72, 89, 110 for bore 32..125) and the Chalco page's own DNC table.
- Abbreviations. P1 = https://www.chalcoaluminum.com/knowledge/pneumatic-cylinder-tube. P2 = https://www.chalcoaluminum.com/blog/75-type-pneumati-cylinder. P3 = https://hts-alu.com/?p=12479. P4 = https://www.gabrian.com/cost-of-custom-aluminum-extrusions/.

## Table

| drop | id | field | recorded | source says | verdict | URL |
|---|---|---|---|---|---|---|
| marketplaces | chalco_compact25 | outer_w/h | 40 | compact table col E = 40 | confirmed (square assumed; page gives one number) | P1 |
| marketplaces | chalco_compact25 | bore | 25 | row Φ25 | confirmed | P1 |
| marketplaces | chalco_compact25 | corner_hole_d | 5.6 | 4-d1 = 5.6 | confirmed | P1 |
| marketplaces | chalco_compact25 | corner_hole_pitch | 28 | col T = 28 (E=40, no legend) | inferred_plausible (28/40 = 0.70, in the 0.67-0.78 range of ISO tie-rod pitch / barrel width) | P1 |
| marketplaces | chalco_compact25 | alloy/temper | 6063, T5/T6 | page-wide "6063, 6061"; T5, T6, T6511, T832; nothing per size | differs (single alloy is over-specific; record flag admits it) | P1 |
| marketplaces | chalco_compact25 | moq | 500 kg | "Production MOQ 500 kg" | confirmed | P1 |
| marketplaces | chalco_compact25 | lengths | 1000, 3000 | "Tube length: 1000 mm - 3000 mm" (range, not two discrete lengths) | confirmed (reads as a range) | P1 |
| marketplaces | chalco_dnc63 | outer | 75 | E = 75x75 | confirmed | P1 |
| marketplaces | chalco_dnc63 | bore | 63 | d = 63 | confirmed | P1 |
| marketplaces | chalco_dnc63 | corner_hole_d | 6.7 | 4-d1 = 6.7 (P3 adds M8) | confirmed | P1, P3 |
| marketplaces | chalco_dnc63 | corner_hole_pitch | 56.5 | A = 56.5x56.5 (matches ISO 15552) | confirmed | P1 |
| marketplaces | chalco_dnc63 | standard | ISO 15552 | page says compatible with ISO 15552; table is a DNC pitch | inferred_plausible | P1 |
| marketplaces | chalco_dnc63 | alloy/temper | 6063, T5/T6 | page-wide "6063, 6061"; T5, T6, T6511, T832 | differs (page-level only) | P1 |
| marketplaces | chalco_dnc63 | moq | 500 kg | 500 kg | confirmed | P1 |
| marketplaces | chalco_compact12 | outer | 25 | E = 25 | confirmed (square assumed) | P1 |
| marketplaces | chalco_compact12 | bore | 12 | d = 12 | confirmed | P1 |
| marketplaces | chalco_compact12 | corner_hole_d | 3.6 | 4-d1 = 3.6 | confirmed | P1 |
| marketplaces | chalco_compact12 | corner_hole_pitch | 15.5 | T = 15.5 (E=25; 0.62) | inferred_plausible (P2 ACQ-B / CQS tables show the same 25 / 15.5 pair) | P1, P2 |
| marketplaces | chalco_compact12 | alloy/temper | 6063, T5/T6 | page-wide only | differs (page-level) | P1 |
| marketplaces | chalco_compact12 | moq | 500 kg | 500 kg | confirmed | P1 |
| marketplaces | chalco_dnc32 | outer | 44 | E = 44x44 | confirmed | P1 |
| marketplaces | chalco_dnc32 | bore | 32 | d = 32 | confirmed | P1 |
| marketplaces | chalco_dnc32 | corner_hole_d | 5.1 | 4-d1 = 5.1 (P3: M6, 5.1) | confirmed | P1, P3 |
| marketplaces | chalco_dnc32 | corner_hole_pitch | 32.5 | A = 32.5x32.5 (ISO 15552) | confirmed | P1 |
| marketplaces | chalco_dnc32 | alloy/temper | 6063, T5/T6 | page-wide only | differs (page-level) | P1 |
| marketplaces | chalco_dnc32 | moq | 500 kg | 500 kg | confirmed | P1 |
| marketplaces | gabrian_custom_terms | moq | 1000 kg | no MOQ figure anywhere on the page (only die cost, $/t and container cost figures) | not_found | P4 |
| marketplaces | gabrian_custom_terms | ship_region | worldwide (export, FOB China) | company is US-based; page says most production is in India, partner plants in Asia | differs (China/FOB China not supported) | P4 |
| marketplaces | gabrian_custom_terms | country | US/IN | "most of our extrusion production takes place in India" | confirmed | P4 |
| marketplaces | gabrian_custom_terms | kind | other | generic cost article, no product, no profile data | confirmed (record is not an extrusion entry) | P4 |
| pneumatic-oem | chalco_dnc_125 | outer | 134 | E = 134x134 | confirmed (ISO-plausible) | P1 |
| pneumatic-oem | chalco_dnc_125 | bore | 125 | d = 125 | confirmed | P1 |
| pneumatic-oem | chalco_dnc_125 | corner_hole_d | 10.3 | 4-d1 = 10.3 (P3: M12) | confirmed | P1, P3 |
| pneumatic-oem | chalco_dnc_125 | corner_hole_pitch | null | A = 110x110 on the page (ISO 15552 pitch for 125 is 110) | differs (omitted although published; harmless, fillable) | P1 |
| pneumatic-oem | chalco_dnc_125 | alloy/temper | "6063 or 6061", "T5/T6/T6511/T832 (page-wide)" | same | confirmed | P1 |
| pneumatic-oem | chalco_dnc_125 | moq, lengths | 500 kg; 1000-3000 | same | confirmed | P1 |
| pneumatic-oem | chalco_dnc_125 | standard | ISO 15552 | page: compatible with ISO 15552; DNC table pitch is ISO | inferred_plausible | P1 |
| pneumatic-oem | chalco_su_32 | outer | 55.3 | SU row 32: S = 55.3x55.3 (SI row 32 also 55.3) | inferred_doubtful (S is 26 % wider than DNC E=44 for the same bore; 55.3 also equals D for bore 50; Mickey-mouse tube is not square, so w=h is an assumption) | P1 |
| pneumatic-oem | chalco_su_32 | bore | 32 | d = 32 | confirmed | P1 |
| pneumatic-oem | chalco_su_32 | corner_hole_d | 5.2 | 4-d = 5.2 | confirmed | P1, P3 |
| pneumatic-oem | chalco_su_32 | pitch | null | T = 33x33 (SU), 32.5 (SI) | differs (omitted although published) | P1 |
| pneumatic-oem | chalco_su_32 | alloy/temper, moq, lengths | as dnc_125 | page-wide | confirmed | P1 |
| pneumatic-oem | chalco_su_80 | outer | 117 | SU row 80: S = 117x117 (P3 says 115x115) | inferred_doubtful (same S-column concern; P1 and P3 disagree by 2 mm) | P1, P3 |
| pneumatic-oem | chalco_su_80 | bore | 80 | d = 80 | confirmed | P1 |
| pneumatic-oem | chalco_su_80 | corner_hole_d | 8.7 | 4-d = 8.7 (both pages) | confirmed | P1, P3 |
| pneumatic-oem | chalco_su_80 | alloy/temper, moq, lengths | as above | page-wide | confirmed | P1 |
| pneumatic-oem | chalco_dnc_63 | outer | 75 | E = 75x75 | confirmed | P1 |
| pneumatic-oem | chalco_dnc_63 | bore | 63 | d = 63 | confirmed | P1 |
| pneumatic-oem | chalco_dnc_63 | corner_hole_d | 6.7 | 4-d1 = 6.7 (M8) | confirmed | P1, P3 |
| pneumatic-oem | chalco_dnc_63 | pitch | null | A = 56.5 published | differs (omitted) | P1 |
| pneumatic-oem | chalco_dnc_63 | alloy/temper, moq, lengths | as above | page-wide | confirmed | P1 |
| pneumatic-oem | chalco_compact_20 | outer | 36 | compact table E = 36 | confirmed | P1 |
| pneumatic-oem | chalco_compact_20 | bore | 20 | d = 20 | confirmed | P1 |
| pneumatic-oem | chalco_compact_20 | corner_hole_d | 5.5 | 4-d1 = 5.5 | confirmed | P1 |
| pneumatic-oem | chalco_compact_20 | pitch | null | T = 25.5 published | differs (omitted) | P1 |
| pneumatic-oem | chalco_compact_20 | alloy/temper, moq, lengths | as above | page-wide | confirmed | P1 |
| pneumatic-tube | chalco_ace_63 | outer | 74.5 | "ACE Standard Square" row 63: A = 74.5 | confirmed; inferred_plausible (A is ISO 15552 DNC 63 barrel width 75; B = 56.5 equals ISO pitch exactly) | P2 |
| pneumatic-tube | chalco_ace_63 | bore | 63 | d = 63 | confirmed | P2 |
| pneumatic-tube | chalco_ace_63 | corner_hole_d | 10.8 | 4-d1 = 10.8 | confirmed; inferred_plausible (hole is a through clearance, larger than the 6.7 tap hole of DNC 63) | P2 |
| pneumatic-tube | chalco_ace_63 | corner_hole_pitch | 56.5 | B = 56.5 | confirmed; inferred_plausible (ISO) | P2 |
| pneumatic-tube | chalco_ace_63 | lengths | 1000, 3000 | P2 says "Maximum length: up to 6 meters per piece; precise cutting available"; no 1-3 m | differs (1-3 m is from P1, not from the cited P2) | P2 |
| pneumatic-tube | chalco_ace_63 | moq | 500 kg | P2 footer: "MOQ 500 kg \| China Stock" | confirmed | P2 |
| pneumatic-tube | chalco_ace_63 | bore_finish | honed / anodized | P2: bore honed or precision-drawn; clear or hard anodizing on the outer surface | confirmed | P2 |
| pneumatic-tube | chalco_dnc_50 | outer | 64 | E = 64x64 | confirmed | P1, P3 |
| pneumatic-tube | chalco_dnc_50 | bore | 50 | d = 50 | confirmed | P1, P3 |
| pneumatic-tube | chalco_dnc_50 | corner_hole_d | 6.7 | M8 Φ6.7 | confirmed | P3 |
| pneumatic-tube | chalco_dnc_50 | corner_thread | M8 | M8 (P3 only; P1 gives no thread) | confirmed | P3 |
| pneumatic-tube | chalco_dnc_50 | corner_hole_pitch | 46.5 | A = 46.5x46.5 (ISO) | confirmed | P1, P3 |
| pneumatic-tube | chalco_dnc_50 | moq/lengths | 500 kg; 1000-3000 | P1 states both | confirmed | P1 |
| pneumatic-tube | chalco_si_32 | outer | 55.3 | SI row 32: S = 55.3x55.3 | inferred_doubtful (as su_32: wide for bore 32; Mickey-mouse profile is not square) | P1 |
| pneumatic-tube | chalco_si_32 | corner_hole_d | 5.2 | 4-d = 5.2 | confirmed | P1 |
| pneumatic-tube | chalco_si_32 | corner_hole_pitch | 32.5 | T = 32.5x32.5 (ISO) | confirmed; inferred_plausible | P1 |
| pneumatic-tube | chalco_si_32 | standard | ISO 6431/15552-style | page: "compatible with ISO 15552, ISO 6431..." for the company generally, not for the SI tube | inferred_plausible (weak) | P1 |
| pneumatic-tube | chalco_si_32 | moq/lengths | 500 kg; 1000-3000 | P1 | confirmed | P1 |
| pneumatic-tube | chalco_chf_40 | outer | 56 | CHF Standard Square row 40: A = 56 (B = 52, C = 40) | inferred_doubtful (A is end-cap-like: 56/68/84/104/124 are identical to the CP95 A column; B = 52 matches DNC 40 barrel E = 51; ISO outer is about 52. Outer is probably B, not A) | P2 |
| pneumatic-tube | chalco_chf_40 | bore | 40 | d = 40 | confirmed | P2 |
| pneumatic-tube | chalco_chf_40 | corner_hole_d | 6.8 | d1 = 6.8 | confirmed | P2 |
| pneumatic-tube | chalco_chf_40 | pitch | null | C = 40 is not the ISO pitch (38); no usable pitch column | confirmed (null is correct) | P2 |
| pneumatic-tube | chalco_chf_40 | lengths | 1000, 3000 | P2 says max 6 m | differs (not from P2) | P2 |
| pneumatic-tube | hts_e_s_t_100 | outer | 114 | E = 114x114 (compact table with E, S, T, M, N; probably the ISO 21287 table, heading not captured) | inferred_plausible (P2 SDA table also lists 114 and 124 for bore 100; the DNC 100 is 111) | P3 |
| pneumatic-tube | hts_e_s_t_100 | bore | 100 | d = 100 | confirmed | P3 |
| pneumatic-tube | hts_e_s_t_100 | corner_hole_d | 11.3 | 4-d1 = 11.3 (P2 SDA table: 11.6) | confirmed; sources differ by 0.3 | P3, P2 |
| pneumatic-tube | hts_e_s_t_100 | corner_hole_pitch | 90 | T = 90x90 (ISO 15552 pitch for 100 is 89) | inferred_plausible | P3 |
| pneumatic-tube | hts_e_s_t_100 | moq/lengths | 500 kg; 1000-3000 | P3: no MOQ or length figures (only "low MOQ" wording); the 500 kg figure is on P1 and P2 | not_found | P3 |
| all | all 15 | wall_mm, mass_kg_m, price | null | no wall, mass or price on any cited page (the round-tube thickness tables are not for the square profiles) | confirmed (null is correct; wall is not derivable from the square-profile tables) | P1, P2, P3 |

## Per-drop tally

Counted per field as in the table, not per record. Plausibility verdicts are counted separately. "confirmed (+plausible)" means confirmed as a table read and also plausible against ISO.

| drop | records | confirmed | differs | not_found | unreadable | inferred_plausible | inferred_doubtful |
|---|---|---|---|---|---|---|---|
| claude_n_marketplaces | 5 | 18 | 5 (3x alloy/temper, ship_region, plus gabrian) | 1 (gabrian MOQ) | 0 | 4 | 0 |
| claude_n_pneumatic-oem | 5 | 21 | 4 (3x pitch omitted, 1x dnc_125 pitch omitted) | 0 | 0 | 1 | 2 (su_32, su_80 outer) |
| claude_n_pneumatic-tube | 5 | 20 | 3 (lengths from the wrong page, twice; hole 11.3 vs 11.6 is a source disagreement, not counted) | 1 (hts moq/lengths) | 0 | 6 | 2 (si_32 outer, chf_40 outer) |

Fetch results: all 4 URLs returned HTTP 200. No 403, 429, login or captcha, so none is unreadable.

## Systematic problems

1. S-column and A-column outer widths in the Mickey-mouse (SI/SU) and CHF/CP95-style tables are doubtful: for bore 32 the SI/SU S column (55.3) is 26 % wider than the DNC barrel (44), and the CHF "A" column equals the CP95 A column (end-cap width, not barrel). Outer_w taken from those unlabelled columns, and w = h assumed for a non-square profile, should be re-read from a dimensioned drawing before use. DNC and ACE rows (E / A as outer, A / B as ISO pitch) are sound.
2. Alloy and temper are page-wide ("6063 or 6061", T5, T6, T6511, T832), yet the marketplaces drop pins them to "6063 / T5/T6" per size. Where pages carry no per-size alloy these should be null or the page-level text. Lengths of 1000-3000 are copied from P1 onto records sourced to P2 and P3, which say max 6 m and give nothing, respectively.
3. Pitch and hole data published on the page are left null in 4 pneumatic-oem records (dnc_125 110, dnc_63 56.5, su_32 33, compact_20 25.5); the gabrian record is a generic cost article with an unsupported 1000 kg MOQ and "FOB China" region (the company produces in India) and should not be an extrusion record.
