# Spot-check: ChatGPT and Gemini drops, 2026-12-04 (Claude)

**Drops checked.** ChatGPT `origin/chatgpt/night-20261204` `20261204_codex_actuator_sources.json` (401 records) with its .md and lineage files. Gemini `origin/gemini/tick-20261204` `20261204_gemini_aliexpress_boms_leads.json` (65 records), plus its edits to the 12-02 and 12-03 drops in commit 1ecde412, compared with 7e1a4d53.

**How the records were picked.** By hand, to cover the 40–130 mm OD and 1–200 N·m range, records with a price or a mass, and the records the brief named.

**Network.** WebFetch failed with DNS `ENOTFOUND` on every host tried, so none was retried: unix-group.ai, wiki.pndbotics.com, cdn.robotshop.com, ducorobots.com, futabairc.com, steadywin-motor.com, diequa.com and conedrive.com. GitHub worked through `git clone`, which gave the ODRI and Seeed reBot sources. Everything else comes from WebSearch snippets (21 queries).

Verdicts:
- **OK**: the value matches the primary source, read in full.
- **snippet-only**: the value matches a search snippet, or is checked only against one.
- **UNVERIFIABLE-blocked**: the cited source was unreachable and no snippet carried the value.
- **WRONG**: the value is contradicted, or the record is internally broken.

## ChatGPT: 20261204_codex_actuator_sources.json

| id | field | drop value | source value | verdict |
|---|---|---|---|---|
| myactuator_rmd_x4_p36_24_c_n | rated point, 24 V | 12 N·m, 78 rpm, 6.1 A bus, 8.6 A phase, 377 g, 56×60.5 mm | Manual is on cdn.robotshop.com (DNS blocked). No snippet carries 12 N·m, 78 rpm or 377 g | UNVERIFIABLE-blocked |
| myactuator_rmd_x4_p36_24_c_n | power at rated point | 146.4 W in, 98.0 W shaft, 48.4 W loss, 67 % | Arithmetic is right: 24 × 6.1 = 146.4 W; 12 × 78 × 2π/60 = 98.02 W. Every one of the 17 `operating_curves` rows has power = 24 V × bus A | OK (arithmetic only) |
| myactuator_rmd_x4_p36_24_c_n | `alternate_catalog_*` (48 V) | 9 / 24 N·m, 100 rpm, 3.5 A, 380 g, 75 % | Snippet (dings-motion X4-24 table): 48 V, 9 N·m rated, 100 rpm, 24 N·m peak, 3.5 A, 75 %, 380 g without brake | snippet-only, matches |
| myactuator_rmd_x4_p36_24_c_n | price | ¥95,799 ÷ 160.845 = $595.6 | Marutsu not reached. The conversion is correct | UNVERIFIABLE-blocked |
| unix_ai_r60 | ratio, torque, mass, size | 49:1, 20 / 50 N·m, 600 g, Ø60×74 mm, 40.8 rpm | unix-group.ai blocked. No snippet in English or Chinese. Internal check: 40.8 × 49 = 2,000 rpm, the same motor speed as R50 (57.1 × 35) | UNVERIFIABLE-blocked |
| pndbotics_pnd_50_14a_50_s | torque, mass, current | 25 / 60 N·m, 600 g, 10 / 30 A, Kt 2.5 N·m/A out | wiki.pndbotics.com blocked. No snippet names the model. Kt_out = 25/10 and motor peak = 3 × rated both check | UNVERIFIABLE-blocked |
| pndbotics_pnd_50_14a_50_s | motor-side vs output table | Motor 5,500 rpm, 412.1 W, ratio 51; output 41 rpm, 109.9 W | 5,500 / 51 = 108 rpm, not 41 rpm, and 110 W / 412 W is 27 %. The two tables cannot both describe one operating point (see Flags) | internal conflict |
| mab_robotics_ak80_9_cubemars_with_md80 | specs | 9:1, 9 / 18 N·m, 245 rpm at 24 V | Snippet (mybotshop): 9 N·m nominal, 18 N·m peak, 9:1, 245 rpm at 24 V, MD80 | snippet-only, matches |
| mab_robotics_ak80_9_cubemars_with_md80 | price | €839.95 incl. 19 % VAT → $911.85 | Not in any snippet. The MAB page shows €569.16 without saying whether the controller is included. The conversion (× 1.0856) is right | snippet-only, price unconfirmed |
| damiao_dm_s3519_1ec | specs | 19.2:1, Ø42, 91.5 mm, 396 g | Snippet (Foxtech): 1:19.2, Ø42 mm, 91.5 mm, about 396 g | snippet-only, matches |
| damiao_dm_s3519_1ec | price | $106 (Foxtech, 2026-12-04) | Foxtech snippet: $102.00 (SKU R2510241, matches `specs_extra`). The snippet's date is unknown | snippet-only, differs by $4 |

