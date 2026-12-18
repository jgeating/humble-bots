# Value score and cost competitiveness

## Value score (first pass, 2026-12-16)

> **Parked (owner, 2026-12-18):** no quotes are being collected for now, so the calibration plan below waits.

The owner asked for a second score beside Fit: which shops are likely to quote competitively with decent lead time
and quality. Small machining job shops should rise; online platforms (Xometry, Fictiv) get no value score. The weights
below are **untested**: they come from how shops price work, not from quotes. They will change once real quotes or the
owner's notes from other work arrive.

Code: `value.py` (`score(r)` returns the score and one reason per point). Shown in the Value column; hover its header
for the summary, open a shop for its own points.

| Signal | Points | Why |
|---|---|---|
| Start | 50 | |
| AS9100, ITAR, ISO 13485, NADCAP, CMMC | −6 each, at most −18 | Paperwork, traceability and audits are priced into every quote |
| ISO 9001 only, or none, with 8+ CNC machines | +8 | A real shop without the heavy-quality overhead |
| Machine mix: share of workhorse (Haas, Fadal, Hurco, Doosan, Brother, Robodrill, standard Mazak/Okuma) vs premium (DMG Mori, Makino, Hermle, Matsuura, Swiss lathes, Integrex/Variaxis-class 5-axis) | +12 (all workhorse) to −12 (all premium) | Machine cost drives the hourly rate |
| Median machine price (machines.py estimates) | under $120k +4; over $400k −6 | Same, measured in dollars where a price is known |
| Pallet pools, robot loaders, bar feeders, FMS, lights-out or unattended running | +8 (one weak hint +4) | Spindle hours without a person: lower cost per part, faster turnaround |
| Each of aerospace, defense, space, semiconductor, medical among its markets | −4 each, at most −14 | Shops that sell to these buyers price for them |
| Automotive or consumer markets, for a shop that machines | +3 | Price-driven buyers; weak signal |
| 10 to 100 staff | +4 | Small enough to want small jobs |
| Over 250 staff | −4 | Overhead per quote |
| No CNC milling or turning | −5 | Value is judged on machined parts first |

Not used yet, on purpose: distance (it is in Fit), reviews (none trustworthy), quoted prices (none collected yet).

## Cost competitiveness: where this is going

A score from signals is a proxy. The real measure is price for a known part. Plan, in order of cost to run:

1. **Reference parts.** A small fixed set of robot parts (a 6061 bracket, a 7075 pocketed plate, a turned steel
   shaft with a keyway, a laser-cut 3 mm plate with bends), each as STEP + drawing with tolerance class and quantity
   (1, 10, 100). Public files in `cad/` once drawn.
2. **Instant-quote baselines.** Quote the set on the instant platforms that give a price without an account or terms
   the owner has not accepted (only those). That gives a market reference price per part and lead time. The owner
   accepts terms and creates accounts, never an agent.
3. **Shop quotes.** The owner (or an agent he approves) sends the same RFQ to a short list of local shops ranked by
   Value; prices and lead times are recorded as `quotes[]` per shop with date, quantity and the reference part.
4. **Calibrate.** Fit the Value weights to the quotes (shop price ÷ platform price). Once a handful of shops have
   quotes, the score becomes "predicted price ratio" with the signals as features.
5. **Rate estimates for the rest.** For shops without quotes, an estimated shop rate from machine mix, region
   (BLS machinist wages by metro area) and certifications, stated as a range with its basis.

Waiting on: the owner's notes from the other session on cost, which will change these steps.
