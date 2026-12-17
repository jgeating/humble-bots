---
owner: electrical
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-11-27, JLCPCB quote tool 2026-11-27/29, tools/pcba/JLCPCB_MANUFACTURABILITY.md]
---

# Stackup choice

**Use it when:** choosing board thickness, layer count or copper weight.
**Result you get:** a stackup the fab builds as standard, named by its stackup code, with the finished copper per layer for the electrical model.

## Steps

1. Open the fab's live quote tool (JLCPCB: cart.jlcpcb.com/quote, no sign-in needed). Enter size, layers, thickness, copper; set "Specify Stackup: Yes" to see the stackup code.
2. List the options the tool offers as standard (no greyed fields, no "subject to review"). A page or search snippet that disagrees with the live tool is stale.
3. Pick the clearest manufacturing option; if two are equal, the thinner board.
4. Copy finished copper per layer from the stackup table (inner 2 oz is thinner than outer at JLCPCB) into the electrical model; rerun anything that depends on copper thickness or flag the hand estimate.
5. Read the price at standard build time for the quantities that matter; note fees separately (expedite, special stackup).
6. Record the result with its evidence tier (order / quote / public page / our rule) in the fab record ([JLCPCB facts](../../../tools/pcba/JLCPCB_MANUFACTURABILITY.md)).

## Check it worked

The stackup code is selectable with no stock warning when the Gerbers are uploaded; the fab record has the date and tier.

## Known limits

- The Gerber viewer and engineer review need a fab account and an order: only the owner signs in.
- Quote-tool evidence (tier Q) is weaker than an order the fab reviewed (tier O).
