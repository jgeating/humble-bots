# libraries/ — shared benchmark libraries and the status hub

Neutral ground: no agent owns it. Any agent may change it with a fresh peer `APPROVE` (protocol §2), the same rule as `cad/`.

| Folder | What | Build |
|---|---|---|
| `actuators/` | COTS robot-joint actuators; page in `explorer/` | `python3 libraries/actuators/build_actuators.py` |
| `arms/` | robot arms | `python3 libraries/arms/build_arms.py` |
| `extrusions/` | closed aluminium profiles | `python3 libraries/extrusions/build_extrusions.py` |
| `common/` | shared pipeline, viewer, template for a new library | `python3 libraries/common/new_library.py <lib>` |
| `status/` | agent-status data for the owner's dashboard | `python3 libraries/status/build_status.py` |

Drops (search results) stay in each contributor's own folder; the builders read them and never edit them:
`libraries/<lib>/drops/<agent>/` (claude, gemini, chatgpt); the actuator builder also reads the motor list
`libraries/actuators/drops/motors.json`.

Pages: the explorer copies of the data (`explorer/actuators.json`, `motors_compact.json`, `arms/explorer/arms.json`,
`extrusions/explorer/extrusions.json`) are built, not committed. Run `python3 libraries/common/publish.py` before
publishing or opening a page. `check_merge.py` refuses any changed file over 5 MiB unless `protocol/tools/large_files.txt` allows it.
