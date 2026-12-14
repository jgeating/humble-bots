#!/usr/bin/env python3
"""`sim`: the Mac's interface to the simulation workstation (sim/HANDOFF.md Phase 5).

Contract: sim/WORKSTATION_NOTES.md sections 2 to 4. Every remote step runs as simagent over SSH (host alias `sim-host`,
~/.ssh/config). Standard library only, so it runs on the system Python.

    sim sync   <case_dir>
    sim submit <case_dir> [--solver geats] [--cores 10] [--mem 24G] [--after RUN|JOB] [--name N] [--hifi] [--dry-run] -- <command ...>
    sim wait   <run_id|job_id> [--timeout S] [--fetch]      run this as a background command
    sim status [<run_id|job_id>]
    sim cancel <run_id|job_id>
    sim keep   <run_id>
    sim rm     <run_id>                                       whole run folder; refuses KEEP and live jobs
    sim fetch  <run_id>                                       everything except raw/
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import re
import shlex
import subprocess
import sys
import tempfile
from pathlib import Path

HOST = os.environ.get("SIM_HOST", "sim-host")
ROOT = "/srv/sim"
LOCAL_RUNS = Path(os.environ.get("SIM_RUNS_DIR", str(Path.home() / "sim-runs")))
SSH = ["ssh", "-o", "BatchMode=yes"]
NAME_RE = re.compile(r"^[A-Za-z0-9][A-Za-z0-9._-]{0,99}$")
MEM_RE = re.compile(r"^[0-9]+[KMGT]?$")
RSYNC_EXCLUDES = [".DS_Store", "__pycache__/", "*.pyc", ".git/"]


class SimError(Exception):
    pass


def check_name(kind: str, value: str) -> str:
    if not NAME_RE.match(value):
        raise SimError(f"bad {kind} {value!r}: letters, digits, '.', '_', '-' only")
    return value


def ssh(command: str, *, capture: bool = True, check: bool = True) -> subprocess.CompletedProcess:
    """Run one shell command on the workstation as simagent."""
    proc = subprocess.run(SSH + [HOST, command], text=True, capture_output=capture)
    if check and proc.returncode != 0:
        err = (proc.stderr or "").strip() if capture else ""
        raise SimError(f"remote command failed ({proc.returncode}): {command}\n{err}")
    return proc


def rsync(args: list[str], mode: str = "-a") -> None:
    proc = subprocess.run(["rsync", mode, "-e", " ".join(SSH)] + args)
    if proc.returncode != 0:
        raise SimError(f"rsync failed ({proc.returncode})")


def share_with_group(path: str) -> str:
    """Remote shell snippet: folders setgid and group-writable, files group-writable (WORKSTATION_NOTES section 2),
    so the owner can read and add at the desk. The Mac's openrsync has no --chmod and copies the private mode of a
    temporary folder, so the modes are set after each upload."""
    return (f"find {path} -type d -exec chmod 2775 {{}} + && "
            f"find {path} -type f -exec chmod ug+rw,o+r {{}} +")


def run_dir(run_id: str) -> str:
    return f"{ROOT}/runs/{check_name('run_id', run_id)}"


def resolve_job(ref: str) -> str:
    """A job id stays as it is; a run_id is looked up in its run folder's job_id file."""
    if ref.isdigit():
        return ref
    out = ssh(f"cat {shlex.quote(run_dir(ref))}/job_id", check=False)
    if out.returncode != 0 or not out.stdout.strip().isdigit():
        raise SimError(f"no job_id recorded for run {ref!r}")
    return out.stdout.strip()


# ---- sync / submit ---------------------------------------------------------------------------------------------

def case_name(case_dir: Path) -> str:
    if not case_dir.is_dir():
        raise SimError(f"not a folder: {case_dir}")
    return check_name("case name", case_dir.resolve().name)


def do_sync(case_dir: Path) -> str:
    name = case_name(case_dir)
    ssh(f"mkdir -p {ROOT}/cases/{name}")
    excludes = [f"--exclude={e}" for e in RSYNC_EXCLUDES]
    rsync(["--delete"] + excludes + [f"{case_dir.resolve()}/", f"{HOST}:{ROOT}/cases/{name}/"])
    ssh(share_with_group(f"{ROOT}/cases/{name}"))
    return name


