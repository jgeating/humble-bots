# Gearboxes and reducers: search coverage and stop rule

Stop rule, `coverage` list format and `saturated` meaning: `../common/SCHEMA_COMMON.md`. The builder totals every drop's `coverage` into `data/gearboxes.json` meta and the page's Sources tab.

**Before any new search, read [`SEARCHED.md`](SEARCHED.md).** Start from the vendor master (`../vendors/data/vendors.json`, category `gearbox`, 82 seeded entries). Fill L1 for every variant of a maker's series before opening a new maker.

## Search spaces (add any you discover; a new space starts open)

| id | space |
|---|---|
| harmonic-makers | Strain-wave makers: Harmonic Drive Systems (JP/US/DE), Leaderdrive, Laifual, KOFON, JUXIE, CTKM, HDS, Han's Motion, Guohua, Cone Drive |
| planetary-makers | Precision planetary makers: Neugart, Apex Dynamics, Wittenstein, Nidec-Shimpo, Maxon, Faulhaber, Stober, GAM, Onvio, Liming, ZHAOWEI |
| cycloid-rv-makers | Cycloidal & RV makers: Nabtesco, Spinea, Sumitomo Fine Cyclo, Nidec Drive, Chietom, Guohua, Changwei, Guangdao |
| robotics-shops | Direct robotics suppliers: AndyMark, BaneBots, goBILDA, REV, RobotShop, Misumi, McMaster-Carr, AutomationDirect |
| marketplaces | AliExpress, Alibaba, Made-in-China, Amazon: find factories, record the store, trace to maker |

## Unsearchable spaces

| unsearchable | why |
|---|---|
| cn-taobao | login wall |
