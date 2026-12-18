# What has been searched for gearboxes and reducers

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

11 drops · 5 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| marketplaces | searched | 1 | gemini | 2026-12-17 | 4 | 4 | 0 | no |
| harmonic-makers | searched | 3 | gemini, gemini (antigravity) | 2026-12-18 | 101 | 7 | 210 | no |
| planetary-makers | searched | 3 | gemini, gemini (antigravity) | 2026-12-18 | 88 | 8 | 555 | no |
| cycloid-rv-makers | searched | 2 | gemini | 2026-12-18 | 118 | 5 | 237 | no |
| robotics-shops | searched | 2 | gemini | 2026-12-18 | 66 | 6 | 61 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

Every listed space has at least one search.

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| – | | | | | | |

0 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| aliexpress.com | JS SPA gated behind needLogin=!0 account sign-in wall | 2026-12-17 | 1 |
| amazon.com | HTTP 200 AWS WAF anti-bot challenge (2,295 B stub page) | 2026-12-17 | 1 |
| andymark.com | HTTP 429 | 2026-12-17 | 1 |
| ebay.com | HTTP 403 bot challenge | 2026-12-17 | 1 |
| files.omc-stepperonline.com | HTTP 403 (used product HTML pages instead) | 2026-12-17 | 1 |
| gobilda.com | Standalone bevel/worm kits lack efficiency & peak torque ratings; Saturn units are integrated gearmotors | 2026-12-17 | 1 |
| harmonicdrive.net | Spec tables require authenticated/interactive selector rather than static datasheet text | 2026-12-17 | 1 |
| laifualdrive.com | Scanned bitmap PDF (0 extractable text) + Cloudflare/slow JS product pages | 2026-12-17 | 1 |
| revrobotics.com | Modular cartridge SKUs do not publish standalone assembled gearbox peak torque table | 2026-12-17 | 1 |
| us.misumi-ec.com | HTTP 403 automated request block | 2026-12-17 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### marketplaces (searched)

- **2026-12-17 · gemini · gemini_n_marketplaces_20261217**: 4 pages, 0 new records, saturated no. Probed all four major marketplaces; all four return WAF/403 or login walls to headless/HTTP fetches.
  Queries (4): AliExpress harmonic gearbox · Amazon planetary NEMA23 · eBay harmonic drive · Misumi gearheads

### harmonic-makers (searched)

- **2026-12-18 · gemini · gemini_n_harmonic-makers_20261218**: 24 pages, 60 new records, saturated no. Added Leaderdrive LHD ultra-flat hollow (17), Nidec-Shimpo FLEXWAVE WPU housed & WPC component sets (38), and Honpine FHG (5). Confirmed Harmonic Drive CSD publishes multi-variable efficiency curves rather than single catalog %.
  Queries (4): Leaderdrive LHD-14 LHD-17 LHD-20 LHD-25 LHD-32 per-ratio rated peak torque mass OD length · Nidec FLEXWAVE WPU WPC 35 42 50 63 80 per-ratio torque mass OD length · Honpine FHG-14..32 rated torque moment load backlash · Harmonic Drive CSD series single-value efficiency check (curve-dependent only)
- **2026-12-17 · gemini · gemini_n_harmonic-makers_20261217**: 61 pages, 132 new records, saturated no. Harmonic Drive Systems CSG (14-65), CSF (8-100), and CSD ultra-flat hollow (20-50) component sets complete from primary PDFs.
  Queries (2): Harmonic Drive Systems CSG CSF catalog Electromate · Harmonic Drive CSD Ultra Flat specsheet
- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 16 pages, 18 new records, saturated no. CSF-ULW sizes 8-20 complete; efficiency read at 20C/2000rpm.
  Queries (1): Harmonic Drive CSF-ULW brochure

### planetary-makers (searched)