## Gemini: 20261204_gemini_aliexpress_boms_leads.json

| id | field | drop value | source value | verdict |
|---|---|---|---|---|
| steadywin_wgg6010_8 | R / L swap claim | R 0.43 Ω, L 0.2252 mH; the XLSX labels are said to be swapped | steadywin-motor.com blocked; XLSX and PDF not read. Physics check: L/R = 0.52 ms is plausible; the unswapped reading (R = 225 Ω) is impossible for a 24 V, 7 A motor. The family's R of 0.13–1.86 Ω is near GIM6010-8's 0.42 Ω phase value (snippet) | UNVERIFIABLE-blocked, claim physically sound |
| steadywin_wgg6010_8 | specs and price | 5.47 / 15.5 N·m, 260.5 g, Ø67.5, $63.80 | No snippet for WGG. $63.80 equals the 12-03 drop | UNVERIFIABLE-blocked |
| siasun_duco_bsj17 | torque, ratio | 100:1; 48.5 (stored as T_rated) / 66 (T_peak) / 107 instant N·m | Snippet (Siasun BSJ17): 100:1, start-stop peak 66, maximum allowable load 48.5, instantaneous 107 N·m | snippet-only, matches |
| siasun_duco_bsj17 | OD × L | 96 × 103.7 mm (card: 80 × 95) | Not in the snippet. For BSJ14 the DirectIndustry snippet gives **70 × 90 mm** and 1.05 kg; the drop stores 84.5 × 95.6 as OD/L | snippet-only, OD choice doubtful |
| odri_actuator_module_core_v1 | mass, torque, ratio, poles | 150 g, 2.5 N·m @ 12 A, 9:1, 12 pole pairs, L 160 mm | ODRI README (git clone): "segment length of 160mm, weighs 150g and outputs 2,5Nm at 12A"; 9:1; "24 magnets / 12 pole pairs" | OK |
| hightorque_robotics_htdw_7256_dne | BOM price | $309 estimate, J1/J2 | reBot-Arm-T701 README (git clone): "7256 DNE Joint Actuator … $309", "estimates, not yet listed" | OK |
| hightorque_robotics_htdw_5046_20_ne | name, price | HTDW-5046-20-NE, $445.89 (AliExpress) | No snippet knows an HTDW-5046. HighTorque's 50 mm line is HTDW-5047 (the 20:1 is $197–$281 at resellers). `field_src.price_usd = 2`, but the record has one source | snippet-only; citation WRONG |

## Gemini fixes to the 12-02 and 12-03 drops

| id | field | before → after | source value | verdict |
|---|---|---|---|---|
| hightorque_robotics_htdw_7256_35_ne | shape, mass, price | OD 75 → width/height 75×75, L 56, 850 g, 15 N·m rated, 60 N·m stall, $405 | Snippet (aifitlab): $405.00; 15 N·m rated; 60 N·m locked-rotor; 75 mm L×W; 56 mm high; 850 g | snippet-only, fix correct |
| cmdrob_l70i_51 | T_peak_Nm | 23 → 46 (start-stop 23 moved to `specs_extra`) | Aifitlab not re-queried. The value now matches Laifual L70I-51 (9 / 46), so the parity conflict is closed. Mass 1,400 g vs Laifual's 1,000 g, though the note says "digit-for-digit" | fix internally consistent; see Flags |
| moflon_kcefm_70_50_1 | T_peak_Nm | 25 → 12 (instant 25 moved to `specs_extra`) | MOFLON PDF not fetched. Peak/rated is now 3.2×, which clears last night's `peak_rated_6.6x` | UNVERIFIABLE-blocked; see Flags |

## Builder `implausible:*` flags

| id | field | value | verdict |
|---|---|---|---|
| futaba_rs204md | mass_g | 12 g | **Real maker number.** Futaba's RS204MD manual (snippet) says "12g"; servodatabase lists 0.42 oz. The builder floor of 20 g is too high for micro servos |
| futaba_ad12_06h_a02 | mass_g | 16.2 g | **Probably a real maker number, not verified.** futabairc.com blocked; no snippet. 16.2 g in a 23 × 28.6 × 11.8 mm case is 2.1 g/cm³, normal for a metal-gear micro servo. No sign of a unit slip |
| spinea_drivespin_dsh_170_069_24_vdc | R_ohm | 0.004 Ω LL | **Real maker number as cited** (catalogue table 8.2b: "0.004 Ω between motor terminals, ±10 %", per ChatGPT 12-03 and ANS-0243). Source blocked here, so not re-read. Not a unit slip: 114.5 A rms gives about 79 W of copper loss, and L/R = 3.2 ms. Scaled by V² from the 320 V winding's 0.15 Ω, it is about 5 × higher than ideal, which is normal for a low-turn winding with lead and terminal resistance |
| spinea_drivespin_dsh_170_125_24_vdc | R_ohm | 0.004 Ω LL | Same motor and winding as -069, same verdict. Both records already carry `reviewed:R_ohm` |