def git_source(case_dir: Path) -> tuple[str, str]:
    """(commit line, uncommitted diff of tracked files) of the repository holding the case."""
    def git(*args: str) -> subprocess.CompletedProcess:
        return subprocess.run(["git", "-C", str(case_dir), *args], text=True, capture_output=True)
    head = git("rev-parse", "HEAD")
    if head.returncode != 0:
        return "none (case is not in a git repository)\n", ""
    top = git("rev-parse", "--show-toplevel").stdout.strip()
    branch = git("rev-parse", "--abbrev-ref", "HEAD").stdout.strip()
    return f"{head.stdout.strip()} {branch} {top}\n", git("diff", "HEAD", "--binary").stdout


HIFI = "hifi-"     # job-name prefix of the low-priority high-fidelity lane (sim/hifi/README.md)


def sbatch_script(job_name: str, solver: str, cores: int, mem: str, mpi: bool, command: list[str], hifi: bool = False) -> str:
    if mpi:
        shape = [f"#SBATCH --ntasks={cores}", "#SBATCH --cpus-per-task=1"]
        launch = f"sim-exec {shlex.quote(solver)} --mpi --"    # solver first: sim-exec <solver> [--mpi] [--] <cmd>
    else:
        shape = ["#SBATCH --ntasks=1", f"#SBATCH --cpus-per-task={cores}"]
        launch = f"sim-exec {shlex.quote(solver)} --"
    lane = ["#SBATCH --requeue"] if hifi else []      # the filler requeue-holds it when an active job waits
    lines = ["#!/bin/bash", f"#SBATCH --job-name={job_name}", *shape, f"#SBATCH --mem={mem}", *lane,
             "#SBATCH --output=logs/slurm-%j.out", "set -euo pipefail",
             f"{launch} {' '.join(shlex.quote(c) for c in command)}", ""]
    return "\n".join(lines)


def after_flag(parent_job: str) -> str:
    """--dependency=afterok for a parent Slurm still holds. Slurm forgets a finished job after a few minutes and then
    refuses the dependency, so a finished parent is checked in accounting instead: COMPLETED needs no dependency."""
    if ssh(f"squeue -h -j {parent_job}", check=False).stdout.strip():
        return f"--dependency=afterok:{parent_job} "
    state = ssh(f"sacct -X -n -P -j {parent_job} -o State", check=False).stdout.strip()
    if state == "COMPLETED":
        return ""
    raise SimError(f"parent job {parent_job} ended {state or 'unknown to Slurm'}; not submitting")


def new_run_id(case: str, name: str | None) -> str:
    stamp = dt.datetime.now().strftime("%Y%m%d-%H%M%S")
    return check_name("run_id", f"{name or case}-{stamp}")


def do_submit(a: argparse.Namespace) -> int:
    case_dir = Path(a.case)
    case = case_name(case_dir)
    if not a.command:
        raise SimError("give the solver command after --, e.g.  -- python3 inputs/solve.py --out raw")
    if not MEM_RE.match(a.mem):
        raise SimError(f"bad --mem {a.mem!r}: e.g. 24G or 8000M")
    if a.name:
        check_name("--name", a.name)
    if a.hifi and not (a.name or case).startswith(HIFI):
        a.name = HIFI + (a.name or case)
    run_id = new_run_id(case, a.name)
    script = sbatch_script(a.name or case, a.solver, a.cores, a.mem, a.mpi, a.command, a.hifi)
    commit, diff = git_source(case_dir)
    if a.dry_run:
        print(f"run_id {run_id}\n--- job.sbatch\n{script}--- source.commit\n{commit}--- source.diff: {len(diff)} bytes")
        return 0

    dep_flag, depends_on = "", ""
    if a.after:
        dep_flag = after_flag(resolve_job(a.after))
        if not a.after.isdigit():
            depends_on = a.after + "\n"
    if not a.no_sync:
        do_sync(case_dir)

    with tempfile.TemporaryDirectory(prefix="sim-submit-") as tmp:
        stage = Path(tmp)
        (stage / "job.sbatch").write_text(script)
        (stage / "source.commit").write_text(commit)
        (stage / "source.diff").write_text(diff)
        if depends_on:
            (stage / "depends_on").write_text(depends_on)
        rdir = run_dir(run_id)
        ssh(f"test ! -e {rdir} && mkdir -p {rdir}/inputs {rdir}/logs {rdir}/raw")
        rsync([f"{stage}/", f"{HOST}:{rdir}/"])
    q = shlex.quote
    out = ssh(f"cp -a {ROOT}/cases/{case}/. {rdir}/inputs/ && {share_with_group(rdir)} && "
              f"sbatch --parsable {dep_flag}{'--hold ' if a.hifi else ''}--chdir={q(rdir)} {q(rdir + '/job.sbatch')} || "
              f"{{ rc=$?; rm -rf {rdir}; exit $rc; }}")     # no job, no run folder
    job_id = out.stdout.strip().split(";")[0]
    if not job_id.isdigit():
        raise SimError(f"sbatch did not return a job id: {out.stdout!r} {out.stderr!r}")
    ssh(f"echo {job_id} > {rdir}/job_id")
    print(json.dumps({"run_id": run_id, "job_id": int(job_id), "run_dir": rdir}))
    return 0


