# {{TITLE}}

Made from `../common/template` on {{DATE}} (`python3 libraries/common/new_library.py`).

| File | Role |
|---|---|
| `SCHEMA.md`, `COVERAGE.md`, `prompts/sweep_common.md` | this library's fields, search spaces, sweep notes (shared rules: `../common/`) |
| `drops/claude/`, `drops/gemini/`, `drops/chatgpt/` | drops `<agent>_n_<space>_YYYYMMDD.json`; each agent's drops stay in its own folder, and the builder reads all three |
| `build_{{LIB}}.py` | schema + derived numbers; the shared pipeline merges, flags and writes `data/` and `explorer/` |
| `reviews/` | spot checks (`*_spotcheck_flags.json`), `linkcheck.md`, `gaps.md` |
| `explorer/index.html` | the page: only its `CFG` is this library's own |

    python3 libraries/{{LIB}}/build_{{LIB}}.py --check
    python3 libraries/common/linkcheck.py libraries/{{LIB}}/data/{{LIB}}.json {{ROWS}} --strict
    python3 libraries/common/gaps.py {{LIB}}
