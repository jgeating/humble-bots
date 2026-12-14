# Actuator Drop — 2026-11-26 (`gemini_cycloid_strain_wave_20261126`)

Companion notes for [`20261126_gemini_cycloid_strain_wave.json`](20261126_gemini_cycloid_strain_wave.json) delivering `REQ-0151`.

## Coverage & Conversion Rates

- **Records:** **53 total** (**18** matched comms/updates/enrichments to [`registry.json`](../../../claude/benchmark/actuators/data/registry.json) + **35** net-new models)
- **Origin mix:** **37 / 53 (69.8%) Chinese** makers & marketplaces (`SigGear`, `DAMIAO`, `HighTorque`, `Ti5 Robot`, `ZeroErr`, `MyActuator`, `VEICHI`, `Leadshine`, `JUXIE Intelligent`); **9 / 53** Korean (`HIGEN RNM`, `Neuromeka`, `ROBOTIS`); **7 / 53** Japanese / Harmonic Drive (`ASPINA`, `Oriental Motor`, `Kondo Kagaku`, `Harmonic Drive Systems`, `Harmonic Drive LLC`)
- **Gear mix:** `strain_wave`: 29 · `planetary`: 11 · `cycloid`: 10 · `spur`: 2 · `other`: 1 (`Oriental Motor DGM60R-AZAK` hollow rotary)
- **Pricing coverage:** **28 / 53** records with observed single-unit pricing
- **FX assumptions:** `CNY -> USD` at `7.20 CNY/USD` (per [`SCHEMA.md`](../../../claude/benchmark/actuators/SCHEMA.md)); `JPY -> USD` at `158.90 JPY/USD` (2026-11-26 spot rate)

## Highlights & Best Finds

| Vendor | Model | Gear | Ratio | OD × L (mm) | Mass (g) | T_rated / T_peak (N·m) | Price | Notes |
|---|---|---|---|---|---|---|---|---|
| **SigGear (西格传动)** | `CPM-100-25` | `cycloid` | 25 | 100.0 × 29.5 | 630 | 25 / 75 | $549.72 (`¥3,958`) | Flat pancake cycloid, 5–10 arcmin, 48 V |
| **SigGear (西格传动)** | `CPM-80-25` | `cycloid` | 25 | 80.0 × 29.7 | 430 | 10 / 50 | $527.64 (`¥3,799`) | Ultrathin Ø80 cycloid (`1688`/`Taobao` snippets) |
| **SigGear (西格传动)** | `CPM-78-39` | `cycloid` | 39 | 78.7 × 35.8 | 600 | 20 / 52 | $319.44 (`¥2,300`) | 36 V pancake cycloid (140.83 N·m stall published) |
| **JUXIE Intelligent** | `R48-Lite` | `strain_wave` | 101 | 48.0 × 45.5 | 260 | 5 / 11 | $97.08 (`¥699`) | Press launch sub-¥700 hollow strain-wave joint |
| **DAMIAO (达妙)** | `DM-JH11` / `14` / `17` / `20` | `strain_wave` | 51–101 | 52–90 × 60–73 | 345–1434 | 3.2–50 / 7.8–102 | $180.42–$381.39 (`¥1,299–2,746`) | Official Taobao / reseller CNY pricing + `R_phase` |
| **HighTorque** | `HTCP-4531-06-CYC` | `cycloid` | — | 44.0 × 44.9 | 237 | 2 / 10 | $194.31 (`¥1,399`) | Micro cycloid joint (`HTDW-5036`/`6036` at `¥899`) |
| **Ti5 Robot (钛虎)** | `CRA-RI50` / `70` / `80-PRO` | `strain_wave` | 51–101 | 60–110 × 63–85.5 | 450–2060 | 9.6–84 / 34–194 | $694.44–$1,083.33 (`¥5,000–7,800`) | Verified from official PDF specs + Taobao mirrors |
| **ZeroErr (零差云控)** | `eRob 70F` / `80F` / `70I` / `80I` | `strain_wave` | 100 | 70–80 × 51–71 | 630–1030 | 5.4–31 / 19–70 | $834.03–$884.44 (`¥6,005–6,368` on `70I`/`80I`) | `eRob 70F` also lists `$1,667` on `rcdrone.top` (SKU-dependent; left `null` in JSON) |
| **ASPINA (シナノケンシ)** | `CBA-50FFF-T49` | `cycloid` | 49 | 77.0 × 46.0 | 600 | 8 / 25 | — | Trochoid differential gear, ≤ 1.2 N·m backdrive torque |
| **Oriental Motor** | `DGM60R-AZAK` | `other` | 18 | 60.0 (sq) | 480 | 0.9 / — | $748.77 (`¥118,980`) | JP domestic webshop price; driver sold separately |
| **Kondo Kagaku** | `B3M-SC-1040-A` / `1170-A` | `spur` | 381.2 / 362.88 | — × 51.0 | 82 / 105 | — / 4.6–7.6 | $152.30 / $186.91 (`¥24,200` / `¥29,700`) | JP domestic webshop servo actuators (12 V, stall peak) |
| **HIGEN RNM** | `HFA80A` / `90A` / `100A` | `planetary` | 30 / 51 | 82–108 × 60.5–74.1 | 800–2160 | 27–100 / 81–300 | — | **AFPM axial-flux pancake motor** + 3K planetary, backdrivable |
| **Neuromeka** | `CORE100` / `CORE200` | `strain_wave` | 101 / 121 | 80–90 × 135–145 | 1450 / 1840 | 21–50 / — | — | Frameless hollow EtherCAT modules |
| **ROBOTIS** | `DYNAMIXEL PM54-040-S250-R` | `cycloid` | 251.417 | 54 (sq) × 108.0 | 710 | 3.9 / — | $2,058.39 | Cycloid DYNAMIXEL Pro+ series |

