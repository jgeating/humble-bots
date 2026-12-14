# Arm search coverage and stop rule

Owner, 2026-12-13: build a sourced robot-arm library "mirroring the actuator library". Same rule as the actuators
(`../actuators/COVERAGE.md`): keep searching on later nights until every searchable space is exhausted.
`build_arms.py` totals every drop's `coverage` list into `data/arms.json` meta and the explorer's Sources tab.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md)**: generated at every build from the drops, it lists each space's searches so far (who, when, pages read, every query, saturated or not), what was blocked (by the site, or by our own network) and which spaces were never searched. This file holds the strategy and the stop rule; SEARCHED.md is the record of what was done.

## Search spaces (add any you discover; a new space starts open)

| id | space |
|---|---|
| industrial-west | industrial 6-axis / SCARA makers HQ in Europe and the Americas: ABB, KUKA, Stäubli, Comau, igus robolink, Yaskawa America lines, Mecademic, ... |
| industrial-jp-kr-tw | FANUC, Yaskawa, Kawasaki, Nachi, Denso, Epson, Mitsubishi, Hyundai, Hiwin, Delta, Techman industrial lines |
| industrial-cn | ESTUN, Efort, Siasun, Inovance, Borunte, Turin, Peitian, Step, Huashu (HSR) |
| cobots-west | Universal Robots, Franka, KUKA LBR, FANUC CRX, ABB GoFa/YuMi, Kinova Gen3, Kassow, Neura, Doosan, Rainbow |
| cobots-asia | AUBO, Elite, JAKA, Dobot, Han's, Techman, Flexiv, Rokae, xArm (UFactory), Agile Robots, Elephant |
| research | arms sold for labs: Kinova, Franka FR3, Trossen/Interbotix, ARX, Galaxea, AgileX Piper, WidowX, ViperX, Rethink, Barrett WAM |
| open-hobby | open-source and low-cost arms: SO-100/SO-101, Koch, LeRobot, OpenArm, AR4 (Annin), Moveo, Thor, Dobot Magician, myCobot, uArm, Hiwonder, Waveshare |
| humanoid-mobile | humanoid arms sold as units and mobile-manipulator arms: Unitree, AgileX, Fourier, Realman, Kinova MOVO, Clearpath, Hello Robot Stretch arm |
| aliexpress | stage 1: AliExpress search results and brand stores (EN + CN titles): card checkout, price per unit, the maker behind each listing (owner 2026-12-13; common/prompts/aliexpress_two_stage.md) |
| aliexpress-makers | stage 2: each maker found on AliExpress looked up directly (own site, Alibaba, Made-in-China, 1688) for datasheets, drawings, CAD (owner 2026-12-14) |
| marketplaces | Alibaba, Made-in-China, Amazon, robotshop, eBay new listings |
| region-eu-small | smaller European makers: Igus, Kassow, Productive Robotics, Robotnik, Haddington, Fruitcore horst, Wandelbots, Schunk |

## Unsearchable spaces

| unsearchable | why |
|---|---|
| cn-taobao | login wall |
| cn-1688 | login wall |

## Drop `coverage` list (every drop)

Same format as the actuator library:
`{"space": "cobots-west", "queries": [...], "pages_read": 30, "new_records": 12, "new_fields": 0, "saturated": false, "notes": "..."}`.
`saturated: true` means you went at least two result pages past the last new find and every hit was already in
the registry (`data/registry.json`). Blocked sites (403, 429, login, captcha) go in `blocked`, are never retried
another way, and do not count as searched.

## Stop rule

A space is **exhausted** when two different nights (any agents) report it `saturated` with `new_records: 0` and
`new_fields: 0`. The search stops when every searchable space is exhausted, no drop added a record for three nights
in a row, and every open lead in the drops' `leads` lists is ingested or recorded as a dead end.

## Effort

Kick-off 2026-12-13: Claude up to about 8 % of the weekly limit; later nights per the owner's word.