# ---- wait / status / cancel / keep / fetch ---------------------------------------------------------------------

def do_fetch(run_id: str) -> Path:
    dest = LOCAL_RUNS / check_name("run_id", run_id)
    dest.mkdir(parents=True, exist_ok=True)
    # Never raw/: raw results stay on the workstation (handoff, data ownership). -rlt, not -a: the run folders are
    # setgid, which some Mac folders refuse.
    rsync(["--exclude=raw/", f"{HOST}:{run_dir(run_id)}/", f"{dest}/"], mode="-rlt")
    return dest


def do_wait(a: argparse.Namespace) -> int:
    job_id = resolve_job(a.ref)
    cmd = f"sim-wait {job_id}" + (f" --timeout {int(a.timeout)}" if a.timeout else "")
    proc = subprocess.run(SSH + [HOST, cmd], text=True, stdout=subprocess.PIPE)
    sys.stdout.write(proc.stdout)
    if a.fetch and proc.returncode in (0, 1):
        try:
            run_id = json.loads(proc.stdout)["run_id"]
        except (ValueError, KeyError) as exc:
            raise SimError(f"cannot read run_id from the summary: {exc}")
        print(f"fetched to {do_fetch(run_id)}", file=sys.stderr)
    return proc.returncode


def do_status(a: argparse.Namespace) -> int:
    if a.ref:
        job_id = resolve_job(a.ref)
        fmt = "JobID,JobName%30,State,ExitCode,Elapsed,AllocCPUS,ReqMem,Start,End"
        print(ssh(f"sacct -X -j {job_id} --format={fmt}").stdout, end="")
        return 0
    cmd = ("squeue -o '%.6i %.30j %.9T %.10M %.5C %.8m %R'; echo; "
           f"echo 'recent runs:'; ls -1t {ROOT}/runs | head -n 10; echo; sim-health")
    proc = ssh(cmd, check=False)
    print(proc.stdout, end="")
    return proc.returncode


def do_cancel(a: argparse.Namespace) -> int:
    ssh(f"scancel {resolve_job(a.ref)}")
    return 0


def do_rm(a: argparse.Namespace) -> int:
    """Delete a whole run folder. The workstation's cleanup only ever deletes raw/, so failed runs stay otherwise."""
    rdir = run_dir(a.run_id)
    proc = ssh(f"test -d {rdir} || {{ echo 'no such run'; exit 1; }}; "
               f"test ! -e {rdir}/KEEP || {{ echo 'run is marked KEEP'; exit 1; }}; "
               f"j=$(cat {rdir}/job_id 2>/dev/null); "
               f"test -z \"$j\" || test -z \"$(squeue -h -j \"$j\" 2>/dev/null)\" || {{ echo \"job $j is queued or running\"; exit 1; }}; "
               f"grep -rlx {shlex.quote(a.run_id)} {ROOT}/runs/*/depends_on 2>/dev/null && {{ echo 'another run depends on it'; exit 1; }}; "
               f"rm -rf {rdir} && echo removed {rdir}", check=False)
    print(proc.stdout.strip())
    return 0 if proc.returncode == 0 else 1


