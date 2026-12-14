"""Smoke case for `sim`: 3-D Poisson on the unit cube with ngsolve, small enough to finish in seconds.

-laplace(u) = 1 inside, u = 0 on the boundary; the exact maximum of u is 0.05618 (coarse meshes read a little low).
Writes raw/poisson.vtu for ParaView and raw/summary.json, which the epilog copies into summary.json under "solver".

    sim submit sim/examples/poisson_smoke --cores 4 --mem 4G -- python3 inputs/solve.py --refine 0
"""
import argparse
import json
import os

import pyngcore
from netgen.csg import unit_cube
from ngsolve import BilinearForm, GridFunction, H1, LinearForm, Mesh, Preconditioner, TaskManager, VTKOutput, dx, grad
from ngsolve.solvers import CG

ap = argparse.ArgumentParser()
ap.add_argument("--refine", type=int, default=0)
ap.add_argument("--out", default="raw")
args = ap.parse_args()
os.makedirs(args.out, exist_ok=True)

with TaskManager():
    mesh = Mesh(unit_cube.GenerateMesh(maxh=0.1))
    for _ in range(args.refine):
        mesh.Refine()
    fes = H1(mesh, order=2, dirichlet=".*")
    u, v = fes.TnT()
    a = BilinearForm(grad(u) * grad(v) * dx)
    f = LinearForm(1 * v * dx)
    pre = Preconditioner(a, "bddc")
    a.Assemble()
    f.Assemble()
    gfu = GridFunction(fes)
    residuals = []
    CG(mat=a.mat, rhs=f.vec, pre=pre.mat, sol=gfu.vec, tol=1e-10, maxsteps=500, printrates=False,
       callback=lambda it, res: residuals.append(res))
    print(f"threads {pyngcore.GetNumThreads()}, unknowns {fes.ndof}", flush=True)
    print(f"solver converged in {len(residuals)} iterations, final residual = {residuals[-1]:.2e}", flush=True)
    u_max = max(gfu.vec)
    VTKOutput(mesh, coefs=[gfu], names=["u"], filename=f"{args.out}/poisson", subdivision=0).Do()

print(f"max(u) = {u_max:.5f} (exact 0.05618)")
with open(f"{args.out}/summary.json", "w") as fh:
    json.dump({"case": "poisson_smoke", "unknowns": fes.ndof, "cg_iterations": len(residuals),
               "u_max": u_max, "u_max_exact": 0.05618}, fh, indent=1)
