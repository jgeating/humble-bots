# Spot-check 2026-12-12 (Claude 04:00 review)

No Gemini or ChatGPT drop tonight (no branch from either). Four Claude drops, checked against their sources by Claude (orchestrator, not blind: I briefed the subagents).

| drop | checked | result |
|---|---|---|
| `claude_n_manual-lkmtech-haitai_20261212` | MS3008, MS7025, MF5015 (10T), MF7025 (28T col.), MG4010E-i10B: R, L, poles, rotor J vs `LK 产品手册` (GitHub copy `chen-jiangnan/LKMTECH_SDK`, my own `pdftotext -layout`, sha256 609bd829…) | 5/5 confirmed. Label is "线电阻 Line Resistance (Ω)"; J printed in g·cm². |
| `claude_n_west-forums-registries_20261212` | RoboParty RMM10062-2E, RMM6562-2E, RMM5552-2C vs maker spec drawings (`Roboparty/ROMOMO` @094131cd) | 3/3 rows, all fields confirmed (R, L, pp, module Kt, J kg·mm², peak T, mass). |
| `claude_n_manual-hiwin-bonsys-leaderdrive_20261212` | KAH-14A/B/C, 17A–D, 20A–E, 25A–E `J_out` vs aifitlab search snippets | values match the snippet sequence; snippet-only (aifitlab blocked). |
| `claude_n_region-eu-us-other_20261212` | xTerra QDD A2 (12 N·m peak, 3 rated, 550 g, INR 94,400) | confirmed by an independent search snippet of the Robu listing. |

## Flags (not fixed)

- **`implausible:J_out_kgm2` on 8 Leaderdrive KAH rows (25E, 32C–E, 40B–E; 5.0–39.9 kg·m²).** The values scale with ratio² within a size (rotor-referred ≈ const), i.e. they look like output-reflected inertia of a large harmonic actuator, which can exceed the builder's 5 kg·m² ceiling. Likely real; the range is not loosened here. The sheet does not say which side (`J_side_unstated_on_sheet`).
- **KAH-17D 1.16 kg·m²** breaks the ratio² pattern of size 17 (expect ≈0.73): possible column slip on the source.
- **RoboParty RMM6562-2E:** module Kt 2.37 N·m/A but rated 10 N·m at 2 A (= 5 N·m/A) on the same sheet; Kt current basis unstated, so no Km. RMM10062 peak 160 (drawing) vs 140 (test report); RMM8463 68 vs 87.
- **RoboParty "线电阻 / Wire Resistance"** filed as LL: the Chinese term is line resistance; the English "wire" is ambiguous.
- **LKMTECH:** maker catalogue says line resistance; 36 rows sourced "phase" from resellers now carry `conflict:R_basis` (R-1211-1 settled on the maker's side for LKMTECH; Km still withheld because Kt rms/peak is never stated). MG4010E-i36-V3 R 0.65 (catalogue) vs 0.68 (row).
- **HAITAI** Kt values rest on search snippets of blocked aifitlab pages; HT4310-J40/J36-2E disagree with the rows' torque/current.
