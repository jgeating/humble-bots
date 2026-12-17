# robot data collection devices: search coverage and stop rule

Stop rule, `coverage` list format and `saturated` meaning: `../common/SCHEMA_COMMON.md`. The builder totals every
drop's `coverage` into `data/collectors.json` meta and the page's Sources tab.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md)**: generated at every build from the drops, it lists each space's searches so far (who, when, pages read, every query, saturated or not), what was blocked (by the site, or by our own network) and which spaces were never searched. This file holds the strategy and the stop rule; SEARCHED.md is the record of what was done.

## Search spaces (add any you discover; a new space starts open)

| id | space |
|---|---|
| handheld | handheld gripper rigs (UMI, FastUMI, DexUMI, and products built on them) |
| leader-arms | leader and puppet arms (GELLO, ALOHA and Mobile ALOHA kits, Trossen, AgileX Piper leader, Koch, SO-100 leader) |
| wearables | exoskeletons, data gloves and hand trackers sold for robots (Manus, Rokoko, SenseGlove, StretchSense, HaptX) |
| vr-mocap | VR teleoperation kits and motion-capture rigs offered for robot learning |
| open-designs | open designs on GitHub and in papers with a bill of materials |
| makers-asia | makers in Japan, Korea, Taiwan and China |
| shops | online shops and distributors that sell by card |

## Unsearchable spaces

| unsearchable | why |
|---|---|
| cn-taobao | login wall |
