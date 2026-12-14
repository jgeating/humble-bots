# Arm sweep brief (common part)

Goal: collect robot arms (complete serial arms, industrial to hobby) with real, sourced specifications, for a
library the owner uses to position his own actuator work (a Ø70 mm axial-flux motor with a 15:1 cycloid,
about 30 N·m peak) against what arm makers build and charge. Coverage and honesty beat volume.

Rules for every library (sourcing, blocked sites, output envelope, validation, summary):
`libraries/common/prompts/sweep_rules.md`; read it first. Then `libraries/arms/SCHEMA.md` (record
format) and `libraries/arms/COVERAGE.md` (spaces).
Your space is named below. The actuator registry (to link joints) is `libraries/actuators/data/registry.json`
(large; grep it for a vendor name rather than reading it).

This library's notes:
- Price: quantity 1, as listed, with `price_route` and `buy` (cc_direct if a US buyer can pay by card today).
  Most industrial arms are RFQ: say `price_route: "rfq"`, price null. A press or forum price is `forum_quote`.
- One record per model variant that changes a number (reach or payload). Fill joints[] whenever the maker lists
  joint ranges or speeds, with gear type when stated (harmonic = strain_wave).
