# SETUP.md — one worktree per agent

Three agents editing one working tree clobber each other's uncommitted files and fight over `.git/index.lock`. Each agent gets its own worktree of the same repository; the owner keeps the main checkout (`~/git/geats`) on `main`.

```bash
bash protocol/tools/setup_worktrees.sh      # creates ~/git/<repo>-wt/{claude,gemini,chatgpt}
```

Each worktree starts on `<agent>/main` (a tracking branch of `origin/main` for convenience); topic work happens on `<agent>/<topic>` branches created from `origin/main`.

- Point Antigravity at `~/git/<repo>-wt/gemini`, Codex at `~/git/<repo>-wt/chatgpt`, Claude Code at `~/git/<repo>-wt/claude`.
- The solver environment is shared from the main checkout: `.venv-cad/bin/python3`, which any worktree reaches as `$(git rev-parse --path-format=absolute --git-common-dir)/../.venv-cad/bin/python3`; pinned in `env/requirements-cad.lock`. Record `ngsolve.__version__` and friends in every manifest entry.
- Secrets (`cad/config/.env`) stay in the owner's checkout only; never copy them into a worktree.
- Large binaries (`*.npz`, `*.vtu`, STEP exports over a few MB) are gitignored; tracked summaries carry their SHA-256. When the sim PC exists they are served from it by hash (`sim/README.md`).
