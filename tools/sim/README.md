# sim/ — the simulation workstation

**Ground truth: [`HANDOFF.md`](HANDOFF.md).** Owner, 2026-11-26: "In general, the handoff should be ground truth." Where another file in this repository disagrees with the handoff, the handoff wins. The machine exists: [`PC_SPEC.md`](PC_SPEC.md). What is installed on it and how to use it: [`WORKSTATION_NOTES.md`](WORKSTATION_NOTES.md). What the Mac side does next: [`MAC_HANDOFF.md`](MAC_HANDOFF.md).

```text
Mac (brain)                                             Workstation (muscle)

Claude Code + `sim` CLI ── rsync / SSH over Tailscale ──▶ Slurm ──▶ solver in an Apptainer container
ParaView client ◀──────── pvserver, port 11111 ───────── /srv/sim/runs/<run_id>/
summaries, plots, kept runs ◀──── `sim fetch` ────────── raw results stay here and are disposable
```

| Piece | What it is |
|---|---|
| Tailscale | Private network joining the Mac and the workstation. SSH runs only over it, with keys only. |
| Slurm | The job scheduler. It queues jobs, gives each a fixed share of cores and RAM, and chains jobs (`--dependency=afterok`). |
| Apptainer | Runs each solver from a pinned container image, `/srv/sim/containers/<solver>-<version>.sif`. |
| `sim` CLI (on the Mac) | `sync`, `submit`, `wait`, `status`, `cancel`, `keep`, `fetch`. This is how an agent reaches the workstation. |
| Run folder | `/srv/sim/runs/<run_id>/`: inputs, Slurm script, logs, source commit hash plus the uncommitted diff, raw results, `summary.json` and `summary.md`. |

## Using `sim` (Mac)

`sim/sim.py`, standard library only; host alias `sim-host` in `~/.ssh/config` ([`MAC_HANDOFF.md`](MAC_HANDOFF.md) step 4). Offline tests: `cd sim && python3 -m unittest test_sim`.

```bash
python3 sim/sim.py submit sim/examples/poisson_smoke --cores 4 --mem 4G -- python3 inputs/solve.py --refine 0
python3 sim/sim.py wait <run_id> --fetch      # as a background command: returns when summary.json exists
python3 sim/sim.py status                     # queue, recent runs, sim-health
```

Everything after `--` is the solver command, run in the run folder through `sim-exec <solver> --`. `submit` syncs the case first, copies it to `inputs/`, records `source.commit` and `source.diff`, and writes `job_id`. `--after <run_id>` chains with `afterok` and writes `depends_on`. `fetch` copies the run folder except `raw/` to `~/sim-runs/<run_id>/` (`SIM_RUNS_DIR`). Always try `--dry-run` first.

**Every heavy solve goes here, not on the Mac** (rule in [`AGENTS.md`](../AGENTS.md)): anything over about 2 minutes or more than one core. `--hifi` submits a held, requeueable fine-mesh twin to the idle lane ([`hifi/README.md`](hifi/README.md)); active jobs displace it.

## Utilization dashboard (`sim/dash/`)

The workstation serves a live dashboard of jobs, core and memory use, queue waits and upgrade estimates at
**http://<workstation>:8090** from any device signed in to the tailnet (ufw rule `simdash`, tailscale0 only, added
2026-11-27). Shortcuts: `python3 sim/sim.py dash`; Spotlight "workstation Dashboard" (`a bookmark`
on the owner's Mac); the browser pane's `p620-dashboard` entry in `.claude/launch.json`. A phone needs the Tailscale app
signed in to the same account, then Safari, Share, Add to Home Screen.

- `simdash.py` (simagent, host `python3`, standard library): samples `/proc/stat` every 5 s, writes one row a minute to
  `~simagent/simdash/metrics.sqlite`, and serves the page. simagent's crontab starts it every minute under `flock -n`, so
  one copy runs and it returns within a minute of a crash or reboot. It runs on the reserved cores (10, 11, 22, 23) at nice 5.
- `dashdata.py`: the page's JSON. Allocation and queue history come from `sacct`, so they reach back to the first job;
  busy cores, memory in use, clock and temperature come from the recorder, and before it existed from sysstat
  (`simdash.py backfill`, run once on 2026-11-27).
- `scaling.py`: the benchmark behind "what would more compute buy?" (memory bandwidth and one ngsolve solve at 1-10
  cores; about 30 min, needs the machine to itself): `sim submit sim/dash --cores 10 --mem 40G --name scaling -- python3 inputs/scaling.py`.
- Deploy a change: `scp sim/dash/{simdash.py,dashdata.py,index.html,app.js,scaling.py} sim-host:simdash/`; the page
  files are read on each request, a Python change needs `pkill -u simagent -f '^python3 simdash.py serve'`.
- Firewall: `sudo ufw allow in on tailscale0 to any port 8090 proto tcp comment simdash` (done 2026-11-27); the
  LAN address stays closed. Without Tailscale: `ssh -f -N -L 18090:localhost:8090 <workstation>`, then http://localhost:18090.

## Rules that follow from the handoff

- **Git is for milestones, not runs.** Cases move by rsync and there is no commit per run. Each run folder records the source commit and the uncommitted diff, so a run stays traceable.
- **Raw results are disposable.** They are deleted after 30 days, or sooner (oldest first) when the disk passes 80 %. A `KEEP` file in the run folder protects it. **A run that a claim or a `MANIFEST.json` entry cites must be marked `KEEP`** (`sim keep <run_id>`); otherwise its fields are gone after 30 days.
- **Summaries come home.** Summaries, plots and kept runs sync back to the Mac, which is backed up. A summary is never deleted before it is confirmed synced.

## Deferred

The git-commit queue ([`JOB_SPEC.md`](JOB_SPEC.md), [`runner.py`](runner.py), `jobs/`) is not the interface and is not built. If it is built later, for agents that cannot reach the workstation over SSH, the runner hands job files to the same Slurm and does not run solvers itself. The by-hash artifact store (`/srv/geats-artifacts/`) and its HTTP server are not built either.
