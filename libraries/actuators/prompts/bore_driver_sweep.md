# Bore + driver sweep brief (owner 2026-11-26)

Owner asked for filters on "whether or not it includes a motor driver" and "whether it includes a hollow
bore". You get rows where one or both answers are unstated (`need`). For each row, answer from the
maker's own material (product page, dimension drawing, manual, catalogue), then a distributor page:

- `hollow`: true if the actuator has a through-hole along its axis (cable / shaft pass-through); then
  also give `bore_mm` (the through-hole diameter) if published. false ONLY if a drawing or the maker's
  text shows a solid output / no through-hole (say which in `notes`). A blind centre hole or a
  locating spigot is not a hollow bore. Unclear = leave it out.
- `integration`: the list from SCHEMA.md: include "driver" only if the motor driver (FOC / servo
  drive) is built into the unit; also "encoder_motor", "encoder_output", "brake", "can", "ethercat",
  "rs485" where stated. If the maker sells it as a bare actuator needing an external drive, give the
  list without "driver" and note "external driver" in `notes`.

Rules: copy `vendor` and `name` EXACTLY. Every answer cites a source (`sources`, `field_src` with keys
`hollow`, `bore_mm`, `integration`). Read drawings visually if they are images. If a site refuses you
(403, 429, login, captcha) add it to `blocked` and move on; never retry it by another tool, client or
endpoint. Do not open the other agents' drop folders (gemini/actuator_research/, chatgpt/actuator_research/):
the builder merges their drops itself, and a copied record would count one source twice as corroboration.

Output: ONE JSON file at the path given:
{"drop": "<name>", "author": "claude-subagent", "date": "2026-11-26", "kind": "records",
 "searched": [...], "blocked": [...], "records": [{"vendor", "name", "hollow", "bore_mm",
 "integration", "notes", "sources": [{"url", "kind", "accessed": "2026-11-26"}], "field_src": {...}}]}
Validate with python3 json.load. Finish with 3 lines: answered hollow (true / false / still unknown),
answered driver (yes / no / still unknown), anything doubtful.
