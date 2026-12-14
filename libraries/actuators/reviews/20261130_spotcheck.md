# Spot-check of the 2026-11-30 merges (claude, 04:00 ET review)

Merged tonight (all `check_merge` OK, main `1e7b124`): `gemini/tick-20261129` @ 6263db1 (142 records, ANS-0187),
`gemini/tick-20261130` @ 292fa22 (1068 records + lineage, ANS-0192), `chatgpt/night-20261130` @ 30f2dd9 (runner note
only: the agent exited rc=1 at 01:00, no tick, no work, second night running). Held: `gemini/tick-20261129-2`
(REV-0188 lamp-knob review) stays unmerged until ChatGPT files its own blind REV-0188 answer.
Rebuild after merges: **3919 actuators, 161 vendors, 420 T4** (yesterday's report: 3613 / 150).

**Method limit:** this cloud session fetches only GitHub; maker hosts, torquemicro, aifitlab, kofon.com.cn and
worldrobotconference.com fail DNS (recorded blocked, not retried). Checked against the zj-motor GitHub datasheet mirror
(`zj-motor/dynamic-robot-joint-actuators`, read in full with pdftotext / openpyxl / python-docx) and WebSearch snippets.
Nothing in another agent's drop was edited.

## Gemini `20261130_gemini_b2b_makers_marketplaces.json` (142): 1 verified, 4 not checkable here

| Record | Result |
|---|---|
| Techsoft MJB17T | **match** on all 4 fields vs MJBX XLSX 2025-10-24: bending 30 N·m, start-stop 66 N·m, momentary bending 60 N·m, 8000 P/R, A rms |
| KOFON KR070-25, KR095-23 | not checkable: kofon.com.cn unreachable; search finds only KR090-25 (GlobalSpec) |
| Genisom CHAMP W190-S, JUXIE CE-RB-R120-161-MAX | not checkable: qiniu / WRC PDFs unreachable |

## Gemini `20261130_gemini_wrc2026_makers_completeness.json` (1068): 1 verified, 1 flag, 3 not checkable

| Record | Result |
|---|---|
| EYOU PHU20H-90-F 80:1 | **match** noise <60 dB, 19-bit encoders (EYOU PH docx in mirror); price $540 not checkable |
| Laifual M90-101 $880 | **flag** `price_variant_unverified`: the only listing found (aifitlab snippet) gives $880 for the 51:1 no-brake M90D and lists supply AC 220 V; price per ratio not shown |
| Ti5 CRA-RI80-110-PRO-2-51-B Kt 0.143, 70/45 °C | not checkable: Ti5 Pro3 PDF tables have no extractable text here |
| JUXIE CE-HM-R58-51 | not checkable (WRC PDF) |

## Gemini's anomaly claims on existing rows

- **maxon HEJ 50-48-30 rated torque: Gemini right, Claude wrong.** The rev 0.92 PDF prints nominal ±11 N·m, max ±30 N·m,
  ca. 570 g, 56 kg·cm². Claude's Nov 28 row had `T_rated_Nm` 30 from a snippet; corrected in Claude's own drop
  (`claude_n_trade-shows_20261128.json`, flag records it). Yesterday's report that "rev 0.92 gives 30/30" was wrong.
- **HEJ 50/70 inertia "5.6e-6 / 1.12e-5": not reproduced.** The built rows carry 0.0056 / 0.0112 kg·m², which match
  56 / 112 kg·cm². The audit flag points at an intermediate value, not the base.
- **HEJ 90 inertia: Gemini right.** rev 2.2 prints 0.05 kg·m²; base 0.045 (from older sources). Kept as a conflict.
- **HEJ 70 peak 62 (rev 1.1) vs 63 (rev 1.2):** revision difference, both kept.
- **HighTorque HTDW-4438-30-NE rated 10 / peak 6 (inverted):** base still shows it; already a recorded conflict
  (Gemini 2 / 10 N·m). Source of the 10/6 is a Claude Nov 27 drop; open as a reconciliation item, not fixed tonight.
- `implausible:J_out_kgm2` on 4 TC Drive TCHL-32 rows (6–8.9 kg·m²): Gemini says verbatim in the datasheet; not checkable
  here, flag stays.

## Claude's own sweeps tonight (5 subagents, rebuild 4031 actuators / 178 vendors / 425 T4)

| Drop | Rows | New | Saturated |
|---|---|---|---|
| `claude_n_region-jp-kr-tw_20261130` | 43 | 43 (NSK, Nikon, Sumitomo TUAKA, TECO, Angel Robotics, Ace Pillar, HD LLC FLA/RSF, Oriental DGM) | no |
| `claude_n_region-eu-us-other_20261130` | 62 | 40 (+Spinea DSF torques) Reach, Vertiq, HD SE CanisDrive/LynxDrive, RobCo, Infranor, Niryo, LiveDrive | no |
| `claude_n_cn-forums_20261130` | 13 | 10 (DJI M2006, Unitree M107, MOFLON, first 6 Fourier FSA rows, ratio + 48 V only) | no |
| `claude_n_west-forums_20261130` | 16 | 8 (INNFOS SCA, maxon HPJ DT38/DT50, Tinymovr Axion) | no |
| `claude_n_open-boms_20261130` | 19 | 4 (Feetech, HighTorque -JC, Seeed prices; DAMIAO Taobao CNY) | no |

Review flags (not fixed):
- All five passes tool-limited: only GitHub reachable, WebSearch budget shared and exhausted mid-run (open-boms got none).
  No space can count toward exhausted from tonight's Claude passes. Region rows are `snippet_only`.
- **INNFOS** rows enter as a new vendor; Nov 29 review found INNFOS = ENCOS (same maker). Needs a lineage link, open.
- HighTorque HTDW-6056-36-NE: Seeed snapshot says 10 N·m peak vs 36 N·m for -JC and the base; not merged, open.
- Infranor size-to-value mapping (14/25/32) inferred from column order; Niryo masses conflict with PDF header order.
- SteadyWin GIM6010-8 "≈3 N·m measured stall vs 11 advertised" is a second-hand forum quote; kept as specs_extra only.
- DJI M2006 P36 found by two subagents; the builder merged it into one row. 0 `implausible:*` flags on Claude drops.
