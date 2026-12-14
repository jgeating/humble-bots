# Spot check 20261213, AliExpress drop | checker = claude (orchestrator) | 5 records of claude_n_aliexpress_20261213.json

AliExpress item pages return 302 to a login / cookie-sync wall, so no listing page could be read; recorded as blocked in the drop and not retried another way. These checks compare each record with its own search-snippet basis, with the maker-sourced records already in the registry, and with published maker specs where known. No drop edited; findings ride on the records as flags via 20261213_aliexpress_spotcheck_flags.json.

| id | field | recorded | check | verdict |
|---|---|---|---|---|
| fairino_fr5 | payload / reach / repeatability | 5 kg / 922 mm / 0.02 mm | matches FAIRINO's published FR5 figures; repeatability basis is an AliExpress AI article, not the maker | confirmed (values), basis weak |
| fairino_fr5 | price_usd | 1,574.29 | seller listings span 597 to 4,429 USD and some are rebranded (RANCLAI, HWINT); the low end cannot be a complete arm + controller | flag: price may be a partial bundle |
| wlkata_mirobot | payload_kg | 0.5 (title) | open-hobby drop and RoboDK give 0.25 / 0.2 kg; builder already flags the conflict | differs |
| wlkata_mirobot | price_usd | 2,407.12 | about 2x the maker's education-kit list price seen in earlier sweeps; listing bundle unknown | flag: bundle unclear |
| yahboom_dofbot_jetson_nano | id | merged into yahboom_dofbot | Jetson Nano variant (339 USD) folded into the base DOFBOT record by dup key; prices now describe different bundles | flag: variant merged |
| unbranded_ar3_6axis_1_9kg | reach_mm | 629 | equals the Annin AR3 published reach, consistent with an AR3 clone | confirmed |
| unbranded_ar3_6axis_1_9kg | payload_kg | 1.9 | seller claim; open-source AR3 builders report well under 1 kg | flag: seller claim |
| elephant_mycobot_280_m5 | price_usd | 699 | equals Elephant's own store price for the 280 M5 | confirmed |