- **2026-12-18 · gemini · gemini_n_planetary-makers_20261218**: 38 pages, 222 new records, saturated no. Added Apex Dynamics AB & PEII (84), Nidec-Shimpo ABLE VRB (36), WITTENSTEIN alpha NP & SP+ (57), Ningbo Zhongda Leader ZB (36), and maxon GP-C (9).
  Queries (5): Apex Dynamics AB042 AB060 AB090 AB115 & PEII 050 070 090 per-ratio T2N mass length efficiency backlash · Nidec-Shimpo ABLE VRB-042 VRB-060 VRB-090 per-ratio nominal max emergency torque weight length · WITTENSTEIN alpha NP 005S 015S 025S 035S & SP 075S per-ratio T2N T2a T2Stop weight efficiency · Ningbo Zhongda Leader ZB060 ZB090 ZB115 per-ratio torque efficiency backlash weight · maxon GP 32 C & GP 42 C per-stage torque efficiency mass length backlash
- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 16 pages, 106 new records, saturated no. FAULHABER GPT full series ratios plus 10 OMC StepperOnline SKUs with USD card pricing.
  Queries (2): FAULHABER 22GPT 32GPT 42GPT · OMC StepperOnline EG MG HEG
- **2026-12-17 · gemini · gemini_n_planetary-makers_20261217**: 34 pages, 227 new records, saturated no. Neugart PLE, PLHE, WPLE (planetary right-angle), PSNpro (helical precision), and all 20 WGN hollow-shaft hypoid models from official 2026_05_EN PDFs.
  Queries (1): Neugart PLE PLHE WPLE PSNpro WGN catalog 2026_05_EN

### cycloid-rv-makers (searched)

- **2026-12-18 · gemini · gemini_n_cycloid-rv-makers_20261218**: 16 pages, 27 new records, saturated no. Added Sumitomo Fine Cyclo UA15-UA35 (17), Sumitomo E-Cyclo ECY-103..107 cobot reducers (9), and OZ Robotics Honpine RV-27 with US card price (1).
  Queries (3): Sumitomo Fine Cyclo F4CF-UA15 UA25 UA35 per-ratio torque OD length hollow bore mass lost motion · Sumitomo E-Cyclo ECY-103 ECY-105 ECY-107 cobot hollow cycloidal specs · OZ Robotics Honpine Flange-Integrated RV-27 cycloidal reducer price & specs
- **2026-12-17 · gemini · gemini_n_cycloid-rv-makers_20261217**: 102 pages, 210 new records, saturated no. Spinea TwinSpin G, GH (hollow), T, H (hollow), M full series plus Nabtesco RV-N, RV-E, RV-C (hollow), RV-CA.
  Queries (2): Spinea TwinSpin G GH T H M catalog 2025 · Nabtesco RV-N RV-E RV-C RV-CA catalog EN

### robotics-shops (searched)

- **2026-12-18 · gemini · gemini_n_robotics-shops_20261218**: 18 pages, 17 new records, saturated no. Added Matex LGU35/LGU75 QDD planetary cartridges (6), ServoCity goBILDA 5103 standalone gearboxes (8), Pololu Tamiya 72001 (1), and OZ Robotics card-priced Honpine strain-wave units (2).
  Queries (4): Matex LGU 35 & LGU 75 bare planetary cartridges ratio torque mass efficiency · ServoCity 5103 Series (goBILDA) standalone planetary gearboxes USD card prices · Pololu Tamiya 72001 planetary gearbox & OZ Robotics Honpine strain-wave card prices · BaneBots P6S/P80 manufacturer efficiency publication check (unpublished per-stage %)
- **2026-12-17 · gemini · gemini_n_robotics-shops_20261217**: 48 pages, 44 new records, saturated no. 16 BaneBots P6S/P7S/P8H planetary gearheads and 28 OMC StepperOnline HHD/HHT/HSS housed harmonic units with live USD card prices.
  Queries (2): BaneBots P6S P7S P8H · OMC StepperOnline HHD HHT HSS harmonic gearbox

