# Spot check 20261213, AliExpress drop | checker = claude (orchestrator)

The drop holds 1 record, so it was the only one checked. AliExpress item pages redirect (302) to a login wall; recorded as blocked, not retried another way.

| id | check | verdict |
|---|---|---|
| aliexpress_3256811419138154_ecyl_profile | title "45/52/63/75 electric cylinder aluminum profile ... barrel" matches the search row; price 144.09 USD has no size or length, so price_usd_m stays null (correct, not derived); no geometry, alloy or corner-hole data; kind `other` and `borderline:electric_cylinder_profile` are right | consistent with its basis; unusable for the plots until a page can be read |

AliExpress search pages showed complete cylinders, repair kits and round tubes; no bare ISO 15552 square barrel profile was offered. AliExpress is a thin source for this library.
