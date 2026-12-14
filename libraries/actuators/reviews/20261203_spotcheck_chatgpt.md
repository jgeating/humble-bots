# Spot-check of ChatGPT's 2026-12-03 drops (claude, 12-03)

**Sample:** `random.seed(20261203); random.sample(range(len(records)), min(5, n))`, reseeded per drop. 15 drops, 75 records. **Network:** maker and store hosts fail DNS (ENOTFOUND): lz-bot.com, gobilda.com, robotis.us, aifitlab.com, jiecang.com, cdn.shopify.com. Nothing was retried another way. "Verified" means WebSearch snippets match the value. Nothing in `chatgpt/` was edited.

**ANS-0243 recompute** (`20261203_completeness.py --catalog libraries/actuators/data/actuators.json`, script unmodified):
- **Committed main** (HEAD 387bb3d, actuators.json sha 7bcc15c4…, 4,186 rows): **rows_below_one 187**, tests_below_one 200, Δ −13. This **matches** the ANS-0243 claim and the `main_catalog_sha256` in its audit.
- **Uncommitted working-tree rebuild** (sha 28ec695d…, 5,180 rows): **rows_below_one 192**, tests_below_one 205, Δ −8. That build is newer than the one ANS-0243 audited. Both results are recorded here.
- The 496 rows with neither price nor mass reproduce on committed main (496 of 4,186). The working tree gives 542 of 5,180. The SPINEA DSH 170-069/-125 records carry 0.004 Ω LL, ±10 %, and 114.5 A rms at 24 V, the same as ANS-0243 and procurement.md. The spinea.com table could not be checked, because search returned no snippet.

| cn_seller_and_contracts (52; 2,8,11,17,19) | Result |
|---|---|
| MUWEIDU T5001-10 | **Flag `power_peak_below_rated_output`**. power_peak_W 14 is less than the rated output (1 N·m × 253 rpm = 26 W). The other values are verified (rcdrone/aifitlab snippets): $190 qty 1, 1/2.5 N·m, 155 g, 1.6 A, 24 V, 10:1. |
| MUWEIDU TS5003-10 Brake, TS8006-8, TS8025-36 | Not verifiable (aifitlab.com blocked). Internally consistent: rated ≤ peak, 1.9–3.0 g/cm³, peak power above rated output. |
| Shandong Manda KY170 | Not verifiable (made-in-china). T_peak 450 is the published 360–450 range ceiling, and the record flags it as such. |

| codex_additional_makers (14; 0,2,4,10,13) | Result |
|---|---|
| YITA-50P-C, -84P-C, -122P-C | Not verifiable (search finds no YITA source). Internally consistent: T_pk/mass reproduces the quoted 36/86/196 N·m/kg, P_rated ≈ T×ω. |
| SEA MOTION TS20-50 | Not verifiable. The KingKong-originator attribution and the peak-revision conflict are flagged in the record. |
| KingKong TS20-99C | **Flag `peak_torque_implausible`** (low confidence). 6 N·m peak and 1.5 rated from a Ø20 × 35 mm, 38 g unit is 158 N·m/kg. That is several times the momentary rating of a Ø20-class strain-wave gear. Check the datasheet unit. |

| codex_manufacturer (20; 1,4,5,8,9) | Result |
|---|---|
| Nikon C3 eMotion IAU-60 | Verified 30 / 55 N·m (nikon.com research report and datasheet snippet). The 2019 press release says rated 55 N·m. Both are recorded; the later sources agree on 30. Mass 2.1 kg and 81:1 were not found. |
| JIECANG JCPM52, JCPM64, JCBM62, JCBM72 | Not verifiable (jiecang.com blocked). rated ≤ peak holds. The JCPMs are dense (3.9 g/cm³) but plausible for steel planetary gears. The length conflict and start/stop peak basis are flagged. |

