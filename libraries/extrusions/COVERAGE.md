# Closed-profile search coverage and stop rule

Same rule as the actuator library (`../actuators/COVERAGE.md`). `build_extrusions.py` totals every drop's
`coverage` list into `data/extrusions.json` meta and the explorer's Sources tab.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md)**: generated at every build from the drops, it lists each space's searches so far (who, when, pages read, every query, saturated or not), what was blocked (by the site, or by our own network) and which spaces were never searched. This file holds the strategy and the stop rule; SEARCHED.md is the record of what was done.

## Search spaces (add any you discover; a new space starts open)

| id | space |
|---|---|
| pneumatic-oem | cylinder makers that sell barrel profile: Festo, SMC, Airtac, Camozzi, Parker, Aventics/Emerson, Norgren/IMI, Metal Work, Univer, Pneumax, Bimba, Mindman, Chelic, STNC, Easun |
| pneumatic-tube-cn | Chinese and Indian barrel-tube extruders and distributors (Ningbo, Zhejiang, Jiangsu makers; Made-in-China / Alibaba listings; Indian pneumatic tube makers) |
| pneumatic-tube-eu | European barrel-tube suppliers and kit sellers (Germany, Italy, Poland, Turkey, UK) |
| metals-shops | online metals shops that sell by card: Misumi, Metals Depot, OnlineMetals, McMaster-Carr, Speedy Metals, Aluminium Warehouse, Metals4U, Alu-Verkauf, RS, Mouser |
| extrusion-catalogs | standard-section catalogues of extruders: Hydro, Alumil, Bonnell, Kaiser, Sapa, Gutmann, Profilbau, Alu-Profil sellers with closed corner-hole sections |
| custom-extruders | extruders that quote small runs (die + short run): Chinese, Indian, US, EU job extruders with stated MOQ / die cost |
| aliexpress | stage 1: AliExpress search results for cylinder barrel tube and closed corner-hole profile, sold by length with card checkout; the maker or store behind each (owner 2026-12-13; common/prompts/aliexpress_two_stage.md) |
| aliexpress-makers | stage 2: each maker or store found on AliExpress looked up directly (own site, Alibaba, Made-in-China, 1688) for section drawings, CAD, alloy (owner 2026-12-14) |
| marketplaces | Amazon, eBay, Alibaba, Made-in-China, IndiaMART listings of barrel profile by the metre |
| vendor-list | the vendor master's extrusion vendors, one by one by tier ([VENDORS.md](VENDORS.md), brief [prompts/vendor_sweep.md](prompts/vendor_sweep.md)); added 2026-12-15. Exhausted when every A/B/C/D row is visited once |

## Unsearchable spaces

| unsearchable | why |
|---|---|
| cn-taobao | login wall |
| cn-1688 | login wall |

## Drop `coverage` list (every drop)

`{"space": "pneumatic-oem", "queries": [...], "pages_read": 25, "new_records": 9, "new_fields": 0, "saturated": false, "notes": "..."}`.
`saturated: true` means two result pages past the last new find with every hit already in `data/registry.json`.
Blocked sites (403, 429, login, captcha) go in `blocked`, are never retried another way, and do not count as searched.

## Stop rule

A space is **exhausted** when two different nights report it `saturated` with `new_records: 0` and `new_fields: 0`.
The search stops when every searchable space is exhausted, no drop added a record for three nights in a row, and every
open lead is ingested or recorded as a dead end.

## Effort

Kick-off 2026-12-13: Claude up to about 4 % of the weekly limit.
