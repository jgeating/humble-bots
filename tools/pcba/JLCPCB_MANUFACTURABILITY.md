# JLCPCB manufacturability: what we know and how we know it

Living record, started 2026-11-29. Add to it after every quote, order, engineering question and delivery. JLCPCB's
standard offer drives board choices (owner, 27 Nov: "JLCPCB manufacturability should be the driver").

Evidence, strongest first. Every fact below is tagged with its tier.
- **O**: an order JLCPCB reviewed or built for us.
- **Q**: JLC's quote tool, read live (cart.jlcpcb.com, no order placed).
- **P**: JLC's public pages (capabilities, impedance).
- **R**: our own rules, not yet tested by JLC.

## 1. Orders so far (tier O)

| Order | Board | Placed | JLC review | Questions from JLC | Shipped |
|---|---|---|---|---|---|
| W2026101112002244, lamp knob controller rev E, turnkey | 4-layer, 1.6 mm, 1 oz | 10 Oct | approved 11 Oct | none | 17 Oct (DHL) |
| W2026111605119648, Penny RCB3-CR, PCB + Standard assembly, 5 pcs | 6-layer, 1.6 mm, outer 1 oz / inner 0.5 oz, JLC06161H-3313, ENIG, black, 0.2 mm vias, epoxy filled and capped | 15 Nov | PCB and SMT approved 15 Nov | one, on assembly (below) | 27 Nov (UPS) |

Sources: JLC's emails to the owner (order review, engineering question, placement, X-ray, shipping); Penny details in
`projects/penny-rcb/redesign/production/QUOTE.md`; lamp in `gemini/projects/lamp/pcba/releases/revE-ordered-2026-10-10/`.

## 2. Lessons from the orders

1. **Bare-board review has never raised a question** (O, 2 of 2, including a 6-layer with 0.2 mm vias). Boards drawn
   inside JLC's standard rules go straight through.
2. **The one engineering question was diode polarity** (O, Penny, 17 Nov). JLC's assembly engineer could not tell the
   polarity of D201–D204, D104 and D105 from the files and held the SMT order until the owner confirmed from their 2-D
   picture. The owner answered 9 minutes later and production went on the same day.
   - Rule: mark every polarised part unambiguously, with the cathode bar on the silkscreen, pin 1 = cathode in the
     footprint, and the CPL rotation checked against JLC's placement preview before paying.
   - Rule: watch the inbox for a day after ordering. A question stops the order until it is answered.
3. **Parts placement has to be confirmed within 72 hours**, or the order goes into production unconfirmed (O, JLC's
   email of 17 Nov). Penny was ordered with "Do not confirm automatically" ticked.
4. **The quote tool decides things the design records got wrong** (Q, Penny, 15 Nov; details in its QUOTE.md):
   - 0.2 mm via holes cost $39 on that order: the hole size, plus a 4-wire Kelvin test and TG155 material that JLC
     switches on with it. JLC prices the drill, not the pad.
   - Some parts are Standard-assembly only. A black mask greys out Economic assembly altogether.
   - The stackup has to be chosen ("Specify Stackup: Yes"). Otherwise the prepreg is not the one the design assumed.
   - Edge rails are added on the edges JLC chooses.
   - Tariff is collected at checkout (35 % on PCB and SMT in 2026).
5. **Lead time, order to ship:** about 7 days for the lamp, 12 days for Penny (6-layer, assembly, X-ray) (O).


## 4. Eight-layer boards (asked 29 Nov)

What we know:
- **P:** JLC lists 1–32 layers, 1.2 mm boards, and 2 oz outer and 2 oz inner copper for multilayer boards.
- **P:** 6 layers and up are ENIG or OSP only, with epoxy-filled and capped vias by default.
- **P:** the public stackup tables stop at 6 layers. No 8-layer 2 oz table is published.
- **Q (27 Nov, read by a subagent, not re-checked):** the quote tool offered 8-layer 2 oz at 1.2 mm as stackup
  JLC081222-106 (0.089 mm between inner layers). For a 66 × 66 mm board: $327 for 20, $459 for 100, $1,020 for 500.
  1.6 mm was $276 / $409 / $970. 8-layer 2 oz was not offered below 1.2 mm.
- **P:** heavy copper "typically require DFM review"; that note is about 3 oz and up.
- **O:** our nearest experience is Penny, a 6-layer, approved without questions. We have never ordered 8 layers or
  2 oz inner copper.

**Live quote, 29 Nov (tier Q, read by Claude in the quote form, no sign-in, no files uploaded, 82 × 82 mm, green,
standard build time, order totals in USD before shipping and tariff):**

| Board | 5 | 20 | 50 | 100 | 500 | Build |
|---|---:|---:|---:|---:|---:|---|
| 8-layer 1.2 mm, 2 oz outer and inner, JLC081222-106, OSP, epoxy filled and capped vias | 244 | 342 | 408 | 536 | 1,404 | 7–9 days |
| 4-layer 0.8 mm, 2 oz outer and inner, JLC040822-3313, lead-free HASL, plugged vias | 84 | 132 | 187 | 331 | 1,135 | 3–6 days |

- 8 layers moves the board to JLC's "Advanced PCB" line. "Specify Stackup" is forced on. Two stackups are offered:
  - JLC081222-106: 0.070 outer, 0.061 on all six inner layers, 0.10 cores, 106 prepreg.
  - JLC081222-1080A: the same, with 1080 prepreg under the outer layers.
  Both are labelled "special stackup", with no Economic assembly.
- 2 oz inner copper is greyed out on 8 layers at 0.8 and 1.0 mm. It starts at 1.2 mm.
- Fixed costs on the 8-layer: engineering fee $149 (from 20 pcs; folded into a $90 offer at 5), stackup fee $83–138,
  2 oz surcharges. The form notes that 8+ layers require the 4-wire Kelvin test.
- At 4 layers with 2 oz, "Tented" vias are greyed out; vias are plugged by default.

**Confidence: medium.** JLC lists it and the quote tool offers it at Ø82 today, but we have not ordered one. The coil-board
specifics have had no engineer review: 2 oz inner copper on every layer, about 300 vias, a full copper fill and
internal cut-outs.

To raise it to high:
1. **Q:** upload the real 8-layer Gerbers (when drawn) and record whether the parsed outline, drill count and stackup
   still price as above without a warning.
2. **O:** order 5 coil boards ($244). It is the only way to get an engineer review, and it gives real boards to
   measure (copper thickness, via resistance, flatness).

## 5. How to use this file

- Before choosing a stackup, layer count, copper weight or drill: check section 3, then the quote tool (tier Q), and
  write the result here with its date.
- After every order: add a row to section 1, with any question from JLC and its answer.
- Related: `.claude` memory `reference-pcb-via-rules-prices` (vendor survey of 26–27 Nov),
  `feedback-jlc-drives-board-choices`.
