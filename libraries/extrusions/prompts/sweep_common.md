# Closed aluminium profile sweep brief (common part)

Goal: find closed rectangular or square aluminium hollow profiles with longitudinal bores or screw channels in the
corners (pneumatic cylinder barrel profiles such as ISO 15552 / ISO 6431 tubes, tie-rod or corner-hole profiles,
closed structural profiles) that the owner could buy as stock to build actuator housings. Open T-slot / 80/20-style
profiles are out. Real, sourced numbers and buying routes beat volume.

Rules for every library (sourcing, blocked sites, output envelope, validation, summary):
`libraries/common/prompts/sweep_rules.md`; read it first. Then `libraries/extrusions/SCHEMA.md`
(record format) and `libraries/extrusions/COVERAGE.md`.
Your space is named below.

This library's notes:
- One record per profile size (bore 32, 40, 50 ... are separate records). Fill every geometry number the page or
  drawing gives: outer size, bore, wall, corner hole diameter and whether threaded / tap-ready / screw channel,
  alloy and temper, published area, mass per metre, Ix / Iy / Wx / Wy, stock lengths. A dimension read off a
  drawing gets flag `from_drawing:<field>`. Keep the drawing's URL in `drawing`.
- Price: quantity 1, smallest length, normalised per metre in `price_usd_m`, plus `price_orig`, currency and unit.
  `purchase_route`: credit_card (checkout with a card online), rfq (quote only), both, distributor. Add `moq`,
  `ship_region`.
