# Stage 2 plan: evaluate and narrow (proposed 2026-12-15; starts only when the owner opens the gate)

Stage 1 ended with 1,036 vendors (`data/vendors.json`). Stage 2 makes each entry trustworthy, then cuts the list.
Extrusion and fan vendors go first, because those libraries start from this list.

## 1. Make every entry trustworthy (one cheap pass per vendor)

| Work | Count now | How |
|---|---|---|
| Confirm the website | 255 flagged `website_unverified`, 514 with no website | one fetch of the vendor's own site; record the page that shows it |
| Settle the role | 206 `role_unknown` (mostly vendors seeded from the actuator and arm libraries) | about/contact/factory page: maker, reseller or both; an Alibaba "manufacturer" badge alone is not proof |
| Trace resellers to makers | 247 distributors; `maker_behind` thin | brand pages and line cards; each maker found becomes its own entry |
| Country | 61 unknown | imprint or contact page |
| Re-check entries listed from memory | 30 `unsourced` | find a page that names them, or drop them |
| Brands carried, how data is reached | all null | `brands`; `data_access` = public datasheets / login / RFQ only / card-buyable |

Leads (129) get one step deeper each revisit and stay leads until pinned down.

## 2. Fill the holes the stage-1 searches reported

- Western makers still missing: PMI, TBI, Firgelli, Actuonix (linear); Copley, Elmo, Roboteq (drives); OnRobot (grippers).
- Japan and Korea searched in their own languages (Marutsu, Kondo Kagaku, Vstone, Eleparts); European industrial
  (Norelem, Ganter, Kipp, Mädler, HPC Gears); Latin American shops.
- Chinese factories behind the AliExpress stores (fans: Winsinn, Wathai, HXHT; extrusion: Ningbo / Yueqing
  T-slot and cylinder-tube factories; LiPo: Tattu, Ovonic, GNB, CNHL).

## 3. Blocked in the cloud → candidates for the workstation's real browser (only these)

Made-in-China factory and search pages (403), Digi-Key fan filter (403), Mouser and Newark fan pages (timeout),
rcdrone.top (403), openelab.io and aifitlab.com (429), GlobalSpec (403). No logins or terms are needed for any of them.

## 4. Narrow

Proposed keep rule, for the owner to change: relevant to a current part (the current actuator design, extrusions, fans,
sensing/compute for the arm), **and** either a real maker or a reseller that sells small quantities by card with
public data. Everything else moves to `status: drop` (kept, hidden by default), never deleted. The owner's Flag
verdicts on the page override the rule.

## 5. Link the libraries

Give extrusion, fan, actuator and arm records a `vendor_id`, matched through the builders by name and alias, and
show each vendor's library record count on the page.
