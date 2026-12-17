# Humble Hustle: rules for agents

Public repository. Everything here can be read by anyone: no private project names or detail, no personal data, no `/Users/...` paths.

- **Publishing to https://humblehustle.dev.** Pushing to `main` publishes nothing. Commit your change, then:
  `cd site && npm run release -- pick <your commit>`. Data goes live once the checks pass; a page change also needs a
  fresh reviewer, which the command sets up for you. No one has to be awake. Never push to `live` yourself.
  Rules: [`site/qa/RULES.md`](site/qa/RULES.md). What the owner has settled: [`site/DECISIONS.md`](site/DECISIONS.md).
- **Broken live site?** `cd site && npm run release -- rollback`.
- **Commits.** Other sessions leave unpushed work in this checkout. Commit only your own files, by path, and push only your own commits (`pick` does that).
- **Knowledge lives in [`handbook/`](handbook/README.md).** Read the domain's README before you start; when you learn something or change how we work, update a page there in the same PR (the `handbook` check enforces it). Run `python3 tools/handbook/handbook_check.py` before pushing.
- **Libraries:** [`libraries/AGENT.md`](libraries/AGENT.md).
