# Spot check 20261213, AliExpress drop | checker = claude (orchestrator) | 5 records of claude_n_aliexpress_20261213.json

AliExpress item pages return 302 to a login / cookie-sync wall: recorded as blocked in the drop, not retried another way. All 35 records come from search-result text (`summary_only`). Checks compare the AliExpress price with the maker or distributor price already in the registry. No drop edited. The actuator builder keeps the earlier price as `price_usd` and files the AliExpress price under `price_alt`, so these flags live here (the actuator builder does not read a flags file and was not changed).

| record | AliExpress USD | registry USD (route) | verdict |
|---|---|---|---|
| CubeMars AK80-9 V3.0 KV100 | 702.58 (search page for "t-motor ak80") | 479.90 (official store) | flag: +46 %, price-to-listing mapping from search summary; may include a driver or be a reseller markup |
| DAMIAO DM-J6006-2EC | 370.11 (search page) | 150.00 (distributor) | flag: 2.5x, likely a different bundle or variant; not trusted |
| MyActuator RMD-X12-P20-320-E | 2,087.00 (search page) | 719.44 (distributor) | flag: 2.9x; new record shows the AliExpress price as its only price |
| RobStride 05 | 97.59 | 180.00 (distributor) | flag: about half; may be the EduLite 05 or a deposit / partial listing |
| Xiaomi CyberGear micromotor | 130.62 (item page) | 169.00 (distributor) | plausible (-23 %) |

Takeaway: AliExpress search-page prices for actuators scatter from 0.5x to 3x the maker price. Treat them as leads to read once a page can be opened, not as list prices.