def do_keep(a: argparse.Namespace) -> int:
    rdir = run_dir(a.run_id)
    ssh(f"test -d {rdir} && touch {rdir}/KEEP")
    print(f"KEEP set: {rdir}")
    return 0


DASH_URL = os.environ.get("SIM_DASH_URL", "http://<workstation>:8090/")


def do_dash(a: argparse.Namespace) -> int:
    """Print the workstation dashboard's address and open it in the default browser (macOS `open`)."""
    print(DASH_URL)
    if not a.print_only and sys.platform == "darwin":
        subprocess.run(["open", DASH_URL], check=False)
    return 0


# ---- command line ----------------------------------------------------------------------------------------------

def parser() -> argparse.ArgumentParser:
    p = argparse.ArgumentParser(prog="sim", description=__doc__.split("\n\n")[0])
    sub = p.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("sync", help="rsync a case folder to /srv/sim/cases/<name>/")
    s.add_argument("case")
    s = sub.add_parser("submit", help="sync, create the run folder, sbatch; prints run_id and job_id")
    s.add_argument("case")
    s.add_argument("--solver", default="geats")
    s.add_argument("--cores", type=int, default=10)
    s.add_argument("--mem", default="24G")
    s.add_argument("--mpi", action="store_true", help="N ranks of one core each (sim-exec --mpi)")
    s.add_argument("--after", help="run_id or job_id this job waits on (afterok)")
    s.add_argument("--name", help="job name and run_id prefix (default: case name)")
    s.add_argument("--no-sync", action="store_true")
    s.add_argument("--hifi", action="store_true",
                   help="low-priority high-fidelity lane: submitted held, name prefixed hifi-, run only on idle cores "
                        "and requeued when an active job waits (sim/hifi/README.md)")
    s.add_argument("--dry-run", action="store_true", help="print what would be submitted")
    s = sub.add_parser("wait", help="block until the job ends; prints summary.json (run in background)")
    s.add_argument("ref", metavar="run_id|job_id")
    s.add_argument("--timeout", type=float)
    s.add_argument("--fetch", action="store_true", help="fetch the run folder afterwards")
    s = sub.add_parser("status", help="queue, recent runs and health; or one job's accounting")
    s.add_argument("ref", nargs="?", metavar="run_id|job_id")
    s = sub.add_parser("cancel", help="scancel a job")
    s.add_argument("ref", metavar="run_id|job_id")
    s = sub.add_parser("keep", help="protect a run's raw/ from cleanup")
    s.add_argument("run_id")
    s = sub.add_parser("rm", help="delete a whole run folder (refused: KEEP, live job, or a run depends on it)")
    s.add_argument("run_id")
    s = sub.add_parser("fetch", help=f"rsync a run folder except raw/ to {LOCAL_RUNS}/<run_id>/")
    s.add_argument("run_id")
    s = sub.add_parser("dash", help="open the workstation's utilization dashboard (port 8090 on the tailnet)")
    s.add_argument("--print-only", action="store_true", help="print the address, do not open a browser")
    return p


def main(argv: list[str] | None = None) -> int:
    argv = sys.argv[1:] if argv is None else list(argv)
    # The solver command is everything after the first "--"; argparse never sees it, so a solver flag can never be
    # read as a `sim` option (or the reverse).
    command = argv[argv.index("--") + 1:] if "--" in argv else []
    argv = argv[:argv.index("--")] if "--" in argv else argv
    a = parser().parse_args(argv)
    a.command = command
    try:
        if a.cmd == "sync":
            print(f"synced to {HOST}:{ROOT}/cases/{do_sync(Path(a.case))}/")
            return 0
        if a.cmd == "fetch":
            print(do_fetch(a.run_id))
            return 0
        return {"submit": do_submit, "wait": do_wait, "status": do_status,
                "cancel": do_cancel, "keep": do_keep, "rm": do_rm, "dash": do_dash}[a.cmd](a)
    except SimError as exc:
        print(f"sim: {exc}", file=sys.stderr)
        return 2


if __name__ == "__main__":
    sys.exit(main())
