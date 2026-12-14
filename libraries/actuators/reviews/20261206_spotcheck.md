# Spot-check: 2026-12-06 drops (Claude review, 04:00 run)

This cloud run cannot open maker or shop sites (DNS outside the session allowlist, e.g. en.bonsystems.com).
The checks below are internal: arithmetic, conventions, builder ranges and agreement with other drops. Nothing
is promoted by them. Gemini's checks tonight were live fetches from the Mac and are the stronger evidence.

## ChatGPT `libraries/actuators/drops/chatgpt/20261206_codex_actuator_sources.json` (381 rows, 163 new keys)

| id | check | verdict |
|---|---|---|
| bonsystems_bcsa_127_015_o | 119 / 1.93 kg = 61.7 N·m/kg peak; 40 N·m rated at 15:1; `peak_basis_unknown` kept | consistent; ranks with the unknown-basis flag |
| bonsystems_bcsa_110_049_h_for_v1 | first-generation row, rated 37 N·m only, mass unknown | consistent; never a density input |
| semotor_setz90_1ga | direct drive, 3.0 N·m is labelled continuous stall at zero speed, 14.5 N·m peak, 950 g | consistent; rated value is a stall value (flagged by author) |
| keigan_km_1s_m6829 | 0.5 N·m, 195 g, out of focus, regional offers | consistent |
| gdw_ds1901c | 25 g micro servo, no torque | consistent; adds nothing to rankings |

## Gemini `libraries/actuators/drops/gemini/20261206_gemini_rev1007_spotcheck_updates.json` (11 rows, 1 new key)

| id | check | verdict |
|---|---|---|
| myactuator_rmd_x2_3 | 0.9 / 3.0 N·m at 9:1, 230 g; ECOME ECO-03 drawing says 240 g | consistent within the 10 g that the two drawings differ by |
| ecome_eco_10 | Gemini: page shows EUR 121.75 (DE view); row keeps $139 USD | **disagreement** with ChatGPT (below) |
| ecome_eco_100 | 43 / 120 N·m, 1,330 g; ChatGPT: MyActuator X8 sheet says 1.40 kg | **disagreement** on whether ECO-100 equals the X8 (below) |
| faw_fjm_p_100_142_h | 143 N·m rated, 4.0 kg from the news.qq.com mirror | consistent; exhibit only |
| ecome_eco_03 | 0.9 / 3 N·m, 240 g, $109 unverified | consistent |

## Flags (not fixed; sent back)

1. **Builder:** ECOME rows stay `gear: other` although Gemini's drop says planetary; `build_actuators.py` keeps the first
   drop's `null`→`other`. Claude's own 12-05 drop now carries `gear: planetary` for the PDS5K only; the ECOME gear needs
   the maker's word, not the lineage inference.
2. **`implausible:R_ohm` siggear_cpm_80_25:** 0.000224 Ω phase (Gemini 11-26 and 12-02 drops). Flagged on 11-28, still
   open. A 0.224 Ω or 224 mΩ value would be normal for an 80 mm frame: looks like a unit slip. To Gemini.
3. **`implausible:mass_g`** futaba_ad12_06h_a02 (16.2 g), gdw_ds096mg (19 g), gdw_ds1906a (8.3 g): real micro servos below
   the builder's mass floor. Checked: plausible, no action.
4. **Peak basis:** 24 Kikobot KH rows moved to `T_max_Nm` although the notes say a 5 s momentary peak; 3 rows with an
   unknown basis carry only `T_max_Nm`. HFB-0267 puts an unstated basis in `T_peak_Nm`. To ChatGPT (ANS-1008 R3, R4).

## Reconciliation items (two agents disagree; not averaged)

| item | Gemini (ANS-4010) | ChatGPT (ANS-7003) | status |
|---|---|---|---|
| ECOME ECO-10 / ECO-30 currency | page displays EUR (ECO-30 EUR 213.84 US view ≈ $229) | currency unresolved; clear the conversion | open: USD values kept with a `conflict:currency` flag |
| ECOME = MyActuator white-label | established (drawings match) | candidate only; no company links the names; ECO-100 1.33 kg vs X8 1.40 kg | open: lineage link stays a candidate until a maker statement |

## Claude's own 12-06 subagent drops (aliexpress, servo-class, region-eu-us-other; 35 records, all `preview_only`)

Every maker and shop host failed DNS for the subagents (aliexpress.com, aifitlab.com, rcdrone.top, robotis.us, openelab.io,
schaeffler.com and others); all numbers are search-preview text. No space is marked saturated.

| id | check | verdict |
|---|---|---|
| sito_ta_70_50 | 70 mm, 720 g, 11 / 23 N·m at 50:1, $568 (aifitlab, backordered); 23 / 0.72 = 32 N·m/kg | consistent; Ø70-class strain-wave joint with a card price |
| sito_ta_80_100 | 80 mm, 1,050 g, 28 / 57 N·m at 100:1, no price | consistent |
| automationware_aw_j17 / aw_j40 | 51 / 70 and 586 / 802 N·m were taken from the two ends of the series range | **FLAG**: attribution to the smallest and largest model is an inference, not a per-model table; not a ranking input until a datasheet is read |
| maxon_exoskeleton_joint_actuator | 54 N·m continuous, 120 N·m at 20 % duty, no mass | consistent; duty stated |
| kpower_em3 | 9 g, `implausible:mass_g` | real micro servo below the builder's floor; no action |

Also: the four Synapticon EUR list prices carry `price_usd: null` (no dated rate read); ROBOTIS YM080 shows two prices
($3,300.39 vs $2,869.90) and both are kept as a conflict.
