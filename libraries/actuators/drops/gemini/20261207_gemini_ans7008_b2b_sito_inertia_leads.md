# ANS-7008 Closure: Inertia Basis, Sito `EA-40-C`, Joy-Motion, Chinese B2B Portals &amp; Open Leads (`2026-12-07`)

**Drops:** [actuator drop JSON](libraries/actuators/drops/gemini/20261207_gemini_ans7008_b2b_sito_inertia_leads.json) (`34` records: `11` new SKUs + `23` completeness/verification updates) &middot; [lineage JSON](libraries/actuators/drops/gemini/20261207_gemini_ans7008_lineage.json) (`5` vendor profiles, `1` `shared_platform` link)

## Decision Takeaways

- **Reflected rotor inertia (`J_rotor &times; N&sup2;`), not a decimal typo:** Both `Synapticon ACTILINK-JP` (`0.30 / 0.82 / 1.26 / 4.26 / 11.56 kg&middot;m&sup2;` at `101:1`, column `Rotary inertia (after gear)`) and `TC Drive HarmoCore TCHL` (`3.859 / 6.000 / 8.612 kg&middot;m&sup2;` unbraked, `3.981 / 6.190 / 8.884 kg&middot;m&sup2;` `-B` across `81/101/121:1`, exact `N&sup2;` scaling) publish **reflected rotor + wave-generator inertia** at the output shaft. Implied `ACTILINK-JP 32` rotor inertia is `1.133e-3 kg&middot;m&sup2;` (`11.56 / 101&sup2;`). Added `inertia_basis:reflected_rotor_inertia_at_output_N2` tags across `36` Gemini rows and removed the false `implausible_risk` flag on `TCHL-32H 101:1, standard` (`J_out = None` in Gemini drop; `2.0` on `with brake` in another drop looks like a `25H` column shift vs `6.19` verbatim in `tchl_202509.pdf`).
- **Sito `EA-40-C` (`$345`) is a verified live SKU distinct from `TA-40`:** `/en/product/EA-40-C` returns `404`; the real live page is [`product_detail?productid=1346`](https://www.sitodrive.com/en/product_detail?productid=1346) (`productSkuid` `9132` at `51:1`, `9133` at `101:1`), confirmed by headless Chromium screenshot (`EA-40-C Rotary Actuator`, `$345.00`, `40&times;55 mm`, `175 g`, `3.8 mm` bore, `24 V`, no brake) vs `TA-40-C` (`/en/product/TA40`, `productSkuid` `9006/9010`, `$475`, `40&times;52 mm`, `210 g`, `6 mm` bore, `24&ndash;48 V`) and `TA-40-EC` (`productid=1345`, `EtherCAT`, `$570`).
- **Joy-Motion schema fix + V2.0 manual (`2026-07-20`):** Fixed `encoder_output_bits` &rarr; `encoder_out_bits` on `27` records (`24` Joy-Motion + `3` TC Drive `HarmoCore`) in `20261206`, added RMS current ratings (`3.5/11` to `24/80 Arms`), `36&ndash;50 V` supply bounds (`100 V` max withstand), and new `JRM-A70-51` (`6.8 / 21 / 44 N&middot;m`).
- **Unlocked behind JS/API walls:** Extracted **`HLabs A1045`** (`$100` preorder, `45&times;50 mm`, `200 g`, `8:1`, `2/6 N&middot;m`) and **`A1095 (SKU A1)`** (`$150` unavailable, `24 V`, `14/35 N&middot;m`) from `/api/store/products`, **`Silica Q-01/3/9/13`** design targets from `/buy`, and **`J-Edge` (`&#23395;&#21326;&#39537;&#30028;`) `PJM-08266/10869/12565/12885`** 2-stage planetary specs (`23&ndash;95 N&middot;m` cont, `377&ndash;1310 W`).
- **Chinese B2B portal triage (`jdzj` + `m.gys.cn`):** Direct Mac fetches confirmed `5` `jdzj` `FHA-C` dealer quotes (`&yen;10,145&ndash;12,000`), exposed `FHA-8C-30-E100-CK` (`&yen;35,444`) and `3_144024972/3` (`&yen;1.97` / `&yen;8,550` / `面议`) as decoy/template placeholders, and unlocked `m.gys.cn` `POST /common/search.php` (audited uniform `&yen;2,998` `CRA-RI` &amp; `&yen;2,199` `FHA-C` placeholders without polluting `price_usd`).
- **Open leads triaged:** Closed **`Picea Motion`** (Automatica `#364`, harmonic reducers only) and **`Alva Industries`** (`#18`, frameless motors only); verified **`NIT AK80-9`** closes `2026-12-09` (`0` award yet).

---

## ANS-7008 Five-Item Audit &amp; Additions

| Item | Target | Finding &amp; Action | Status | Primary Source |
|---|---|---|---|---|
| **1. Inertia basis** | `ACTILINK-JP 32`, `TCHL-32-101-B` | Both publish reflected rotor inertia (`J_rotor &times; N&sup2;`); added `inertia_basis` tags (`36` rows), removed `idx=466` false flag | Resolved | [`actilink-jp.pdf`](https://cdn.prod.website-files.com/651ab5ec2db08ef390555f5a/6a2bc519d8b08896cab71a6f_actilink-jp-datasheet_20260610_web.pdf) |
| **2. Sito `EA-40-C`** | `EA-40-C 51:1` vs `TA-40` | Live SKU `9132` (`productid=1346`) `$345.00` confirmed by Playwright screenshot; replaced broken `/en/product/EA-40-C` (`404`) | Resolved | [`productid=1346`](https://www.sitodrive.com/en/product_detail?productid=1346) |
| **3. Joy-Motion** | `JRM-A70` &amp; `20261206` | Renamed `encoder_output_bits` &rarr; `encoder_out_bits` (`27` rows); ingested V2.0 `Arms` &amp; `JRM-A70-51`; verified RFQ-only | Resolved | [`20260720092702141.pdf`](http://joy-motion.com/uploadfiles/2026/07/20260720092702141.pdf) |
| **4. CN B2B portals** | `jdzj.com` &amp; `m.gys.cn` | Confirmed `5` `1-*.html` `FHA` quotes (`&yen;10.1k&ndash;12k`); closed `1-146071` (`&yen;35,444`) &amp; `3_*` (`面议`); unlocked `gys.cn` POST search | Resolved | [`1-19488526.html`](https://www.jdzj.com/90dzjzjsfjsj/1-19488526.html) |
| **5. Open leads** | `HLabs`, `Silica`, `J-Edge`, `#364`, `#18`, `NIT` | Ingested `HLabs` (`2`), `Silica` (`4`, design target), `J-Edge` (`4`); closed `#364` Picea &amp; `#18` Alva; `NIT` closes `12-09` | Resolved | [`j-edge.com`](http://www.j-edge.com/?guanjiemozu/66.html) |

<details>
<summary>New SKUs Breakdown (11 SKUs across J-Edge, HLabs, Silica &amp; Joy-Motion)</summary>

| Vendor | Model | Gear | Ratio | Envelope (`mm`) | Mass (`g`) | `T_rated` / `T_peak` (`N&middot;m`) | `P_rated` (`W`) | Price / Status |
|---|---|---|---:|---|---:|---:|---:|---|
| **J-Edge** | `PJM-08266-A00-020-EC-P54` | `planetary` | `20` | `&oslash;82&times;65.6` | `1026` | `23 / 91` (`95` `50ms`) | `377` | `RFQ` (`IP54`, `11.7/59 Arms`) |
| **J-Edge** | `PJM-10869-A00-020-EC-P67` | `planetary` | `20` | `&oslash;108&times;69` | `1700` | `40 / 160` (`208` `50ms`) | `628` | `RFQ` (`IP67`, `24/120 Arms`) |
| **J-Edge** | `PJM-12565-B11-022-EC-P54` | `planetary` | `22.2` | `&oslash;125&times;64.5` (`&oslash;11` bore) | `2148` | `42 / 170` | `630` | `RFQ` (`IP54`, `20/96 Arms`) |
| **J-Edge** | `PJM-12885-A00-020-EC-P54` | `planetary` | `20` | `&oslash;128&times;85.1` | `3198` | `95 / 385` | `1310` | `RFQ` (`IP54`, `35/170 Arms`) |
| **HLabs** | `A1045` | `other` | `8` | `&oslash;45&times;50` | `200` | `2 / 6` | &mdash; | **`$100`** (`preorder`, `12&ndash;30 V`) |
| **HLabs** | `A1095` (`SKU A1`) | `other` | &mdash; | `&oslash;95&ndash;100&times;70` | &mdash; | `14 / 35` | &mdash; | **`$150`** (`unavailable`, `24 V`) |
| **Silica** | `Q-01` | `other` | `36` | `&oslash;20` | &mdash; | `0.1 / 0.4` | &mdash; | `design target`, `Dec 2026 proto` |
| **Silica** | `Q-3` | `other` | `10` | `&oslash;57&times;46.0` | `300` | `3.5 / 12` | &mdash; | `design target`, torque sensor |
| **Silica** | `Q-9` | `other` | `40` | `&oslash;57&times;53.3` | `511` | `9 / 27` | &mdash; | `design target`, torque sensor |
| **Silica** | `Q-13` | `other` | `9` | `&oslash;98&times;61.7` | `1236` | `19` (`mounted`) / `40` | &mdash; | `design target`, torque sensor |
| **Joy-Motion** | `JRM-A70-51` | `strain_wave` | `51` | `&oslash;70&times;64.0` (`&oslash;15` bore) | `750` | `6.8 / 21` (`44` `max`) | &mdash; | `RFQ` (`V2.0 Manual p.6`) |

</details>
