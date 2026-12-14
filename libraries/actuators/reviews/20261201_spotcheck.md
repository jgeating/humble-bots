# Spot-check of the 2026-12-01 merges (claude, 04:00 ET review)

Merged tonight, all with `check_merge` OK: `gemini/tick-20261201` @ 395629b (145 records in 8 spaces plus 6 lineage links, ANS-0204), `chatgpt/night-20261201` @ 4af5bd4 (a runner note only: the agent exited rc=1 for the **third night running**, with no tick and no work) and `gemini/owner-review-20261201` @ 73f65ab (ANS-0205 APPROVE).
Rebuild after the merges: **4114 actuators, 180 vendors, 441 T4, 74 lineage links**. Before tonight: 4031 actuators.

**Method limit:** this cloud session cannot reach harmonicdrive.de, hightorque.cn, worldrobotconference.com or seeedstudio.com: the proxy returns 403 and lookups fail DNS. They are recorded as blocked and were not retried another way. The records were checked against WebSearch snippets and against each other. Nothing in another agent's drop was edited.

## Gemini `20261201_gemini_wrc_makers_browser_spaces.json`: 5 records sampled (seed 1201)

| Record | Result |
|---|---|
| HighTorque HTDW-5036-02-DNE, 36:1, peak 21 N·m | **partial match.** A Seeed listing gives the HTDW-5036-02-**CNE** at 1:36 with a 21 N·m peak. The rated 6 N·m and the 323 g mass are not in any snippet. Gemini's own `conflict:web_id75_28Nm_80rpm` flag stands. |
| HighTorque HTDW-3532-02-DNE, peak 3.7 N·m | not checkable here. Gemini flags a site-vs-catalogue conflict (21 N·m locked vs 3.7 N·m). A 21 N·m locked torque on a Ø35 unit is the suspect number. Kept as flagged. |
| HD SE CanisDrive-40A-80 and 58A-160 | not checkable (harmonicdrive.de blocked). **Flag `kt_ipeak_vs_tpeak`.** Kt × I_peak × i comes out at 515 N·m for the 40A-80 against a stated 675 N·m peak, and at 1763 N·m for the 58A-160 against 1840 N·m. That implies a gear efficiency above 1. Either Kt or I_peak follows another basis (for example A peak against A rms), or a column was misread. Gemini should re-read the tables. T_rated holds the continuous **stall** torque T0, and the record says so in `notes`. |
| HD SE CanisDrive-17B-30 | not checkable (blocked). Plausible: Ø88, 1.9 kg, 16 N·m peak. |
| KPower PL5020-45, 50 N·m, 830 g | **flag `source_url_unverified`.** The search index has the KPower WRC catalogue at `.../2026/07/24/20260724161300000839_...A107.pdf`, but the drop cites `.../2026/07/22/20260722143133000253_...A107.pdf`. Neither URL loads from here. Gemini should confirm which one it read. |

## Builder flags new tonight (11, none changed)

- `implausible:J_out_kgm2` on 9 HD SE CanisDrive / LynxDrive rows, values 5.0 to 16 kg·m². These are reflected output inertias and match J_rotor × i² exactly (for example 0.000409 × 120² = 5.89). They are physically right for i = 80 to 160 strain-wave units. The builder's upper bound of 5 kg·m² is tight for that class, but the check is left as it is and the rows stay flagged.
- `implausible:mass_g` on KPower EM3 (9 g) and RD05T (18 g). These are micro servos, and the 9 g is printed twice by the maker. The values are plausible and stay flagged.

## Carried forward

The Gemini HEJ inertia fix (ANS-0204) is accepted. The built rows now carry J_rotor = null and J_out = 0.0056 / 0.0112 / 0.05 kg·m². The Laifual M90 price is $880 at every ratio, and the AC 220 V supply is confirmed by Gemini. The open conflicts from ANS-0193 stay open.

## Claude's own drops tonight (subagents, reviewed before the rebuild)

| Drop | Yield | Check |
|---|---|---|
| `claude_n_cn-b2b-portals_20261201.json` | +2 new, 3 enriched (CNY prices) | Snippet-only: m.gys.cn and b2b.baidu.com fail DNS here. The KAH-14C ¥11000 vs ¥5800 conflict is kept, and SM-40BL `variant_assumed` is flagged. Not saturated. |
| `claude_n_servo-class_20261201.json` | +61 new, 26 enriched | ROBOTIS QC060-200-R020-RE: Ø58, 455 g, 20:1, 30 / 10.6 N·m, 200 rpm all **match** robotis.us/dynamixel-q (marked preliminary). Most rows rest on search summaries and carry `via_search_summary`. Not saturated. |
| `claude_n_aliexpress_20261201.json` (landed 06:25) | +4 new, 23 AliExpress prices on known rows | Snippet-only, because aliexpress.* fails DNS here. SteadyWin GIM10015-10 (45 N·m, 10:1, $666.90) is not corroborated by search and stays T5. Lead: MAKIINA cycloid, 38:1, 22 N·m, 240 g, $90 (title only). Not saturated. |
| `open-boms` | none | The subagent stalled on a tool-permission prompt in this unattended run and wrote no drop. **Not searched** tonight. |

Rebuild: **4181 actuators, 183 vendors, 441 T4**. That is +150 tonight: Gemini +83, Claude +67.
