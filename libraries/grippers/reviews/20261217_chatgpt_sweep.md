# First gripper sweep · 17 December 2026

The four drops added **351 distinct variants from 14 makers** to an empty library. All 351 IDs survived the build. Of those, 147 have the stroke or joint count, grip force and image needed for comparison. That includes 65 with mass, closing time and payload as well. The drops carry the sweep date in their filenames and 18 December 2026 as the source access date.

## Coverage

| Search space | Pages read | Added | Makers and variants | Saturated |
|---|---:|---:|---|---|
| makers-industrial | 200 | 211 | SCHUNK 107, Zimmer Group 23, Gimatic 20, SMC 20, Schmalz 20, Festo 16, Weiss Robotics 3, Piab 2 | No |
| makers-asia | 60 | 95 | IAI 62, DH-Robotics 33 | No |
| makers-cobot | 43 | 41 | OnRobot 16, Weiss Robotics 13, Robotiq 12 | No |
| shops | 8 | 4 | ServoCity 3, Pololu 1 | No |

All four spaces still have leads. Examples include additional SCHUNK EGK and EGU variants, DH-Robotics PGEA and low-cost servo kits. IAI's chart repeats the parallel model codes for two side-mounted rotary chucks, so RTCKSRE and RTCKMRE remain open. The sweep did not search hands, open designs or marketplaces. The coverage plan lists Taobao as login-only.

The 17 sellers account for 309 maker listings and 42 reseller listings. The table groups resold products by their actual maker. The [generated gap report](gaps.md) groups them by seller. Public shops listed **38 quantity-one prices** across ZTEC (15 EUR listings), The Pneumatic Store (10 USD), Fairino USA (9 USD), ServoCity (3 USD) and Pololu (1 USD). Private checkout eligibility remains unverified.

## Access limits

The [search log](../SEARCHED.md) records each host and reason. No refused host was retried.

| Result | Hosts or affected listings |
|---|---|
| HTTP 403 | www.dh-robotics.com, www.festo.com, www.ia.omron.com, www.robotshop.com, www.digtaitechwarehouse.com, docs.rs-online.com, uk.rs-online.com, media-pim.rubix.com, gimatic.s3.eu-central-1.amazonaws.com, iawpcontupl.s3.us-west-2.amazonaws.com |
| HTTP 429 | www.hiwonder.com, shop.elephantrobotics.com, thinkbotsolutions.com |
| Robots restrictions | www.waveshare.com disallowed ChatGPT-User. The sweep also stopped at the GPTBot restrictions on www.smcusa.com and www.smcworld.com. |
| Partial access | www.schmalz.com required login for prices. Product sitemap sections 4–16 on www.zimmer-group.com returned HTTP 202 without listings. The MPLM1630 listing on thepneumaticstore.com returned HTTP 409. |
| Network error | assets.robotiq.com did not return an HTTP response. |

## Five biggest gaps for comparing small-arm tools

1. **Prices and purchasing.** 313 variants lack a public price. Of those, 149 have a quote route, 54 point to distributors and 110 have no documented route.
2. **Mounting and control.** 329 lack a mounting interface, 179 lack bus or I/O details and 121 lack a nominal voltage. Some tools are pneumatic or passive. A generic flange description still needs a bolt pattern before installation.
3. **Force ratings.** 119 lack a total grip force. No source established a separate transient peak for a filed variant. For adjustable grippers the recorded total uses the upper operating setting where published. Verify duty limits before assuming it can be held indefinitely. Per-finger values for SMC and DH-Robotics remain in notes.
4. **Wrist load.** 187 lack a workpiece payload and 15 lack tool mass. A gripper's own load rating can exceed what the arm can carry after accounting for the gripper, fingers and adapter.
5. **Closing performance.** 149 lack a closing time and 78 lack linear repeatability. The notes distinguish short test moves from full travel and preserve angular repeatability in degrees. A cycle rate alone cannot establish closing time.

## Checks

The build passed and the [strict offline link check](linkcheck.md) found zero problems. All numeric inputs have source references. No record has independent T4 corroboration. The builder flagged one unusually low mass. [ServoCity's Sub-Micro listing](https://www.servocity.com/sub-micro-gripper-kit/) confirms 4.7 g for the kit without a servo, so the record retains 0.0047 kg and the warning.
