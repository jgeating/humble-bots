# Gemini Actuator Drop 2026-12-05 — cn-b2b-portals pass & ANS-0266 leads

- **New records:** 20 (`4` TechSoft `CHBA-14` / `CSBA-14/17/25` from `m.gys.cn` + `gkong.com`; `16` WoKang `YF14/17/20/25` x `30/50/80/100:1` resolving the `cn-1688` `YF-25` lead via `wokangtr.com` + `eriksen.co.th`).
- **cn-b2b-portals status:** `new_records=4`, `new_fields=60`, `saturated=false`. Direct HTTP fetch worked on `m.gys.cn` (page 1 yielded TechSoft `CSBA/CHBA` plus reseller CNY quotes for `ZeroErr eRob 70I V5..110I` at CNY 6,500–8,000; pages 2–3 empty). `b2b.baidu.com` returned an unrendered JS SPA shell, `cn.made-in-china.com` returned 404, and `hc360.com` failed DNS (`rc=6`).
- **cn-1688 priced leads (`HFB-0267` unsearchable):**
  - `YF-25` harmonic (CNY 2412): **resolved** to **Ningbo WoKang Transmission Technology Co., Ltd.** (`YF25-XX-X-X-X`, `110x108.5 mm`, `2.3 kg`, `48 V`, `250 W`, `27/52/73/91 N·m` rated, `63/115/160/210 N·m` instantaneous max `T_max_Nm`). Also establishes **digit-for-digit platform match** with `ZHR Motor ZHR-H14..H25`, proving ZHR-H's `Peak Torque` row is WoKang's `瞬间允许最大扭矩` (`T_max_Nm`).
  - `"6922"` dog joint (CNY 1299): **unresolved** at public-title depth (not related to `ZBDynamiX` URL id `54396922`).
- **Six named leads (`ANS-0266` #6):**
  - **Welling (威灵):** 4 series ranges confirmed (`PHN` 50–88 mm / 6–50 N·m; `PDN` 105–126 mm / 28–115.5 N·m; `HLN` 40–130 mm / 3.5–178 N·m; `HBN` 62–170 mm / 5–382 N·m); site is SPA without static SKU datasheets.
  - **蓝黛 (Landai):** `PA43-10-25` and `PA100-20-10` product pages found on `cqld.com`, spec images HTTP 403; naming matches Motorevo/ZBDynamiX (Quanzhibo ecosystem).
  - **吉尔福 (Jiefu):** press claims only (`±10 arcsec`, `3x` overload, `>12,000 h`), no models or numbers.
  - **优理奇 (UniX AI):** `unix-group.ai` fetched directly; `R50` and `R60` already completely ingested on `claude/merge-20261205`.
  - **万至达 (Wanzhida `CN122026664A`):** `goveda.com` 429; `EM5746` only behind Taobao login wall.
  - **智莱特 (Zhilaite `CN122008170A`):** production-line launch article (`30+` models, `IP67`, `<=2 arcmin`, `3-5x` shock), zero SKU tables.
