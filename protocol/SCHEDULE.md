# SCHEDULE.md — the overnight cycle (all times US Eastern)

Approved by the owner 2026-11-08 ("You do your daily stuff at midnight EST, the other models check in at 1am and are given 3 hrs to work, then you check on their work at 4am and report back to me by 5am each day").

| Time (ET) | Who | What | Where it runs |
|---|---|---|---|
| 00:00 | claude | Orchestrator tick: process the owner's feedback, queue at most three scoped items per agent for tonight (on `main` by 00:55), own gate work | cloud routine `trig_016JDjmyuu3Hz8sTuevYK8En` (cron `0 5 * * *` UTC) |
| 01:00–04:00 | gemini, chatgpt | Tick (`protocol/TICK.md`) on tonight's items; stop at 3 h; push branch + tick file | **chatgpt:** launchd `com.geats.overnight-runner` at 01:00 runs `claude/routines/overnight_runner.sh` (Codex, sandboxed); **gemini:** its Antigravity automation "Geats Gemini Daily Tick" at 01:05 (`gemini/routines/sidecar.json`, owner enables it in Antigravity) |
| 04:00 | claude | Review: merge-check and merge their branches, score, reconcile, refresh status data | cloud routine `trig_018VYQT87ByYXb7RiE7bd4X1` (cron `0 9 * * *` UTC) |
| by 05:00 | claude | One-page report `updates/daily/YYYYMMDD.md` + the routine's final message | same run |
| any time | owner | Answers and comments; any agent records them verbatim | chat, files, PR comments |

Notes
- Cron is in UTC. When daylight saving starts (2027-03-14) every slot shifts one hour later in ET unless the crons move to `0 4` / `0 8` UTC.
- **Unattended runner (owner-approved 2026-11-09):** ChatGPT runs headless via the Codex CLI bundled in ChatGPT.app, `workspace-write` sandbox in `~/git/geats-wt/chatgpt`: it can write only inside its worktree, `.git` is read-only and the network is off. The runner switches the worktree to `chatgpt/night-YYYYMMDD` from `origin/main`, stops the agent at 3 h, commits its changes with the agent's final message, pushes only `chatgpt/*`, and writes a runner tick if the agent left none. Logs: `~/Library/Logs/geats-overnight/`. Gemini uses Antigravity's own scheduler instead (no CLI needed); to run it from the runner too, install the Gemini CLI and set `RUNNER_AGENTS="chatgpt gemini"`, never both. The Mac must be awake (`sudo pmset repeat wakeorpoweron MTWRFSU 00:55:00`); launchd runs a missed start on wake.
- The status dashboard (https://claude.ai/artifact/JDVLiZDb8YNRiaYggrSSo8) is refreshed from `libraries/status/` by a local Claude session; cloud runs only commit the data.
