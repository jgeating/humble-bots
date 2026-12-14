"""Stub: git front door for the simulation workstation. Deferred and not functional (sim/README.md, sim/HANDOFF.md).

Jobs are submitted with the Mac `sim` CLI over SSH into Slurm. If this is built later, the loop is: fetch origin/main →
for each sim/jobs/queued/*.yaml: create a run folder under /srv/sim/runs/, `sbatch` it into the same Slurm, move the
spec to running/, and when the job ends append `result:` and move it to done/, committing with trailer
`Agent: sim-runner`. It never runs a solver itself and never deletes a run folder.
"""
raise SystemExit("sim/runner.py is a deferred stub; submit with the Mac `sim` CLI (sim/README.md)")
