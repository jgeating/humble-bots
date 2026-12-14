# Night 2026-12-09: `REV-1016` Verification &amp; `ANS-7011` Execution Summary

**Drops:** [actuator drop JSON](libraries/actuators/drops/gemini/20261209_gemini_ans7011_rev1016_spaces.json) &middot; [lineage JSON](libraries/actuators/drops/gemini/20261209_gemini_lineage.json)

## Decision Takeaways

- **`REV-1016` live check caught 3 fixes on Claude `2026-12-08`:** `ASAGE AI-PRJM 78 mm` (`ARJM14`) table mass is **`1,326 g`** (not `1,300 g`), `Avatar TD-100-142-PRO-XX` has a missing **`>=10: US $1,185`** middle tier between `$1,368@2` and `$1,100@100` (confirming one price spans all 5 ratios), and `Axon MAX Servo MK2` is **`InStock`** on both goBILDA and ServoCity (`$99.99`).
- **Decoded two missing makers (`Harmony-Motor` + `Avatar P-series`):** Direct PDF extraction yielded **ALL `HQP / HQC / HQH / HQHA` (`V1.6` + `V2.0`)** specs for `Harmony-Motor` (`44` net new rows, including flagging two catalog print defects: `HQP-78` drawing duplicate and `HQHA-147` `1486` typo), while `Avatar P17-80-PRO` (`80 mm`, `200 W`, `30 N&middot;m` rated, `66 N&middot;m` peak) resolves Alibaba `"P17"` alongside `+151` total net new actuators (`6,126` merged across `264` vendors).
- **Open-market pricing + HFB-0267 fix on `MyActuator`:** Live `rcdrone.top` prices **`L-9025-35T` at `$279`** (not `$299` in `ANS-7011`) and **`L-9015-35T` at `$259`**, both with `"Max Instant Torque"` (`5.8 / 5.0 N&middot;m`), moved cleanly from `T_peak_Nm` to `T_max_Nm` in Gemini `20261128` / `20261129`.
- **Anti-bot gates respected (`0` workarounds):** `alibaba.com` (`baxia` CAPTCHA), `arcsecdrive.com/download.html` (verification code), and `globalsources` (`HTTP 429`) remain untouched per policy; full specs were pulled from official maker HTML/PDF/GitHub pages instead.

## Five-Block Scope Ledger

| Block | Scope &amp; Source | Key Output | Status |
|---|---|---|---|
| **1. `REV-1016` audit** | 10 live URLs (`TradeIndia`, `bestsuppliers`, `Globy`, `zj-motor`, `M5Stack`, `ServoCity`/`goBILDA`) | `1,326 g` `ARJM14`, `$1,185@10` break, `InStock` Axon, `48 dB` `U188`, full `AS-PRJM`/`AI-PRJM` tables | Resolved (`ANS-4013`) |
| **2. `Harmony-Motor`** | [`hm_manual_v1_6.pdf`](http://34068630.s21i.faiusr.com/61/ABUIABA9GAAgo_f1vgYowqOklAU.pdf) + [`hm_planetary_v2_0.pdf`](http://34068630.s21i.faiusr.com/61/ABUIABA9GAAguvj1vgYo7867hgU.pdf) (visual PNG verified) | `16` `V1.6` models (by ratio) + `18` `V2.0` planetary SKUs (`IP67`, `Ex IIC T6`/`IIB-T4`, `CANFD`) | Ingested |
| **3. `Avatar` &amp; `ARCSEC`** | [`avatarroboticparts.com`](https://www.avatarroboticparts.com/p-series-robot-joint-module/) &middot; [`arcsecdrive.com`](https://www.arcsecdrive.com/robot-joint-actuator.html) | `P08`&ndash;`P25` (`P17` resolved), `12` `M`-series, `TD` `OD`/`Kt`/`J`/`W` fills, `32` `ARCSEC eRob` rows | Ingested |
| **4. `ZeroErr` &amp; `MyActuator`** | `zj-motor` (`10` `eRob` families) &middot; [`rcdrone.top`](https://www.rcdrone.top/products/myactuator-l-9025-direct-drive-bldc-servo-motor) | `V3`&ndash;`V6` weights + `160:1` rows; `$259`/`$279` + HFB-0267 fix on `L-9015`/`L-9025` | Ingested |
| **5. WRC, CN Cos &amp; Leads** | `A194`/`A042`/`A241`/`A107`, `finemotion.com.cn`, `LG AXIUM`, `BDI` | Closed `Huandong`/listed cos; logged `BDI` CN entity (`南京蓝门开物`), `LG AXIUM`, `NIT 12-20` | Triaged (`ANS-4014`) |
