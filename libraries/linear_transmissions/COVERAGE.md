# Linear transmissions: search coverage and stop rule

Stop rule, `coverage` list format and `saturated` meaning: `../common/SCHEMA_COMMON.md`. The builder totals every drop's `coverage` into `data/linear_transmissions.json` meta and the page's Sources tab.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md).** Start from the vendor master (`../vendors/data/vendors.json`, category `linear_motion`, 92 seeded entries). Focus on ballscrews and planetary roller screws; skip leadscrews unless published forward efficiency exceeds 60%.

## Search spaces (add any you discover; a new space starts open)

| id | space |
|---|---|
| roller-screw-makers | Planetary & inverted roller screw makers: Rollvis/GSA, Ewellix/SKF, Bosch Rexroth (PLSA), Exlar, Moog, Creative Motion Control, Umbra, Guohua, Seenpin, Nous Robot, Nanjing Gongyi |
| ballscrew-tw-jp | Taiwan & Japan ballscrew makers: HIWIN, THK, NSK, TBI Motion, PMI, KSS, Kuroda, ISSOKU |
| ballscrew-eu-us | Europe & US ballscrew & high-eff. leadscrew makers: Bosch Rexroth, Steinmeyer, Schaeffler/INA, Thomson, Nook, Helix, Kerk (>60% eff. only) |
| ballscrew-cn-shops | Chinese makers & robotics suppliers: Hanjiang, Best Precision, Lishui Jialida, Misumi, AutomationDirect, McMaster-Carr |
| marketplaces | AliExpress, Alibaba, Made-in-China: find screw factories, trace to maker |

## Unsearchable spaces

| unsearchable | why |
|---|---|
| cn-taobao | login wall |
