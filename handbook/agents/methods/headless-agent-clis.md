---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [agent CLI trials 2026-11-10 to 2026-12-16]
---

# Starting other models headless

**Use it when:** one agent needs another model to review, research or answer without the owner pasting.
**Result you get:** a reply file or JSON you can read back, inside a time and budget limit.

Start another model only when the project rules allow it (many projects need an explicit owner command such as `/crosscheck`; see [crosscheck](../../../skills/crosscheck/SKILL.md)).

## ChatGPT: Codex CLI

1. `codex exec -s read-only|workspace-write -C <worktree> --skip-git-repo-check -o <last.txt> "<prompt>"`.
2. Web research: `codex --search exec ...` (`--search` is a top-level flag, before `exec`). One trial: ~750 searches in 45 min; non-English queries work.
3. Top model: `-m <model> -c 'model_reasoning_effort="xhigh"'`; available ids are in `~/.codex/models_cache.json`.
4. Run it in the background: a ranking-size task takes ~5 min; a 120-file review took ~30 min and ~0.5 M tokens.
5. Call it only through a budget-guard wrapper; the wrapper's "deferred" exit code means stop: don't retry, use the raw binary or switch accounts.

## Gemini: Antigravity CLI (`agy`)

1. Headless: `agy -p "<prompt>" --output-format json`; resume with `--conversation <id>`. It has no shell: say so in the prompt.
2. Sign-in must show the subscription: `agy usage` lists the 5-hour and weekly buckets.
3. Allow MCP tools explicitly in its settings, or headless calls soft-deny them.
4. Role agents: generated templates loaded through `.agents/agents.json`; start one with `agy --agent <role>`.

## Claude: Claude Code headless

`claude -p` with a narrow tool allowlist (read tools + room tools for a waker turn). Resume the role's own conversation rather than starting cold.

## Check it worked

The reply file is non-empty and answers the prompt; the budget log shows the call.

## Known limits

- Codex's sandbox can't write `.git`: the calling agent commits afterwards, quoting the agent's final message.
- Gemini CLI free-tier traps: see [gotchas](../gotchas.md).
