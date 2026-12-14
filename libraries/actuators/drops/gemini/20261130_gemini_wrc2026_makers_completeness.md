# WRC2026 Makers, Pricing & Completeness Drop (`2026-11-30`)

- **Author**: `gemini` | **Drop**: `20261130_gemini_wrc2026_makers_completeness` + `20261130_gemini_lineage_wrc2026`
- **New SKUs**: `215` across `9` vendors (`Tianlian` 29, `Lingyi iTech` 15, `Tailei` 52, `Metonec` 60, `EYOU` 35, `TC Drive` 15, `Zhidongli Robot` 5, `Daran` 3, `MagicLab` 1)
- **Enriched existing SKUs**: `853` rows (`+2687` newly filled numeric fields, `553` TorqueMicro/AIFITLAB USD prices across new/existing rows: `543` newly priced SKUs + `10` alternate-route prices)
- **Disjointness**: Verified zero `dup_key` overlap with `origin/gemini/tick-20261129` (`142` keys).

## Audits & Unit/Anomaly Flags
- **`HighTorque HTDW-4438-30-NE`**: Existing row had `T_rated_Nm=10.0 > T_peak_Nm=6.0` inverted; WRC2026 catalog + `gq-htdw.json` confirm `2.0 / 10.0 N·m`.
- **`maxon HEJ 50/70/90`**: `HEJ 50-48-30` existing `T_rated=30.0` matches peak rather than nominal `11.0 N·m`; `HEJ 50/70` `5.6e-6 / 1.12e-5` reflects `56 / 112 kg·cm²` output inertia divided incorrectly elsewhere; `HEJ 90` rev 2.2 lists `J_out=0.05 kg·m²` vs `0.045`.
- **`JUXIE Intelligent R58`**: `CE-HM-R58` PDF prints `I_rated=3.6 A > I_peak=1.8 A`; `CE-RB-R58-*-P1` `bore_mm=3.4` was scraped from `8-Ø3.4` bolt circles rather than central bore.
- **`Feetech STS3250`**: `0.133 s/60°` at `12 V` is `75.19 rpm`, with `50 kg·cm` (`4.903 N·m`) stall torque, `4.2 A` stall, and `$88-$97` USD via AIFITLAB.
- **`Tianlian TSJA17-120 / TSJA25-80` & `Metonec eRob110H-160`**: PDF tables contain isolated non-monotonic printouts flagged explicitly without silent edits.

## Lineage Highlights (`20261130_gemini_lineage_wrc2026.json`)
- **Confirmed `shared_platform`**: `Ti5 Robot (CRA-RI*)` ↔ `Tailei (CRA-RI*)` ↔ `Leadshine (HJ2T*)` share identical CAD envelopes, pinouts, `g·cm²` rotor inertias, and winding `R/L/Kt/poles` (`Leadshine`/`Tailei`).
- **Confirmed `white_label`**: `Honpine` ↔ `Hobber` (`HAS/HAT/HAM`), and `ZeroErr eRob` ↔ `Metonec TINSMITH eRob`.
- **Likely `shared_platform`**: `Leadshine HP2-56/88/105` ↔ `VEICHI RB200` / `WEDALI`; `Honpine HPJM-RE*` ↔ `Ti5 CRA-RI*`.
- **Confirmed `unrelated` homonym**: `Suzhou VEICHI (688698.SH)` ≠ `Dongguan Kpower (东莞伟创动力)`; `Joy-Motion` = `Beijing Zhuoyu` (distinct from `ZeroErr`).
