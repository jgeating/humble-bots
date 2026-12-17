# robot grippers: search coverage and stop rule

Stop rule, `coverage` list format and `saturated` meaning: `../common/SCHEMA_COMMON.md`. The builder totals every
drop's `coverage` into `data/grippers.json` meta and the page's Sources tab.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md)**: generated at every build from the drops, it lists each space's searches so far (who, when, pages read, every query, saturated or not), what was blocked (by the site, or by our own network) and which spaces were never searched. This file holds the strategy and the stop rule; SEARCHED.md is the record of what was done.

## Search spaces (add any you discover; a new space starts open)

| id | space |
|---|---|
| makers-cobot | gripper makers for cobots and research robots (Robotiq, OnRobot, Schunk Co-act, Zimmer, DH-Robotics, Weiss, ROBOTIS, AgileX) |
| hands | dexterous hands (Inspire, Psyonic, Shadow, Unitree, Linkerbot, Sharpa, Wuji, Ability, open hands such as LEAP and Allegro) |
| makers-industrial | industrial electric and pneumatic ranges (Schunk, Festo, SMC, Zimmer, Gimatic, Destaco, Piab vacuum) |
| makers-asia | makers in Japan, Korea, Taiwan and China |
| open-designs | open-source grippers and hands on GitHub and in papers |
| shops | online shops and distributors that sell by card |
| marketplaces | AliExpress, Alibaba, Made-in-China, Amazon, eBay new listings |

## Unsearchable spaces

| unsearchable | why |
|---|---|
| cn-taobao | login wall |