## Flags

1. **gemini `field_src` and `src` indices point past `sources`.** There are 45 of them in `20261204_gemini_aliexpress_boms_leads.json`. Every AliExpress record cites `src 2` but has 1 or 2 sources. Examples: HTDW-5046-20-NE, EX7010, EX8108, PH20B-121, E20/E30, HTM-5407-9. HTDW-7256-DNE's `specs_extra` cite `src 1` with one source. These numbers have no valid citation. ChatGPT's drop has none. (Orchestrator recount: 42 `field_src` entries in 18 of 65 records; the rest are `src` refs in `specs_extra`.)
2. **gemini HTDW-5046-20-NE: the model is probably misnamed.** No HTDW-5046 exists in any search result; the 50 mm line is HTDW-5047. $445.89 is about 1.6–2.3 × the 5047-20 reseller prices. Check the listing before the price joins the registry.
3. **gemini T_peak convention is inconsistent across tonight's fixes.**
   - The CmdRob/Laifual fix sets `T_peak_Nm` = instantaneous maximum (46 N·m).
   - The MOFLON KCEFM fix sets `T_peak_Nm` = start-stop peak (12 N·m, instant 25 in extras).
   - The DUCO BSJ records also use start-stop.
   - The same physical quantity (a harmonic module's peak) is now filed two ways. For example, Laifual/CmdRob L90I-101 stores 191 N·m while DUCO BSJ20, with identical 64 / 107 / 191 numbers, stores 107.
   - Pick one rule in SCHEMA (start-stop as `T_peak_Nm`, instant in `specs_extra` is the more conservative choice) and apply it to both.
4. **gemini CmdRob L-series mass.** It is 1,400 g for all L70I ratios, against Laifual's 1,000 g, yet the note claims "digit-for-digit" identity.
5. **gemini DUCO BSJ14 and BSJ17 OD.**
   - The drop takes the larger "master table" size (84.5 × 95.6, 96 × 103.7) as `OD_mm` / `L_mm`.
   - The DirectIndustry Siasun listing (snippet) gives BSJ14 as 70 × 90 mm, the card value. BSJ11 there is 65 × 77, against the drop's 79.3.
   - Until the page is read, the card value is better supported. The 84.5 may include a flange or connector box.
6. **gemini DUCO BSJ `T_rated_Nm` holds "maximum allowable (average) load torque".** That is 48.5 N·m for BSJ17, which is not a continuous rated torque. Say so in a flag or move it to `specs_extra`.
7. **gemini WGG records.**
   - `R_basis` is missing on all 11.
   - Every `field_src` points to source 0, the Shopify page, although the R, L and torque values came from the PDF and XLSX (sources 1 and 2).
   - `Kt_out_NmA` does not equal T_rated / I_rated. For WGG6010-8 it is 0.58 against 0.77, and the basis is not stated.
8. **gemini ODRI module.**
   - `L_mm` = 160 is the leg-segment length, not an axial length.
   - 2.5 N·m "at 12 A" is filed as `T_peak_Nm` with no duration or basis flag.
9. **chatgpt PND-50-14A-50-S: the motor table and the output table disagree.**
   - Motor rated speed 5,500 rpm ÷ 51 = 108 rpm at the output, against a rated 41 rpm (max 47).
   - Motor rated power is 412 W, against 110 W at the output.
   - The record keeps both without a conflict flag; the note only says "theoretical". Add `conflict:speed_rated_rpm`, or confirm the actual reduction, which would be about 134:1 if 5,500 rpm is right.
10. **chatgpt X4-24 current basis.**
    - The drop reads 6.1 A as DC bus current. The manual's power column equals 24 V × that column in all 17 rows, which supports the reading.
    - openelab describes the related X4-P36-36-E as "rated phase current 6.1 A RMS / 8.6 A peak". If that reading were right, 146.4 W would not be input power.
    - The bus reading is the better one, because the phase/bus ratio varies from 1.11 to 1.47 across the table and a fixed rms/peak pair would hold at 1.414. Keep the caveat until the manual can be read.
11. **chatgpt DM-S3519-1EC price.** $106 against $102 in the Foxtech snippet, same SKU R2510241. This is probably a price change, but the date cannot be checked.
12. **chatgpt MAB AK80-9 price convention.**
    - €839.95 includes 19 % German VAT, while the drop's JPY prices are pre-tax.
    - The record is the only one in the sample whose `price_usd` includes tax. Either note it in `flags` or use the net price (€705.84).
