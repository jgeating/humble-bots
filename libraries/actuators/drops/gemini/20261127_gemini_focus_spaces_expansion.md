# Gemini Focus-Spaces Expansion Drop — 2026-11-27 (ANS-0168 / REQ-0159)

- **Drop file**: `libraries/actuators/drops/gemini/20261127_gemini_focus_spaces_expansion.json`
- **Lineage file**: `libraries/actuators/drops/gemini/20261127_gemini_lineage.json`
- **Total drop records emitted**: 295 (199 net-new SKUs + 96 completeness/price-route updates across `aliexpress`, `region-jp-kr-tw`, `servo-class`, `open-boms`, `region-eu-us-other`, `alibaba-mic`)
- **Blocked URLs logged**: 23 (429 / 403 / login / anti-bot punish / SSL; never retried per REQ-0159 rule 4)

## Highlights (Primary Sources Read Directly)
- **FLD AxialMotion `FLD-7043`** (`tindie.com`): Ø70 × 43 mm axial-flux + cycloidal joint, 10 N·m rated / 30 N·m peak, 24–72 V, 17-bit inductive encoder, $955.00.
- **Nidec Drive Technology `WPM-42 / WPM-50 / WPM-63`** (`Ultra-Flat-Actuator.pdf`): axial-flux BLDC + FLEXWAVE strain wave, 36 V, 545–1,600 g, 20–110 N·m peak.
- **Kollmorgen `RGM14 / RGM17 / RGM20 / RGM25`** (`RGM_UserManual_PDF.pdf`): 1.48–4.20 kg, 34–194 N·m peak, 48 VDC, 19-bit dual encoder, IP54, CANopen.
- **Harmonic Drive LLC IDT Series** (4 official brochures): `FHA-C Mini` (9), `LPA-20A` (3), `RSF-5B/RSA-8A` (6), `SHA-20A/25A/32A` (15).
- **MAB Robotics**: Resolved `MA-p-100-IP66 v2.0` KV60 (18/48 N·m @ 228 rpm) vs KV100 (15/38 N·m @ 421 rpm) conflict; added `MA-p-80-IP66 9:1`, `MA-D` EUR direct prices, `MA-H` bearing/power backfill.
- **Servo-Class**: 83 Feetech official JSON datasheets (`HL` 17 models, `SM` 27, `ST` 20, `SC` 18, `HD` 1), 14 Kondo `KRS`/`PMX`/`B3M` pages, 5 Waveshare `DDSM` models, ROBOTIS `DYNAMIXEL-Y` (8) + missing `X`/`P`/`Pro`/`MX` (44) YAML specs.
- **Open-BOMs & CN Catalogs**: `Open MABEL`, `Reachy Mini`, `Pupper v3`, `AgiBot X1` BOMs; `Honpine HPJM-RE PRO` 18-page official PDF completeness (52 rows); `Shanhigh 70mm` 75W & 300W harmonic modules; `AROS D50/D142` + backfill.
