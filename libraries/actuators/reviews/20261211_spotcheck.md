# Spot-check 2026-12-11 (Claude 04:00 review)

No Gemini or ChatGPT drop landed tonight (Gemini: no branch; ChatGPT: runner rc=1), so only Claude's own three drops were checked, against the source files the subagents read (inspection by the orchestrator, not a blind re-read).

| drop | checked | result |
|---|---|---|
| claude_n_manual-mirror_20261211 | RobStride RS03 Kt basis + R basis; eRob70HV4-50/-80/-100 J_rotor; eRob110HV6 brake < no-brake oddity | 5/5 confirmed: RS manual prints "线电阻 Line Resistance" and "N.m/Arms"; ZeroErr xlsx 47767 g·mm² = 4.7767e-5 kg·m²; 110HV6 brake 316600 vs no-brake 717286 g·mm² printed as flagged |
| claude_n_manual-cnjoints_20261211 | SEmotor I_basis=rms; SETZ90-1FB and SETZ150-5CA rows | 2 confirmed (table headers print Arms; rows present); Motorevo KT not text-extractable (image), not re-checked |
| claude_n_aliexpress-servo_20261211 | — | not re-read: numbers come from search snippets (`secondary_source:search_snippet`), hosts blocked from this container |

Flags raised tonight (never fixed silently):
- **Builder change:** `build_actuators.merge` now lets a stated `Kt_basis`/`R_basis` replace `unknown` (recorded in `filled_by`) and flags two differing stated bases as `conflict:`. Effect: Km rows 237 → 259 (8 RobStride from tonight's manual; 14 Harmonic Drive FHA and MyActuator rows whose stated basis from earlier drops had been masked by an `unknown`).
- **Newly visible disagreement:** 87 rows carry `conflict:R_basis` (phase vs line-line) between drops: LKMTECH 33, DAMIAO 26, MyActuator 9, CubeMars 5, HexFellow 1. Km on these differs by √2 depending on which is right; the first-filed basis stands until a maker sheet settles it.
- CubeMars rotor inertias from the CubeMars catalogue disagree with catalog rows (AKE60-8 32 vs 647 g·cm²; AKE80-8 143 vs 1472; AK70-9 450 vs 866), filed as conflicts.
- SEmotor SETZ90-1FB length: catalog 72 mm vs sheet 42 mm.
- Sunsoar (Sinofaraday) RJM rows match SEmotor SETZ by suffix and numbers (likely white label); the mirror's "RJM" PDF is Tsino Dynatron, a different maker. Not merged.