## Queries Run (27)

<details>
<summary>All 27 search queries (CN, JP, KR, EN)</summary>

1. `摆线 关节模组 价格 扭矩 重量 外径 淘宝 1688`
2. `HighTorque HTDW-102020 HTCW-120023 HTCP-4531 CEM-25 CEM-45 cycloidal actuator specs price OD`
3. `谐波关节模组 价格 淘宝 1688 外径 重量 峰值扭矩 减速比`
4. `来福谐波 绿的谐波 大族 钛虎 零差云控 eRob 雷赛 HJ2 睿尔曼 WHJ 关节模组 报价 价格 参数`
5. `机器狗 人形机器人 关节模组 价格 拆解 知乎 淘宝 摆线 谐波 行星`
6. `ハーモニックドライブ FHA-8C FHA-11C FHA-14C FHA-17C SHA 価格 モノタロウ ミスミ`
7. `ロボット 関節 アクチュエータ モジュール 減速機 価格 中空 トルク ニデック シナノケンシ 多摩川精機`
8. `로봇 관절 액추에이터 모듈 가격 다이나믹셀 PH54 PH42 뉴로메카 에스비비테크 로보드라이브 하이젠`
9. `西格虎 禾川 同川 科盟 瑞迪 智同 摆线 关节模组 参数 扭矩 重量 外径 价格`
10. `海泰机电 HTDW HTCW HTCP 摆线 关节模组 参数 外径 重量 扭矩 淘宝 价格`
11. `零差云控 eRob70 eRob80 eRob90 eRob110 淘宝 价格 外径 重量 扭矩 减速比`
12. `钛虎 CRA-RI50 CRA-RI70 CRA-RI80 谐波 关节模组 淘宝 价格 外径 重量 扭矩`
13. `睿尔曼 WHJ03 WHJ10 WHJ30 WHG1410 WHG1730 淘宝 价格 外径 重量 扭矩 减速比`
14. `来福谐波 绿的谐波 KAS 大族 雷赛 HJ2 一体化谐波关节模组 型号 外径 重量 扭矩 价格`
15. `ROBOTIS DYNAMIXEL PH54-200-S500-R PH54-100-S500-R PH42-020-S300-R cycloid specs price KRW USD`
16. `SBB Tech 에스비비테크 RA 시리즈 액추에이터 뉴로메카 CORE 하이젠알앤엠 관절 사양 토크 직경 무게 가격`
17. `ASPINA シナノケンシ CBA ロボット 関節 アクチュエータ トルク 外径 質量 価格 オリエンタルモーター DGII`
18. `西格虎 CPM-100-25 CPM-80 CPM-60 摆线 关节模组 参数 淘宝 价格 1688`
19. `禾川科技 摆线关节模组 型号 外径 重量 扭矩 价格 伟创电气 关节模组 步科 关节模组`
20. `DAMIAO DM-JH11 DM-JH14 DM-JH17 达妙 谐波 淘宝 价格 外径 重量 峰值扭矩 减速比`
21. `雷赛 HJ2-52 HJ2-70 HJ2-80 HJ2-90 淘宝 价格 1688 报价 参数 重量 外径`
22. `中国 摆线 关节模组 小厂家 深圳 苏州 常州 杭州 淘宝 1688 价格 型号 外径 重量 扭矩`
23. `オリエンタルモーター DGII60 DGII85 DGII130 モノタロウ 価格 型番 外径 質量 最大トルク`
24. `HIGEN 하이젠알앤엠 HFA 액추에이터 모델명 정격토크 최대토크 직경 무게 기어비`
25. `B3M-SC-1040-A B3M-SC-1170-A B3M-SB-1040-A 価格 円 vstone monotaro`
26. `巨蟹 R48Lite 因克斯 来福 谐波 同川 关节模组 外径 重量 峰值扭矩 减速比 淘宝 价格 元`
27. `FHA-8C-50 FHA-11C-50 FHA-14C-50 RSF-8B RSF-11B RSF-14B rated torque OD backlash harmonicdrive`

