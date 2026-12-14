# REV-1007 Verification & Completeness Drop (`2026-12-06`)

Spot-checked all 10 records in `libraries/actuators/drops/claude/claude_n_cn-forums_20261205.json` (plus the 2 `specs_extra` pricing rows) by direct HTTP fetch (`curl`) and Swift `PDFKit` extraction.

## Highlights

- **Pangu Power `PDS5K` official maker sheets found (`pan-good.com`, `200 OK`):**
  - `2025-10-31` upgraded release (`pan-good.com/pressmedia/news/2025/1031/1984153424186445824.shtml`): verifies `T_rated_Nm = 160`, `T_peak_Nm = 550` (`100A@10S`), `T_peak_duration_s = 10`, `mass_g = 2750`, and adds `gear = planetary` (`轴向磁通电机+行星减速器`), `OD_mm = 132`, and overall thickness `< 80 mm`.
  - `2025-05-30` debut release (`pan-good.com/pressmedia/news/2025/0530/1929791228061290496.shtml`): early rev (`2.8 kg`, `Φ130.9 × 109.3 mm`, `156 / 437 N·m`, integrated drive electronics `integration: ["driver"]`).
  - Under `HFB-0267`, `550 N·m` at `100A@10S` does not specify start-stop vs instantaneous (`T_peak_Nm = 550`, `peak_basis_unknown`).
- **ECOME `ECO-03..100` official PDF manual + OpenELAB live check:**
  - Cited `openelab.io` pages for `ECO-10` and `ECO-30` returned `200 OK`, plus the official `ecome-eco-series-manual-en-cn.pdf` (`200 OK`, `cdn.shopify.com`, `ECOME系列手册-261030-V1`) linked on both pages. `ECO-03`, `ECO-50`, and `ECO-100` product pages hit `429 retry-after: 60` / `403` Cloudflare managed challenge (reported `unreachable`, not bypassed).
  - **Settles `ECO-30` 04:00 spot-check flag:** Live `openelab.io` explicitly states currency, `qty = 1`, and VAT/customs handling (`EUR 213.84` with `Shopify.country=US & ?currency=USD`, `~USD 229` at `1.071 USD/EUR`; `EUR 195.25` default DE). The `price_currency_not_stated_on_snippet` flag was a search-snippet artifact only.
  - **ECOME = MyActuator `RMD-X` white-label:** Official ECOME CAD drawings and parameter tables match `MyActuator` `RMD-X2-3`, `RMD-X4-P12-10-E`, `RMD-X4-P36-36-E`, `RMD-X6-P20-50-E-L`, and `RMD-X8-P20-120` / `RMD-X8-P20-150-E-03` (verified via `251212_MYACTUATOR_General_Catalog_L.pdf` and `mono.ipros.com`, adding `myactuator_rmd_x2_3` and `20261206_gemini_lineage.json`).
- **FAW `FJM-S-38-52-H` / `70-80-H` / `P-100-142-H` / `S-11020-X`:**
  - Cited `zhuanlan.zhihu.com/p/2032476412377084219` returned HTTP `403 zse_ck` (`unreachable`), while the identical NE时代 article mirrored at `news.qq.com/rain/a/20260428A05JH400` (`200 OK`) confirms all existing values and supplies `L_mm` and `mass_g` for `FJM-S-70-80-H` (`64 mm`, `950 g`), `FJM-P-100-142-H` (`105 mm`, `4000 g`), and `FJM-S-11020-X` (`90 mm`, `2800 g` Al / `2400 g` PEEK).
- **Bonus (`specs_extra` rows):** `DAMIAO DM-J8009-2EC` (`bbs.robomaster.com/article/9594` & `1972997`, `200 OK`) verified verbatim; `LKMTECH MG10015E-i10-V2` (`zhuanlan.zhihu.com/p/696534728`, `403 zse_ck`) `unreachable`.
