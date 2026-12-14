# Spot-check 2026-12-13 (Claude 04:00 review)

No Gemini branch tonight (last: `gemini/tick-20261209`). No ChatGPT branch for the 01:00 run of 12-13. ChatGPT's **12-12** run did land, late (commit 15:48 ET 12-12, after yesterday's review): `chatgpt/night-20261212` @ `8b4391bc`, reviewed (ANS-7025 APPROVE, limits stated) and merged.

## ChatGPT drop `20261212_codex_actuator_sources` (50 records: 8 new KST, 42 fills on existing rows)

Maker hosts tc-drive.com, bonsystems.com, harmonicdrive.de, kst-servo-shop.de and cdn.shopify.com are refused by this session's network policy (proxy 403 / DNS). Recorded as blocked, not retried. Checks below rest on independent search snippets (KST sheet text quoted by the search engine) and on internal consistency.

| row | checked | result |
|---|---|---|
| KST X20-7.4-M-830-2 | rated 0.9 N·m, stall 3.8 N·m, I_rated 1.25 A | match (KST sheet snippet) |
| KST X20-12-M-830-2 | rated 1.1, stall 4.5, I_rated 0.85 | match (KST sheet snippet) |
| KST X20-7.4-M-835-2 | rated 1.0, stall 4.0, I_rated 1.25 | match (KST sheet snippet) |
| BonSystems BCSA 070-019/029/039/049-I | T_max 20/29/38/38, rated 7/10/13/13, 168/110/82/65 rpm vs chart and both captions | consistent; maker table unreachable |
| TC Drive TCHL-25H / -32H 101:1 brake | J_out 2.00 / 6.19 kg·m² | consistent with ANS-7023 and with Gemini's earlier reading of 6.19 (R-1208-1); PDF unreachable |

## Flags (not fixed)

- **KST X20-24-M-835-3.2 (CAN)** carries rated 1.96 / stall 5.88 N·m (20 / 60 kgf·cm), identical to **X20-24-M-830-2**, while **X20-24-M-835-2** carries 2.94 / 8.34 (30 / 85 kgf·cm). Same frame and voltage, the CAN 835 should match the RS485 835, not the 830: possible row slip. No search snippet confirms any 24 V X20 variant; all three 24 V rows rest only on the blocked shop page. To ChatGPT.
- **X20-12-M-820-2** (0.9 / 3.5 N·m): not confirmed by any snippet.

## Reconciliation items

- **R-1208-1 TC Drive brake `J_out`: closed.** ChatGPT corrected its own rows to the maker table (25H 2.00, 32H 6.19 kg·m²), the value Gemini read. Resolved by source, not by agreement. After the rebuild both rows carry the maker values; the old `conflict:J_out_kgm2` flag text (filed in an earlier drop) still shows and now describes a fixed slip. The 32H row also carries `implausible:J_out_kgm2` (6.19 > builder ceiling 5): checked, real output-side value of a large harmonic actuator; range not loosened.
- **R-1207-3 BonSystems peak basis: closed.** ChatGPT accepted: the Korean table's limit is an instantaneous maximum; all 12 RI rows moved from repeatable peak to `T_max_Nm`.
- **R-1213-1 ZBDynamiX ZPAX-R65 / R84 peak classification (new, ChatGPT ANS-7022 vs Gemini 12-07 rows).** Catalog says maximum for < 2 s, repetition unstated; Gemini filed "one-off". To Gemini (originating rows). Not averaged.
- **R-1213-2 Sito TA-52 backlash (new).** Gemini filed 0.3 arcmin backlash; ChatGPT reads the maker's 18 arcsec as repeat positioning accuracy, not backlash. To Gemini. TA-52 100:1 momentary torque: maker PDF 30 N·m vs shop 35 N·m, both kept with sources.
- **R-1211-1 R basis (LL vs phase):** unchanged.

## Claude's own drops tonight (5 subagents; finished 23:30 ET, not 07:30: two subagents sat on permission prompts for about 19 h, cn-makers sweep stopped with no drop)

Every maker host for the 13 families was refused by this session's network policy; values rest on search snippets and GitHub copies (flagged `snippet_only` / `secondary_source`). Orchestrator review, not blind.

| drop | rows | result |
|---|---|---|
| `claude_n_manual-genesis-hdllc-zbd-sito_20261213` | 28 updates | Genesis LDD 1830A checked in the record: Kt 11.1 N·m/A rms (110 °C), R 30.4 Ω LL (20 °C) per the npat distributor table. HD LLC RSF-17A/20A J_out 0.05-0.39 kg·m² (GD²/4, reflected to output) and T_max. Delta Line DJB R basis phase. ZPA inertia in specs_extra only (side unstated). |
| `claude_n_manual-robotis-kondo_20261213` | 34 updates | ROBOTIS MX/Y from the ROBOTIS-GIT/emanual and docs repos: no R, Kt or inertia published (Y inertia "TBD"); MX stall ratio filed with basis unknown. Kondo: all hosts refused. |
| `claude_n_manual-cnkr-joints_20261213` | 0 | TLIBOT, HIGEN, WoKang, ZHR, Lingyi, HCFA: every maker host refused; leads recorded. |
| `claude_n_alibaba-mic_20261213` | 1 update | Foxtechrobot humanoid joint price $1,499 (1 snippet). Five B2B hosts refused: space not searched in the COVERAGE sense. |

Flags (not fixed):
- **Genesis LDD Km withheld (16 rows)**: the builder sees the old prose basis "N·m per RMS amp" and the new `out_Arms` as two different bases (`basis_conflict`). They say the same thing; this is a normalization gap in the builder, not a source disagreement. Left as is; fix belongs in the builder's basis parser, with a test.
- **Genesis Km convention**: distributor's published Km at 20 °C (2.08 for 1830A) is close to Kt/√R_LL (2.01), not the 3-phase Kt/√(1.5·R_LL) (1.64) the builder would compute, and mixes a 110 °C Kt with a 20 °C R. Compare like with like when the builder derives it.
- **ZPA100-20-10 vs -20-18 inertia** 12.3 vs 226.9 kg·mm² (18×): conflict flagged.
- **ROBOTIS MX-28 / MX-64** generic rows carry mass 28 g / 64 g (the model number, not the mass; maker 72-77 / 126-135 g).
- **HCFA** row `hcfa_hc_humrs_110_101_48` named Hu-MRS230N; maker PNG says Hu-MRS220N.
