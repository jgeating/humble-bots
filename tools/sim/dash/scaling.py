"""Scaling benchmark for the dashboard's "what would more compute buy?" panel. Runs as one 10-core Slurm job:

    sim submit sim/dash --cores 10 --mem 40G --name scaling -- python3 inputs/scaling.py

1. Memory bandwidth: n processes (n = 1..10), each pinned to its own physical core, copy a 512 MB numpy array
   in step; bandwidth counted the STREAM way (16 bytes per element copied), best of 5.
2. One ngsolve solve (3-D Poisson, order 3, BDDC + CG, 1.87 M unknowns) at 1, 2, 4, 6, 8 and 10 threads, one
   thread per physical core, then 20 threads on both hardware threads of the 10 cores (does SMT help?).
Cores are taken round-robin across the L3 caches (CCXs), the way a busy machine would spread them.
Writes raw/scaling.json. Takes about half an hour; run it when nothing else is running.
`--quick` checks the script in a minute on a tiny problem (writes raw/scaling-quick.json, which the dashboard ignores).
"""
import json
import multiprocessing as mp
import os
import subprocess
import sys
import time
from datetime import datetime


def sibs(cpu):
    text = open(f"/sys/devices/system/cpu/cpu{cpu}/topology/thread_siblings_list").read().strip()
    out = []
    for part in text.split(","):
        a, _, b = part.partition("-")
        out.extend(range(int(a), int(b or a) + 1))
    return tuple(out)


def cores_spread():
    """One logical CPU per allotted physical core, ordered round-robin over L3 caches."""
    mine = os.sched_getaffinity(0)
    cores = sorted({sibs(c) for c in mine}, key=lambda s: s[0])
    l3 = lambda s: int(open(f"/sys/devices/system/cpu/cpu{s[0]}/cache/index3/id").read())
    groups = {}
    for s in cores:
        groups.setdefault(l3(s), []).append(s)
    order = []
    while any(groups.values()):
        for k in sorted(groups):
            if groups[k]:
                order.append(groups[k].pop(0))
    return order


def copy_worker(cpu, barrier, out, n_elem, reps):
    import numpy as np
    os.sched_setaffinity(0, {cpu})
    a, b = np.ones(n_elem), np.empty(n_elem)
    np.copyto(b, a)
    best = 0.0
    for _ in range(reps):
        barrier.wait()
        t = time.perf_counter()
        np.copyto(b, a)
        dt = time.perf_counter() - t
        best = max(best, 16 * n_elem / dt / 1e9)
    out.put(best)


def bandwidth(cores, counts, n_elem=2**26, reps=5):
    points = []
    for n in counts:
        barrier, out = mp.Barrier(n), mp.Queue()
        procs = [mp.Process(target=copy_worker, args=(cores[i][0], barrier, out, n_elem, reps)) for i in range(n)]
        for p in procs:
            p.start()
        rates = [out.get() for _ in procs]
        for p in procs:
            p.join()
        points.append({"cores": n, "gbs": round(sum(rates), 1), "per_core_gbs": round(sum(rates) / n, 1)})
        print(f"bandwidth {n:2d} cores: {points[-1]['gbs']:6.1f} GB/s", flush=True)
    return points


def solve_once():
    """Child mode: one Poisson solve with the threads and CPUs this process was given; prints JSON."""
    import pyngcore
    from netgen.csg import unit_cube
    from ngsolve import BilinearForm, GridFunction, H1, LinearForm, Mesh, Preconditioner, TaskManager, dx, grad
    from ngsolve.solvers import CG
    t0 = time.perf_counter()
    with TaskManager():
        mesh = Mesh(unit_cube.GenerateMesh(maxh=0.1))
        for _ in range(int(os.environ.get("SCALING_REFINE", "2"))):
            mesh.Refine()
        fes = H1(mesh, order=3, dirichlet=".*")
        u, v = fes.TnT()
        a = BilinearForm(grad(u) * grad(v) * dx)
        f = LinearForm(1 * v * dx)
        pre = Preconditioner(a, "bddc")
        t1 = time.perf_counter()
        a.Assemble()
        f.Assemble()
        t2 = time.perf_counter()
        gfu = GridFunction(fes)
        CG(mat=a.mat, rhs=f.vec, pre=pre.mat, sol=gfu.vec, tol=1e-10, maxsteps=2000, printrates=False)
        t3 = time.perf_counter()
        print(json.dumps({"threads": pyngcore.GetNumThreads(), "unknowns": fes.ndof, "u_max": max(gfu.vec),
                          "mesh_s": round(t1 - t0, 2), "assemble_s": round(t2 - t1, 2), "solve_s": round(t3 - t2, 2),
                          "wall_s": round(t3 - t0, 2)}))


def solve_at(cpus, threads):
    env = dict(os.environ, SCALING_REFINE="0" if QUICK else "2", NGS_NUM_THREADS=str(threads), OMP_NUM_THREADS=str(threads), MKL_NUM_THREADS=str(threads),
               OPENBLAS_NUM_THREADS=str(threads))
    p = subprocess.run([sys.executable, __file__, "solve"], env=env, capture_output=True, text=True,
                       preexec_fn=lambda: os.sched_setaffinity(0, set(cpus)))
    if p.returncode:
        raise RuntimeError(p.stderr[-2000:])
    return json.loads(p.stdout.strip().splitlines()[-1])


def main():
    os.makedirs("raw", exist_ok=True)
    cores = cores_spread()
    n_max = len(cores)
    print(f"{n_max} physical cores allotted: {[c[0] for c in cores]}", flush=True)
    counts = [n for n in (1, 2, 3, 4, 6, 8, 10, 12, 16) if n <= n_max]
    n_elem, reps = (2**22, 2) if QUICK else (2**26, 5)
    result = {"when": datetime.now().astimezone().isoformat(timespec="seconds"), "host": os.uname().nodename,
              "cpus": [c[0] for c in cores],
              "bandwidth": {"kind": "numpy copy, one process per core", "points": bandwidth(cores, counts, n_elem, reps)}}
    points = []
    for n in [c for c in (1, 2, 4, 6, 8, 10, 12, 16) if c <= n_max]:
        r = solve_at([c[0] for c in cores[:n]], n)
        r["cores"] = n
        points.append(r)
        print(f"solve {n:2d} cores: {r['wall_s']:7.1f} s (mesh {r['mesh_s']}, assemble {r['assemble_s']}, "
              f"CG {r['solve_s']})", flush=True)
    smt = solve_at([x for c in cores for x in c], 2 * n_max)
    print(f"solve {2 * n_max} threads on {n_max} cores (SMT): {smt['wall_s']:.1f} s", flush=True)
    result["solve"] = {"benchmark": "3-D Poisson, H1 order 3, BDDC + CG", "unknowns": points[0]["unknowns"],
                       "points": points, "smt": smt}
    with open("raw/scaling-quick.json" if QUICK else "raw/scaling.json", "w") as fh:
        json.dump(result, fh, indent=1)


QUICK = "--quick" in sys.argv

if __name__ == "__main__":
    solve_once() if sys.argv[1:] == ["solve"] else main()
