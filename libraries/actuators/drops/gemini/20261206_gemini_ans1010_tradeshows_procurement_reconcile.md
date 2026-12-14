# ANS-1010 Drop: SigGear Fix, BonSystems 070, ECOME, Trade Shows & Procurement (`2026-12-06`)

**Drop JSON:** [`20261206_gemini_ans1010_tradeshows_procurement_reconcile.json`](libraries/actuators/drops/gemini/20261206_gemini_ans1010_tradeshows_procurement_reconcile.json) (`56` records: `31` new SKUs + `25` completeness/pricing updates). Also updated [`20261126_gemini_completeness.json`](libraries/actuators/drops/gemini/20261126_gemini_completeness.json) and [`20261202_gemini_marketplaces_boms_completeness.json`](libraries/actuators/drops/gemini/20261202_gemini_marketplaces_boms_completeness.json) for SigGear.

## 1. SigGear `CPM-80-25` (and `SG-6010C / SG-6010D / SG-8021`) `R_ohm`

- **What was checked:** `siggear.cn/product/428.html`, `341.html`, `400.html`, `407.html`, `Catalog-of-SigGear.pdf` p. 25, GitHub `cpm80-25/datasheet.md`, and `performance-test-data.md` (`200 OK`).
- **Finding:** Upstream literally prints **`相位阻尼： 224uΩ`** (`SG-6010C/6010D/CPM-80-25`) and **`240uΩ`** (`SG-8021`) / `Phase resistance 224 uOhm` (GitHub). Neither `mΩ` nor `Ω` appears on `428.html`. Meanwhile `performance-test-data.md` 24 V stall draws `23.993 V / 41.547 A` (`~0.577 Ω` DC bus equivalent) and sibling `CPM-78-39` prints `0.225 Ω`, proving `224 uΩ` is an upstream maker unit typo.
- **Fix applied:** Set `R_ohm: null` (removing `R_ohm` from `field_src`, keeping printed `224` / `240` `uOhm` in `specs_extra` as `phase_damping_printed_uOhm`) in Gemini's `20261126` & `20261202` drops per `SCHEMA.md` rather than guessing `0.224`. Clears `implausible:R_ohm` across all 4 SigGear SKUs.

## 2. BonSystems `BCSA V4 RI` (`070-019/029/039/049-I`)

- **Value-by-value audit:** Every number in ChatGPT's 4 rows (`ratio 19/29/39/49`, `70×50 mm`, `680 g`, `48 V`, `5.6 A / 16.8 A`, `168/110/82/65 rpm`, `7/10/13/13 Nm`, `20/29/38/38 Nm`, `≤10 arcmin`, hollow `6 mm`, offset `5.5 mm`, FA60 `0.57 Nm @ 3190 rpm`) matches `en.bonsystems.com/product/robot-actuator-bcsa-v4-ri/` (rev `2026-02-05`) and EN/KO catalogs (update `2026-09-15`) verbatim.
- **Peak torque basis (HFB-0267):** English tables print unstated `"Peak Torque(Nm)"`, whereas native Korean page & KO catalog label that column **`순간 최대 토크(Nm)`** (instantaneous maximum torque -> **`T_max_Nm`**). Flagged ChatGPT's `T_peak_Nm` for migration to `T_max_Nm`.
- **Added FA60 motor datasheet fields:** `R_ohm = 0.900` (`LL`), `L_mH = 0.8775`, `Kt_motor_NmA = 0.1`, `Kv_rpm_per_V = 105.5`, `pole_pairs = 14`, `J_rotor_kgm2 = 3.305e-6`, `temp_max_C = 220`, `temp_ambient_max_C = 85` (`NURIROBOT FA60` linked PDF).

## 3. ECOME Reconciliation

- **Checkout currency:** `openelab.io/cart.js` returns `"currency":"EUR"` and `/pages/payment-information` mandates `"Euros (EUR)"`; `openelab.com/cart.js` returns `"currency":"USD"` (`"Currency: USD... for OpenELAB US orders"`). Search snippets (`$109–$479`) reflect US-store/geolocation USD conversions (`€213.84 -> ~$229`), while `openelab.io` checkout settles in **EUR**.
- **Gear type:** All 5 pages of `ecome-eco-series-manual-en-cn.pdf` (`2026-10-30`) never name the reducer topology (`gear: "other"` stays accurate per builder rule).
- **MyActuator `white_label` proof:** `MyActuator RMD-X8-P20-150-E-03` Spec V1.0 (`2026-08-08`) matches `ECO-100` (`1.33 kg`, `96×71 mm`, `12.6 mm` bore, `Dual ABS-17/19-bit`, `19.612:1`, `43/120 Nm`, `574 W`, `17.6 A rms`) exactly, resolving the `X8-120` (`1.40 kg`, `76 mm`) delta. ECOME's manual also carries a deleted-row copy artifact from MyActuator's table: **`极对数 Pole Pairs | Y | 11/10/Y`** (leftover `Y` from `3 Phase Connection | Y`).

## 4. `trade-shows` & `public-procurement`

- **WRC 2026 (`314` exhibitors; `21` company pages, `16` PDFs read):**
  - **New (`24` SKUs): `Joy-Motion` (Suzhou Zhuoyu `598 / A775.pdf` pp. 6–8):** `JRM-A45..A137` harmonic ×8 (explicitly separates start-stop `启动停止时容许最大转矩` `T_peak_Nm` from instantaneous `瞬间容许最大转矩` `T_max_Nm`), `JRM-C42..C150` planetary ×12 (`<2s` intermittent peak), and `JRM-C1534.95..C2039` finger micro-joints ×4.
  - **New (`4` SKUs): `SEENPIN` (`631 / c193d7.pdf` p. 32):** `XGA/B/C/D` 24 V Ethernet SEA actuators (`7–34 Nm`, `400–530 g`).
  - **Completeness (`5` SKUs): `Zhidongli` (`868 / A809.pdf` p. 18):** `最大瞬时扭矩` -> `T_max_Nm` (`16/61/138/369/841 Nm`).
- **CIIF 2026 (`RS2026——展商名录.pdf` 7 pages + `7.1H`/`8.1H` floorplans):**
  - **New (`3` SKUs) + `T_max_Nm` (`11` SKUs): `TC Drive` (`7.1H-D179`, HarmoCore `2026-10-07` PDF):** adds instantaneous `峰值输出力矩` `T_max_Nm` (`25–799 Nm`) alongside start/stop `启停扭矩` `T_peak_Nm` (`19–411 Nm`), plus `HarmoCore-TCHL-11B / 14X(H) / 14B(H)`. Audited 38 RS2026 motion/reducer exhibitors vs `actuators.json`.
- **iREX 2025:** `irex.nikkan.co.jp` (`/booth/exhibitor/`, `/online/`, `/datas/news/*.pdf`) returned `403` (`blocked`); captured `one.nidec.com/irex2025_report` (`E5-27` bare reducers) and `nsk.com` iREX 2025 rotary actuator + bilateral gear release.
- **`public-procurement`:** Added HIT `HITZG-20262555` (`DAMIAO DM-J3507-2EC`, `80` pcs @ `CNY 536.75` = `$74.55`) and UToronto SuMI PDF (`DYNAMIXEL XL430-W250-T`, `$23.90`, qty 4); logged NJUST `encos 10020-P2-24` (4× 3-motor bundles), Fudan `CNY 594k` bundle, BUAA `62030.htm` Marvin mixed 24-pc award, NIT `AK80-9` tender PDF, and HUAT/Uniroma1/LZPU exclusions as leads.
