# Closed aluminium profiles with corner bores

Owner request 2026-12-13: closed rectangular or square aluminium hollow profiles with longitudinal bores or screw
channels in the corners (ISO 15552 / ISO 6431 cylinder barrels, tie-rod and corner-hole profiles), for actuator
housings. Same layout and rules as the other libraries; the shared steps (merge, flags, coverage, writing data, the page
and its phone layout) are `../common/` (moved there 2026-12-13, values unchanged). Own code: the schema in
`build_extrusions.py` and the section maths in `section.py`.

| File | Role |
|---|---|
| `SCHEMA.md`, `COVERAGE.md`, `prompts/sweep_common.md` | record format, search spaces and stop rule, sweep brief |
| `libraries/extrusions/drops/claude/` | Claude's drops `claude_n_<space>_YYYYMMDD.json` (each agent's drops stay in its own folder) |
| `build_extrusions.py` | merge, plausibility and `implausible:*` flags, spot-check flags, section properties → `data/`, `svg/`, `explorer/` |
| `section.py`, `test_section.py` | exact-section gate, area, Ix, Iy, Wx, Wy with true arcs, to-scale SVG; closed-form tests |
| `reviews/` | spot check (`20261213_spotcheck.md`) and its findings as flags (`*_spotcheck_flags.json`) |
| `explorer/index.html` | bore, corner hole and price vs size; mass vs EI once exact sections exist; colour = alloy, marker = purchase route; hover = the exact section to scale |

    python3 libraries/extrusions/build_extrusions.py --check
    python3 libraries/extrusions/test_section.py
    python3 libraries/common/linkcheck.py libraries/extrusions/data/extrusions.json profiles --strict

**Exact sections only** (owner rule, 2026-12-13). A profile is drawn, and its area, mass and EI computed, only
from the maker's CAD or fully dimensioned drawing, transcribed by one agent and re-derived by another (`section.gate`,
format in SCHEMA.md). The idealised sections drawn before that date (outer rectangle − bore − corner circles, with
estimated hole positions) were removed. Gemini and ChatGPT find and check the maker drawings and file them as drops
in `libraries/extrusions/drops/gemini/` and `libraries/extrusions/drops/chatgpt/`, which the builder reads.

## Shared since 2026-12-13

Drop loading, merge, coverage, plausibility, spot-check flags, link check and the page viewer are now
`../common/` imports (see its README). `section.py` stays here until a second library needs sections.
