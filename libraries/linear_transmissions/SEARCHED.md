# What has been searched for linear transmissions

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

8 drops · 5 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| roller-screw-makers | searched | 2 | gemini, gemini (antigravity) | 2026-12-17 | 98 | 3 | 467 | no |
| ballscrew-tw-jp | searched | 2 | gemini, gemini (antigravity) | 2026-12-17 | 101 | 3 | 254 | no |
| ballscrew-eu-us | searched | 2 | gemini, gemini (antigravity) | 2026-12-17 | 61 | 3 | 27 | no |
| ballscrew-cn-shops | searched | 1 | gemini | 2026-12-17 | 15 | 2 | 27 | no |
| marketplaces | searched | 1 | gemini | 2026-12-17 | 3 | 3 | 0 | no |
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
| aliexpress.com | Dynamic client-side marketplace pricing + inconsistent C7 SFU vendor datasheets | 2026-12-17 | 1 |
| automationdirect.com | HTTP 410 Gone on direct category URL | 2026-12-17 | 1 |
| igus.eu | Client-rendered SPA configurator without static catalog efficiency/load table in HTML | 2026-12-17 | 1 |
| mcmaster.com | HTTP 200 app shell with dynamic spec/price loading and anti-scraping protection | 2026-12-17 | 1 |
| omc-stepperonline.com | HTTP 404 on category path; actuator/screw catalog hosted elsewhere or discontinued | 2026-12-17 | 1 |
| us.misumi-ec.com | Client-rendered VONA configurator; static HTTP returns React shell without spec/price table | 2026-12-17 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### roller-screw-makers (searched)

- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 74 pages, 113 new records, saturated no. Rollvis RV 3.5-23, RVR 8-40, RVI 10.5-28 with direct and backdrive efficiencies.
  Queries (1): Rollvis RV RVI RVR catalog
- **2026-12-17 · gemini · gemini_n_roller-screw-makers_20261217**: 24 pages, 354 new records, saturated no. Complete Ewellix planetary, preloaded, recirculating, and inverted roller screw families (324 SRC/SRF/PRU/PRK/SVC/SVF/PVU + 30 ISR).
  Queries (2): Ewellix roller screws catalog IL-05003/1-EN SRC SRF PRU PRK ISR SVC SVF PVU · KGG planetary roller screw

### ballscrew-tw-jp (searched)

- **2026-12-17 · gemini · gemini_n_ballscrew-tw-jp_20261217**: 16 pages, 223 new records, saturated no. HIWIN FSI (32-100 + Miniature 6-14), FSC, FSH high-lead, and TBI MOTION OFU/DFU precision ground ballscrews.
  Queries (2): HIWIN FSI 32-100 FSC FSH Miniature catalog · TBI MOTION OFU DFU datasheet
- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 85 pages, 31 new records, saturated no. HIWIN FSI 8-25 mm series from catalog p.67.
  Queries (1): HIWIN FSI catalog

### ballscrew-eu-us (searched)

- **2026-12-17 · gemini · gemini_n_ballscrew-eu-us_20261217**: 48 pages, 16 new records, saturated no. 16 Bosch Rexroth machine-tool FFM-E-B/FLM-E-B precision ballscrews with mass_shaft, Rnu stiffness, Tpr0 drag torque, and vmax speed.
  Queries (2): Bosch Rexroth RE 83302 FFM-E-B FLM-E-B · igus dryspin high-helix leadscrew
- **2026-12-17 · gemini (antigravity) · gemini_n_makers-seed_20261217**: 13 pages, 11 new records, saturated no. All 11 RH Torqspline high-efficiency leadscrews (65-72% fwd, 52-70% backdrive) with sleeve nut USD prices.
  Queries (1): Roton Torqspline engineering data

### ballscrew-cn-shops (searched)

- **2026-12-17 · gemini · gemini_n_ballscrew-cn-shops_20261217**: 15 pages, 27 new records, saturated no. 27 distinct KGG GT stock C5/Ct7 miniature ballscrews (GT0805G shares identical envelope/ratings with GT0805).
  Queries (2): KGG GT miniature ballscrew PDF drawings · StepperOnline ball screw catalog

### marketplaces (searched)

- **2026-12-17 · gemini · gemini_n_marketplaces_20261217**: 3 pages, 0 new records, saturated no. Probed major US industrial & marketplace portals; all automated non-browser paths returned JS shells or HTTP 410.
  Queries (3): Misumi US ball screws · McMaster-Carr ball screws · AutomationDirect linear motion

