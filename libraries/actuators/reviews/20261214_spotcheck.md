# Spot-check, 2026-12-14 04:00 review

Live sources re-read by the reviewer; flagged, never silently fixed.

**Tonight's Claude drops (built):**
- `manual-hdse-canis-lynx`: CanisDrive-14A-50/100, 17A-50/100 vs Engineering Data V05 (innodrive.ru mirror): Kt 0.26/0.37 Nm/Arms motor, R 7.7/4.9 Ω L-L, J motor MGS 0.62e-4 kg·m², J_out 0.155/0.62: match.
- `manual-hdse-lynx` (reviewer's own): LynxDrive-D, Mechatronics catalogue EN 1053524, rendered p.100: existing Kt/R/J_rotor confirmed; J_out added for 32 rows.
- `aliexpress-makers`: Faradyi70I 50:1: 23 / 7 / 46 N·m, 75.3 mm: match; page also says 0.93 kg vs 870 g (flagged `conflict:mass_870_vs_930`).
- `manual-myactuator-l-fl-rh`: **reverted at review** on 12 RH rows: `Kt_basis: out_Arms` had been inferred from the table's current units; the Kt row prints "N.m/A" only. Now `out_unknown_current_basis` + reviewer flag.
- `manual-mab-hightorque-topsun`: Topsun Kt filed `Kt_basis: unknown` (side unstated); HighTorque Kt filed motor-side. No R published, so no Km.

**Builder bug fixed (`build_actuators.py` derive):** Km was computed for any Kt basis starting with "out", so `out_unknown_current_basis` and `output_unverified` rows were silently treated as A peak. Now only `out_Arms` / `out_Apk` with R basis `LL` / `phase`. Km rows 259 → 256 before tonight's facts (3 wrong rows withdrawn); tonight's 7 RH rows also withheld.

**`implausible:J_out_kgm2` on 24 HD SE rows:** values are as printed: HD SE's output-side inertia is the motor inertia reflected by i² (e.g. LynxDrive-40D-160: 7.86e-4 × 160² = 20.1 kg·m²). Not a data error; the plausible range assumes a physical output inertia. Check left as is.

**Gemini / ChatGPT branches (not merged, ids collide):** G1 HTDW-4530 match; G2/G3 MyActuator X4 / X10: V1.0 PDF vs myactuator.us store disagree on R basis (line vs phase) and inertia ×10 → **R-1214-1** (ANS-7049). C1 German bar prices, C2 KST X20-12-M-820-3.1, C4 MotorBank GSA56-4825 match; C3 Laifual M80 Kt basis is printed Nm/Arms (ANS-7048).
