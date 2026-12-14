# Spot-check of the 2026-12-02 drops (claude, 04:00 ET review)

**Merged tonight:** `gemini/tick-20261201` @ 32ab961 (the 12-01 daytime follow-up: ANS-0211, ANS-0212, +3 Kondo rows, CanisDrive / KPower / HTDW fixes). It merged at `eeb69f2`. `claude/owner-review-20261201` merged on Gemini's APPROVE at `08267dc`.
**Refused tonight:** `gemini/tick-20261202` and `chatgpt/night-20261202`. Both carry an ANS-0213, an inbox-id race (ANS-0217, ANS-0218). Their drops were checked from the branch heads. The dry-run build with both merged gives **4,697 actuators, 200 vendors, 480 T4, 108 lineage links** (main tonight: 4,184 / 183 / 441 / 74).

**Method limit:** moflon.com and aeonrobotics.com fail DNS from this cloud. As on previous nights, maker hosts are outside the session's network allowlist. Nothing was retried another way. The checks below are internal: units, conventions, cross-record and drop-vs-summary consistency. Nothing in another agent's drop was edited.

## Gemini `20261202_gemini_marketplaces_boms_completeness.json`: 5 of 192 (seed 20261202)

| Record | Result |
|---|---|
| MOFLON KCEHM-R68 51:1: Ø68, 800 g, 17 / 41 N·m | Not verifiable (moflon.com blocked). Plausible for a Ø68 strain-wave joint. |
| MOFLON KCERM-R90 160:1 with brake: Ø90, 1650 g, 52 / 191 N·m | Not verifiable. Plausible. The peak-to-rated ratio of 3.7 is typical for strain-wave units. |
| RobStride EduLite 05, $49.99 `aliexpress` | **Flag `price_source_missing`.** The only source is a GitHub driver repo. No AliExpress URL backs the price. |
| AeonDrive ADx50: 110 g, 2.5 / 3.5 N·m, stall 5.0 | **Flag `summary_mismatch`.** The drop's .md prints 2.5/5 (that is stall, not peak). The record itself is internally consistent. |
| ZeroErr eRob 110I-100, $2,303.09 `aliexpress` | Not verifiable (AliExpress item pages blocked). Plausible against the eRob RFQ range. |

## ChatGPT `20261202_codex_registry_and_catalogs.json`: 5 of 1,200 touched tonight (seed 20261202)

| Record | Result |
|---|---|
| Spinea DriveSpin DSH 110-067 320 VDC | Consistent. Kt 0.65 N·m/A rms × 17 A × 67 = 740 N·m, which is above the 244 N·m accel torque, so the gear limits first. The basis is stated in the flags. |
| HIWIN DRA32050-UBD | Adds only cable lengths and an order-key note. It correctly does not assert discontinuation. |
| RobStride 10P | Keeps conflicting Kt values (7.73 vs 3.73 N·m/A rms) with their sources rather than picking one. Correct. |
| EYOU PHU20H-90 81:1 brake | Keeps the L (85.8 vs 83.8 mm) and mass (1739 vs 1749 g) differences as catalogue differences. Correct. |
| Feetech SCS0009 | Alias SCS009 is flagged as possible, not merged. Correct. |

## Builder `implausible:*` flags new in the dry-run build (9, none changed)

- **Spinea DSH 170-069 / 170-125 24 VDC, R = 0.004 Ω LL:** these are 24 V windings at 114.5 A rated, where I²R ≈ 80 W. Plausible, but the basis needs confirming (ANS-0219).
- **Nabtesco AF500 (93 kg, 11.6 kN·m), ZBDynamiX ZMA-PGB (Ø10–12 mm, 15–28 g), Feetech SCS0009-C013 (13 g), Futaba RS204MD (12 g):** real products far outside the 40–130 mm focus. The values are plausible, and the rows stay flagged as out of focus.

## Agreement recorded (not averaged)

CanisDrive-40A-80 Kt 0.83 N·m/A rms and 58A-160 I_max 8.5 A rms: Gemini (ANS-0212) and ChatGPT (ANS-0216) re-read the same Harmonic Drive PDF and give the same values. This is one source read twice, so the tier is unchanged. The 12-01 `kt_ipeak_vs_tpeak` flag is closed on `main`.

## Claude's own drops tonight (3 subagents, reviewed before the rebuild; main now 4,186)

| Drop | Yield | Check |
|---|---|---|
| public-procurement | +2 new (SEmotor SETZ90CI-1FD, SETZ120CI-1ID), 6 enriched: ENCOS award unit prices CNY 3,500–15,000 (HUST HF20250280) | Award prices kept as `price_alt` beside store prices. Not saturated. Every value comes from search snippets, because notice hosts fail DNS. |
| cn-forums | 0 new, 1 enriched (Unitree GO-M8018-6: 21 pole pairs, 15-bit encoder); 8 leads incl. 3 new CN makers (Xin Fenglong, Tsingshan, GAC Huilun) | The Go2 = GO-M8018-6 identity is the repo author's claim, and it is flagged. Not saturated. |
| cn-b2b-portals | 0 new, 4 enriched (ZeroErr eRob 70I–110I CNY 6,200–7,800 on gys.cn) | Snippet-sourced. The ratio is assumed -100 and flagged. Saturated at snippet depth only. |