</details>

## Blocked Routes

1. **`https://www.taobao.com/list/item/...` (Taobao / 1688 direct item pages):** redirects to Taobao/1688 login & anti-bot gate; resolved via search snippets and public `guangtao.taobao.com` / `b2bwiki` mirrors.
2. **`https://www.orientalmotor.co.jp/ja/products/detail?...`:** HTTP 403 Forbidden to automated HTTP clients; resolved via official L-132 catalog redirect + grounded webshop/MonotaRO citations.
3. **`https://www.plexmotion.com/products/series_CBA-50/products/cba-50fff-t49.php`:** direct HTTP request timed out; resolved via ASPINA parent site (`aspina-group.com`, HTTP 200), Ipros listing, and grounded search results citing `plexmotion.com`.

## Uningested Leads (5)

- **HCFA (禾川科技) cycloid humanoid joint modules (10–140 N·m, 5× overload):** B2B datasheet-gated; no public per-SKU OD/mass/price table (`sohu.com` release summary only).
- **SZKOMO (科盟创新) PEEK+CF composite cycloid (`CR` series):** site (`komorobot.com`) lists PEEK+CF cycloid series without a public per-SKU spec table or qty-1 pricing.
- **SBB Tech (에스비비테크) ROBO Drive `RA14` / `RA17` / `RA20` / `RA32`:** `sbb.co.kr/31/13` outlines integrated harmonic + motor + brake + drive architecture, but per-SKU torque/mass/OD tables sit inside gated PDF catalog downloads.
- **Nidec Smart-FLEXWAVE (axial-flux + FLEXWAVE flat actuator):** Ipros/press announcements only (`nidec.com`), no public SKU table or JPY price.
- **TCDrive (同川精密) `TCM` modules & Leaderdrive `KAS`:** `tc-drive.com` quote-only B2B without public qty-1 pricing or complete spec table.
