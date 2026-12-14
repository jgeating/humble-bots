# sim/JOB_SPEC.md — git-queue job file (deferred, not in use)

Jobs are submitted with the Mac `sim` CLI ([`README.md`](README.md), ground truth [`HANDOFF.md`](HANDOFF.md)). This page keeps the job-file format for a possible later git front door. A runner would turn one of these into a run folder and an `sbatch` call; nothing reads these files today.

```yaml
id: J-0001
project: example
agent: claude
brief: projects/example/gates/GATE-1.md
image: geats-solvers-2026-11-08.sif     # an Apptainer image under /srv/sim/containers/
command: /venv/bin/python3 projects/example/solve.py --params projects/example/params.yaml --out $OUT
inputs:                      # repo paths; the runner records their blob hashes at run time
  - projects/example/params.yaml
resources: {cores: 10, mem_gb: 64, walltime_h: 6}   # passed to Slurm; limited to what PC_SPEC.md leaves for jobs
outputs: [fields.vtu, summary.json]     # relative to $OUT, which is the run folder /srv/sim/runs/<run_id>/
keep: false                  # true writes the KEEP marker, so raw results survive the 30-day cleanup
status: queued               # queued | running | done | failed  (runner edits this on its own commits)
result: null                 # runner fills: {run_id, slurm_job_id, started, finished, wall_s, versions: {...}}
```
