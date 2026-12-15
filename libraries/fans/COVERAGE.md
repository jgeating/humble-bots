# Cooling fans and blowers: search coverage and stop rule

Stop rule, `coverage` list format and `saturated` meaning: `../common/SCHEMA_COMMON.md`. The builder totals every
drop's `coverage` into `data/fans.json` meta and the page's Sources tab.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md).** Makers come from the vendor master
(`../vendors/data/vendors.json`, category `fan`): stage 1 lists them, stage 2 narrows, stage 3 goes deep here.
Fill L1 for a maker's whole range before opening a new maker (owner 2026-12-15).

## Search spaces (add any you discover; a new space starts open)

| id | space |
|---|---|
| makers-tw-jp | Taiwan and Japan makers: Sunon, Delta, AVC, Adda, Yate Loon, Nidec, Sanyo Denki (San Ace), Minebea, ... |
| makers-west | Europe and the Americas: ebm-papst, Noctua, Orion, Comair Rotron, Mechatronics, ... |
| makers-cn | Chinese makers, found directly or through AliExpress / Alibaba stores, then traced to the factory |
| distributors | Digi-Key, Mouser, RS, Farnell, LCSC: parametric tables and datasheet links for every brand carried |
| marketplaces | AliExpress, Alibaba, Made-in-China, Amazon: find makers, record the store, go to the source |

## Unsearchable spaces

| unsearchable | why |
|---|---|
| cn-taobao | login wall |
