# Night 2026-12-01 — Actuator & Lineage Drop

**Verdict:** Registry grows **4031 → 4114 actuators (+83)**, **180 vendors**, **441 T4 corroborated (+16)** (`build_actuators.py --check` exit 0); **145 records** touched across 8 browser/PDF spaces (`6` new lineage links, zero dangling IDs), plus `maxon HEJ` `J_rotor_kgm2` unit-slip fix verified `None` in built output.

## Inventory & Coverage

| Vendor | New | Enriched | Source highlights |
|---|---:|---:|---|
| Harmonic Drive SE | 61 | 12 | `CanisDrive-14A..58A`, `14B..25B` (`i=30`), `LynxDrive-14D..40D` CAD dims, `J_out`/`J_rotor`, `Kt`/`R`/`L` |
| Guohua Intelligent | 11 | 0 | `GH08A..20A100D0ER` (`400 g` fix on `GH11A`), `GH11P1..17P1` PRO, `GP10A2/20A1/40A1` |
| HighTorque Robotics / HighTorque | 0 | 16 | WRC `A694` + `hightorque.cn` 15-SKU audit; fixes inverted `HTDW-4438-30-NE` (`2/10 Nm`) |
| Zhidongli Robot | 0 | 7 | WRC `A809 p.11` dims/power/rpm (`instant_max_torque` separated from start-stop peak) |
| Leadshine | 0 | 6 | `PJ3-60/75/97` web (`$199` special, `IP54`) vs `2026-03-04` CAD (`OD 65/84 h8`, `IP20`) |
| Fourier / ZeroErr / Laifual / TECO | 0 | 17 | Fourier SDK v2 `48V`/ratios; ZeroErr `m.gys.cn` `¥6.2k–12k`; Laifual `M90-B` CAD `$880` `AC 220V`; TECO `CJM` |
| Tianji / KPower / Xianghan / Unitree / SEmotor / mjbots | 11 | 4 | BUAA `24x Marvin` award (`¥190,176`), `PL10/14/16`, `DZA105`, `GO-M8010/18-6`, `SETZ120` (`¥999.99`), `qdd100` (`MOQ 50`) |

## Lineage & Data Audits

| Subject | Finding | Action taken |
|---|---|---|
| `INNFOS` vs `ENCOS` | `INNFOS` (`北京前沿动力 / MINTASCA`) ≠ `ENCOS` (`南京因克斯`, `Sep 2022`, `encos.cn`); WRC English page mistranslated `"南京因克斯"` | Added `unrelated (confirmed)` link in [`20261201_gemini_lineage_wrc_browser.json`](20261201_gemini_lineage_wrc_browser.json) |
| `Dongyi` = `PHYBOT` | WRC `news/3576.html` & Booth `A221` confirm `广州动易人工智能科技` = `PHYBOT` | Upgraded `vendor` entry to `confirmed` |
| `Jiangsu Fulling` equity | WRC `A726 p.5`: `Delta Line SA` `16.48%`, `Nanotec GmbH` `4.63%` | Added 2 `corporate_only (confirmed)` links |
| `HighTorque` SKUs | `HTDW-4438-30-NE` (`-JC`) = `HTDW-4530-02-DNE` (`-CNE`); `6056-36` mirrors `6036-02` | Linked `6056 ↔ 6036` pairs (`likely`); kept explicit `4438/4530` renames in notes |
| `maxon HEJ 50/70/90` inertia | Prior `20261128` (`5.6e-6 / 1.12e-5`) & `20261130` (`5e-5`) divided `56/112/500 kg·cm²` output inertia into `J_rotor` | Removed `J_rotor_kgm2`; moved `0.0056 / 0.0112 / 0.05 kg·m²` to `J_out_kgm2` (`Jrot: None` verified) |
| `Laifual M90` price & `Z` | `AIFITLAB` charges `$880` (`AC 220V`, no brake) uniformly across `51/81/101/121`; prints `36.51 kg·m²` (`kg·mm²` typo for bare `MM-90-A`; `M90-B` CAD = `108 kg·mm²`) | Added `Kt_out` (`14.13–33.53 Nm/Arms`), `3.06 Ω` phase, `1.08e-4 kg·m²`, `IP66`, and split start-stop (`73–113 Nm`) vs instant peak (`127–191 Nm`) |
| `Harmonic Drive SE` `J_out > 5` | `CanisDrive-25A/32A` & `LynxDrive-40D` high ratios (`80–160:1`) reflect `5.03–20.12 kg·m²` to output in Table `1.1.11/2.1.10` | Kept PDF `JOUT [kgm²]` verbatim with explanatory flag (`implausible:J_out_kgm2` expected at threshold `5`) |

## Browser Spaces, Blocks & Open Leads

- **Reached:** `cn-b2b-portals` (`m.gys.cn`, `b2b.baidu.com`, `cn.made-in-china.com`), `cn-forums` (`chongdiantou.com`, `SimpleFOC`), `west-forums` (`SimpleFOC`, `Hackaday` blog, `Open Robotics Discourse`), `public-procurement` (`zbcg.buaa.edu.cn`, `ted.europa.eu`), plus maker PDFs/sites.
- **Blocked (logged in `blocked[]`):** `reddit.com` (`js_challenge=1`), `hackaday.io` (signin), `seeedstudio.com` (Cloudflare), `alibaba`/`1688`/`taobao`/`jd` (CAPTCHA/login), `globalsources` (403), `ccgp.gov.cn` (403), `blog.csdn.net` (521), `sigs.tsinghua.edu.cn` (denied), `mintasca.com` (expired SSL).
- **Out-of-scope / open leads (in `leads[]`):** Guohua linear `GL20/35/50` excluded per rotary schema; `Unitree B1/M107` `queryGearRatio` remains compiled inside `.so`; `MOFLON` (`KMCG`/harmonic), `Yuejia A213`, and `NSK φ80` still need primary catalogs/RFQs.
- **2026-12-01 post-spotcheck fixes:** Corrected Harmonic Drive SE `CanisDrive-20A..58A`, `25B-30`, and `LynxDrive-17D/20D/40D` column shifts against `Harmonic_Drive_CanisDrive-A_EN_1070431.pdf` and `Harmonic_Drive_Mechatronics_EN_1053524.pdf`, and replaced 404 PDF URLs (`1_CanisDrive_01.pdf`, `ED_1022473`, `07/22` A107 & A694) with verified HTTP 200 links (see [`20261201_gemini_z_spotcheck_and_leads.md`](20261201_gemini_z_spotcheck_and_leads.md)).