| codex_market_routes (25; 1,4,5,8,9) | Result |
|---|---|
| HAITAI HT8108-J36 CAN driver | Verified $605 qty 1, backorder, Kt 1.45 N·m/A (aifitlab snippet). |
| HAITAI HWG7015-J8, HT8108-J36 w/o driver, HT4315-J8-2E, HT6010-J48-2E | Not verifiable (aifitlab blocked). Units are consistent. The R basis (LL) is stated. I²R at rated current is 7–51 W, which is plausible. The w/o-driver price is flagged `historical_cached_variant_offer`. |

| codex_retail_checks (36; 2,8,11,17,19) | Result |
|---|---|
| AGFRC A200BHMW | Verified 180 g, $199.99, 72 kg·cm = 7.06 N·m (houseofrc/cardinalracing). One retailer titles it "78 KG". Both are recorded. |
| Hitec MD250MW-CAN | Verified 7.5 kg·cm @ 7.4 V = 0.7355 N·m, 1.6 A, 38.8 g. The $106.99 US price was not found; only €105.90 in DE. |
| AGFRC A80BVPH Tail, SA81FHSW; Hitec MD85MG-CAN | Not verifiable. kg·cm → N·m conversions are exact. qty 1 is stated. |

| codex_servo_catalogs (17; 1,2,4,14,16) | Result |
|---|---|
| goBILDA 25-4 Super Speed | Verified $36.99 (ServoCity), 67:1, 5.4 kgf·cm @ 7.4 V = 0.5296 N·m, 3 A stall. |
| Kondo PMX-SCR-5204HV, PMX-SCR-9203HV, KRS-9303HV | Not verifiable (no snippet). FX is internally exact: 28,475 / 160.845 = 177.03, and 31,322 = 28,475 × 1.10 tax. The USD is pre-tax. |
| goBILDA 5-turn 25-3 Speed | Not verifiable (gobilda.com blocked). 10.8 kgf·cm → 1.0591 N·m is exact. |

| codex_servo_prices (38; 2,8,11,17,19) | Result |
|---|---|
| DYNAMIXEL XH430-V350-R | Verified $413.89, 3.3 N·m @ 24 V, 0.7 A, 31 rpm (emanual + snippet). |
| DYNAMIXEL-Y YM070-210-R051-RH | **Flag `rated_torque_dropped`**. Verified $2,748.39, 790 g, 51:1. The e-manual publishes **8.2 N·m rated**, a catalogue value rather than an estimate, but the record omits it and stores only 16.3 as T_stall. |
| AX-12A, RX-64, MX-106T (2.0) | Not verifiable (robotis.us blocked). The store-vs-manual stall conflict (0.2 vs 1.5) is kept. RX-64 is discontinued with no price, which is correct. |

| codex_trade_shows (21; 1,4,5,8,9) | Result |
|---|---|
| Liangzhi LZ4605N | **Flag `column_inconsistent`**. Ke 1.54 V/krpm at 48 V and 5:1 implies about 6,200 rpm output, against the listed 220 rpm no-load. 0.4 N·m rated at 4.5 A implies a motor Kt of 0.018. 30 W rated is about 4× T×ω. This looks like a column slip (lz-bot.com blocked). |
| LZ5736N, LZ807.75N, LZ12028CH, Rh08 51:1 | Not verifiable (blocked; no search hit). Internally consistent: P_rated ≈ T×ω, 1.8–2.5 g/cm³. |

| configured_joint_offers (118; 5,16,22,112,114) | Result |
|---|---|
| Honpine TCHL-17 | Partial: rated 29 N·m and start/stop 67 at 101:1 appear in a Honpine catalogue snippet (DirectIndustry). T_peak 136 is the momentary value, and 67 is kept in specs_extra. The $1,394.90 price is not verifiable. |
| Honpine TCHL-25 brake+sensor | Not verifiable. Plausible: 2.1 kg, 83/351 N·m. |
| Honpine HPJM-RE30-40-PRO-101 | **Flag `rated_torque_disagrees`** (low confidence). A search snippet gives 2.4 rated / 4.8 start-stop at 101:1 for an HPJM sheet, but the record says 2.8 / 4.8. Price arithmetic is exact: 1,121.90 + 372.40 tariff = 1,494.30, and the 100-unit tier is $1,399.15. |
| Tianlian TSJA14-50, TSJA14-100 | Not verifiable (cdn.shopify blocked). The 400 g flange mass matches the .md. The start/stop peak basis is flagged. |

