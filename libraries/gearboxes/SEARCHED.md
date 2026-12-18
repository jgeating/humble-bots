# What has been searched for gearboxes and reducers

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

7 drops · 5 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| harmonic-makers | searched | 2 | gemini, gemini (antigravity) | 2026-12-17 | 77 | 3 | 150 | no |
| planetary-makers | searched | 2 | gemini, gemini (antigravity) | 2026-12-17 | 50 | 3 | 333 | no |
| cycloid-rv-makers | searched | 1 | gemini | 2026-12-17 | 102 | 2 | 210 | no |
| robotics-shops | searched | 1 | gemini | 2026-12-17 | 48 | 2 | 44 | no |
| marketplaces | searched | 1 | gemini | 2026-12-17 | 4 | 4 | 0 | no |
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

### harmonic-makers (searched)

- **2026-12-17 · gemini · gemini_n_harmonic-makers_20261217**: 61 pages, 132 new records, saturated no. Harmonic Drive Systems CSG (14-65), CSF (8-100), and CSD ultra-flat hollow (20-50) component sets complete from primary PDFs.
  Queries (2): Harmonic Drive Systems CSG CSF catalog Electromate · Harmonic Drive CSD Ultra Flat specsheet
- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 16 pages, 18 new records, saturated no. CSF-ULW sizes 8-20 complete; efficiency read at 20C/2000rpm.
  Queries (1): Harmonic Drive CSF-ULW brochure

### planetary-makers (searched)

- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 16 pages, 106 new records, saturated no. FAULHABER GPT full series ratios plus 10 OMC StepperOnline SKUs with USD card pricing.
  Queries (2): FAULHABER 22GPT 32GPT 42GPT · OMC StepperOnline EG MG HEG
- **2026-12-17 · gemini · gemini_n_planetary-makers_20261217**: 34 pages, 227 new records, saturated no. Neugart PLE, PLHE, WPLE (planetary right-angle), PSNpro (helical precision), and all 20 WGN hollow-shaft hypoid models from official 2026_05_EN PDFs.
  Queries (1): Neugart PLE PLHE WPLE PSNpro WGN catalog 2026_05_EN

### cycloid-rv-makers (searched)

- **2026-12-17 · gemini · gemini_n_cycloid-rv-makers_20261217**: 102 pages, 210 new records, saturated no. Spinea TwinSpin G, GH (hollow), T, H (hollow), M full series plus Nabtesco RV-N, RV-E, RV-C (hollow), RV-CA.
  Queries (2): Spinea TwinSpin G GH T H M catalog 2025 · Nabtesco RV-N RV-E RV-C RV-CA catalog EN

### robotics-shops (searched)

- **2026-12-17 · gemini · gemini_n_robotics-shops_20261217**: 48 pages, 44 new records, saturated no. 16 BaneBots P6S/P7S/P8H planetary gearheads and 28 OMC StepperOnline HHD/HHT/HSS housed harmonic units with live USD card prices.
  Queries (2): BaneBots P6S P7S P8H · OMC StepperOnline HHD HHT HSS harmonic gearbox

### marketplaces (searched)

- **2026-12-17 · gemini · gemini_n_marketplaces_20261217**: 4 pages, 0 new records, saturated no. Probed all four major marketplaces; all four return WAF/403 or login walls to headless/HTTP fetches.
  Queries (4): AliExpress harmonic gearbox · Amazon planetary NEMA23 · eBay harmonic drive · Misumi gearheads

