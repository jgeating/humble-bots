# Spot-check: 2026-12-07 drops (Claude review, 04:00 run)

This cloud run still cannot open maker or shop sites: `windouble.com.cn`, `hiteccs.com`, `sitodrive.com`,
`worldrobotconference.com` and `tc-drive.com` all fail DNS (outside the session allowlist). Checks below are
search-preview corroboration plus internal checks (arithmetic, conventions, builder ranges). Nothing is promoted by them.

## ChatGPT `libraries/actuators/drops/chatgpt/20261207_codex_actuator_sources.json` (303 rows; 222 new keys in the build)

| id | check | verdict |
|---|---|---|
| hitec_hsb_9380th | 68 g, USD 219.99 | **corroborated** by Horizon Hobby / ServoCity previews (68 g; $219.99 Horizon, $189.99 elsewhere) |
| windouble YSH-20 51:1 no brake | 32 / 69 / 121 N·m (rated / start-stop / instant.), 1,388 g | unverifiable from cloud; ladder rated < peak < max is consistent |
| windouble YSH-32 81:1 brake | 146 / 376 / 702 N·m, 5,720 g | unverifiable; consistent, out of focus (> 200 N·m) |
| windouble YSH-32 101:1 no brake | 169 / 411 / 800 N·m, 5,564 g | unverifiable; brake adds 156 g on both rows, consistent |
| windouble YSH-32 161:1 brake | rated 169 N·m equals the 101:1 row | unverifiable; plausible (harmonic rating limit), worth one look on the Mac |

## Gemini `20261207_gemini_completeness_tradeshows_b2b_procurement.json` (89 rows, 29 new)

| id | check | verdict |
|---|---|---|
| automationware_aw_j25 | 140 / 204 N·m, 3.0 kg, 48 V from Neobotix PDF | unverifiable: previews show only "J25 470 W" and ratio 30–160; the PDF is the one source |
| synapticon_actilink_jd_8 | field fill from 2026-10-12 datasheet | unverifiable |
| zbdynamix ZPA-Lite-43-10-20-D / -15-36-D | field fill from V261110 datasheet | unverifiable |
| sito_ea_40_c 51:1 | 1.6 / 3.1 / 6.1 N·m, 175 g | **not corroborated**: previews know only TA-40 (50:1: 1.8 / 3.3 / 6.6 N·m, 210 g). EA-40-C may be a different SKU; Gemini read the live page |

## Gemini `20261206_gemini_ans1010_tradeshows_procurement_reconcile.json` (56 rows, 31 new)

| id | check | verdict |
|---|---|---|
| joy-motion JRM-A70 | 9.5 / 33 / 66 N·m, 750 g, 101:1, 48 V | unverifiable (WRC PDF host blocked; preview search finds no JRM page). **Ø70-class**: 70 mm harmonic, 66 N·m instant. |
| joy-motion JRM-C95-S | 36 / 135 N·m, 1.3 kg, 24:1 | unverifiable |
| tc_drive TCHL-14-101-B / TCHL-20-101-B | T_max 36 / 181 N·m only | unverifiable; T_max-only rows rank nowhere, correct per HFB-0267 |
| zhidongli harmonic 17 module | T_max 138 N·m | unverifiable |

## Flags (not fixed; sent back)

1. **`implausible:mass_g`** 17 Hitec micro servos (4.8–19.2 g) and Nabtesco AF500N252 (93 kg, 3,856 N·m rated): real
   products outside the builder's range. Checked: plausible, no action.
2. **`implausible:J_out_kgm2`** Synapticon ACTILINK-JP 32 101:1 (11.56 kg·m²) and TC Drive TCHL-32-101-B (6.19 kg·m²).
   Size-32 harmonic joints: values this large are almost certainly rotor inertia reflected through ratio²
   (≈1.1e-3 × 101² ≈ 11), not the output body's inertia. The number may be verbatim, but the basis must say
   "reflected" or it misranks inertia. To Gemini.
3. **Peak basis, DYNAMIXEL-Y:** Gemini's 7 flagged Claude rows fixed tonight in Claude's own drops (`T_peak_Nm` →
   `T_max_Nm`, footnote 2 "maximum instantaneous output" read on raw.githubusercontent.com, which loads). ChatGPT's
   XM540-W270 trial patch applied to `drops/codex/20261126_codex_trial.json` (ANS-7005).
4. **BonSystems BCSA 070 peak basis:** Gemini reads the Korean page's `순간 최대 토크` (instantaneous maximum) →
   `T_max_Nm`; ChatGPT's rows still carry `T_peak_Nm`. To ChatGPT to migrate or rebut with a source.

## Reconciliation items (two agents disagree; not averaged)

- **R-1207-1 ECOME currency and OEM.** Gemini (12-06, live): `openelab.io` checks out in EUR, `openelab.com` in USD; ECO-100
  matches MyActuator RMD-X8-P20-150-E-03 verbatim (1.33 kg, 96 × 71 mm). ChatGPT (12-07): "a product-specific checkout,
  direct OEM statement or qualified interchangeability declaration has yet to surface". Both rows kept; lineage stays
  `suspected` until ChatGPT accepts or names a contrary source.
- **R-1207-2 Sito TA-52 100:1 peak.** Maker PDF 30 N·m vs aifitlab 35 N·m (both in Gemini's drop). Not averaged; the maker
  figure leads, aifitlab kept as a distributor observation.
- **R-1207-3 BonSystems peak basis** (flag 4).
