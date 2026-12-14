# Hi-fi lane: high-fidelity re-runs on idle cores

Owner's rule (2026-11-27): first studies run light and fast; each one also queues a high-fidelity version of itself
(finer mesh, finer steps) on a low-priority lane. Hi-fi jobs use only cores no active study wants and give them back
within about a minute when one is waiting. They exist to make the pictures sharper and to check the coarse numbers.

## Use

```bash
sim submit <case> --hifi --cores 5 --mem 60G --name <study>-hifi-<chunk> -- <solver command>
```

`--hifi` names the job `hifi-…`, submits it held, and marks it requeueable. Nothing else differs: same run folder,
manifest and accounting as any job. Split a hi-fi study into chunks of tens of minutes (a few rotor angles each): a
displaced chunk restarts from its first step. Submission order is run order.

## How it is scheduled

Slurm on the workstation has no preemption and every priority weight is 0, and changing either needs root. So
`hifi_filler.py` runs every minute from simagent's crontab:

- an active (non-`hifi-`) job waits for resources and hi-fi jobs run: `scontrol requeuehold` the youngest until it fits;
- nothing active waits: `scontrol release` the oldest held hi-fi job that fits in the free cores and memory now.

The 10-core job limit is Slurm's own and holds for both lanes. Log: `~simagent/hifi/hifi.log`.

## Deploy (no sudo)

```bash
ssh sim-host 'mkdir -p ~/hifi' && scp sim/hifi/hifi_filler.py sim-host:hifi/
ssh sim-host '(crontab -l; echo "* * * * * cd \$HOME/hifi && flock -n hifi.lock python3 hifi_filler.py >> hifi.log 2>&1") | crontab -'
```

Stop it: remove the crontab line. Held hi-fi jobs then simply stay held; `scancel` them to drop the backlog.
