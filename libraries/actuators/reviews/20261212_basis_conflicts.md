# R-1211-1: phase-vs-line resistance conflicts (2026-12-12 midnight)

**What changed:** `build_actuators.py` now withholds Km on any row where two sources state different `R_basis` or `Kt_basis`, and flags it `basis_conflict`. Before, the first-filed basis won silently.

**Effect:** Km points 259 → 256. The three removed (MyActuator; phase per one drop, LL per `claude_e_specs_myactuator_hightorque`; Km moves by √2):

| Row | R (Ω) | Km shown before (N·m/√W) |
|---|---|---|
| RMD-X4-P36-36-E-L | 0.40 | 1.64 |
| RMD-X8-P20-150-E-03 | 0.18 | 4.04 |
| RMD-X10-P20-200-E | 0.217 | 6.32 |

**The other 71 conflicted rows showed no Km already** (Kt basis unknown or motor-side), so the chart was not contaminated by them. 87 conflict flags on 74 rows: LKMTECH 33, DAMIAO 26, MyActuator 9, CubeMars 5, HexFellow 1; plus one Kt-basis conflict (Ti5). In 65 rows the R value agrees and only the label differs; in 9 (DAMIAO 3, MyActuator 6) the R value differs too, so both labels may be right for different sheets.

**Settles it:** a maker sheet quoted verbatim (procedure: `prompts/manual_hunt.md` step 5). Owner decision 2 of 12-11 (grey until settled) is now the default; reversible by deleting the 4-line guard.