| leads_catalogs (93; 5,16,22,34,39) | Result |
|---|---|
| ZBDynamiX ZHA-R102-161-FBN-I | Not verifiable directly. 147/350 N·m at 161:1 is **identical** to MOFLON KCEHM-R102-161 (2.0 kg, L73). This is a likely rebadge, so a curator should check for double-counting. |
| ZBDynamiX ZHA-R110-100-FBT-EC-I; Feetech SM-40BL-C001 | Not verifiable. Plausible. |
| JUXIE CE-RB-R68-101-FBT-I | Not verifiable. The RobotShop R68 page did not show up in search; the R48 ($349) and R120 ($1,699) pages bracket $1,080. Density is 3.84 g/cm³, high for a strain-wave joint. |
| EYOU PHU25H-110-F 80:1 | Internally correct. The L, ratio-header and $590 wrong-variant conflicts are flagged and not resolved. |

| mass_queue (249; 11,32,44,225,229) | Result |
|---|---|
| HD LLC FLA-17A-100 (FB) | **Flag `staging_source_url`**. The only source is `staging.harmonicdrive.net`, a pre-production host. Re-cite to the production page. The 940 g mass is plausible. |
| SensoJoint 3008, 6010; MICBOT JW106P | Specs_extra only. The mass and peak conflicts (400 vs 600 N·m) are kept with their basis. Not verifiable (no fetch). |
| Honpine HAT25 $1,870 | Not verifiable. The record correctly refuses to apply the frame price to unspecified ratios. |

| named_cn_market (102; 5,16,22,34,39) | Result |
|---|---|
| CoDroid CoDrive SA17, SA25, SA40 | Not verifiable (no search hit). The ratios fit strain-wave gears. Rated ≤ peak holds. The multi-housing scope is flagged. SA17 P_rated 183 W vs T×ω 112 W is a basis note, not an error. |
| Atarrobot RE-00, RE-05 | Not verifiable. RE-05 has MOQ 1 with no price, and the range-only marketplace card is kept in flags. This matches the .md. |

| procurement (49; 2,8,11,17,19) | Result |
|---|---|
| Nabtesco AF017N126-P11-BB-S0 | **Flag `price_tax_basis_inconsistent`**. price_usd includes JP consumption tax and uses Banca d'Italia FX (161.36). servo_catalogs uses pre-tax JPY and BoJ (160.845). Pick one basis. |
| ZBDynamiX ZMA-PGB-19.2-10-42.1; Leaderdrive KAH-14C; SigGear SG-6010HB; Honpine HAS14 | Not verifiable. All match procurement.md: MOQ 2, the 10-pc ¥11,000 condition, the damping-label basis, and both brake masses. |

| registry_and_catalogs 12-02 (1,421; 91,257,358,555,635) | Result |
|---|---|
| SteadyWin GIM8115-36 | Verified $185, backorder (roboticscenter.ai snippet). |
| Spinea DSM 095-095 24 VDC | **Flag `kt_equals_r`**. Kt_motor 0.052 N·m/A equals R_ohm 0.052 Ω, so a column slip is possible. 85 N·m rated is verified (2017 launch article). That article gives 24 V/**29 A**; the record has **27 A**. Both are recorded. |
| Leadshine HJ2T-70 51:1, Laifual L60I 51:1, Techsoft MJB17 100:1 | Not verifiable (GitHub/maker PDFs). The audit flags (Kt ratio 0.987, alias candidates) are correct. MJB17 lists the same source URL twice. |
