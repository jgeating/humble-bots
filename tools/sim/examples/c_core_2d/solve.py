"""Magnetics smoke case for `sim`: 2-D magnetostatics of a gapped C-core electromagnet, checked against a magnetic circuit.

Planar A_z formulation: curl(1/mu curl A) = J, A = 0 on the outer air boundary. Square C-core (80 mm outside, 15 mm legs,
depth 1 m into the page), linear iron mu_r, air gap g in the right leg, N*I ampere-turns in a coil on the left leg.

Circuit check: B_gap = mu0 N I / (g + l_fe / mu_r), l_fe = mean iron path. Fringing widens the gap's flux path, so the
gap-centre field from FEA should sit a few percent below the circuit value, and further below as g grows.
Writes raw/ccore.vtu (A_z, B, |B|) and raw/summary.json.

    sim submit sim/examples/c_core_2d --cores 4 --mem 4G -- python3 inputs/solve.py --gap 2
"""
import argparse
import json
import math
import os
import time

from netgen.occ import Glue, OCCGeometry, Rectangle
from ngsolve import (BilinearForm, CF, CoefficientFunction, GridFunction, H1, Integrate, LinearForm, Mesh, TaskManager,
                     VTKOutput, dx, grad, sqrt)

ap = argparse.ArgumentParser()
ap.add_argument("--gap", type=float, default=2.0, help="air gap, mm")
ap.add_argument("--mur", type=float, default=1000.0, help="relative permeability of the iron")
ap.add_argument("--ampere-turns", type=float, default=1000.0)
ap.add_argument("--maxh", type=float, default=2.0, help="mesh size in the iron and coil, mm")
ap.add_argument("--out", default="raw")
args = ap.parse_args()
os.makedirs(args.out, exist_ok=True)
t0 = time.time()

mm = 1e-3
mu0 = 4e-7 * math.pi
side, leg, g = 80.0, 15.0, args.gap                      # mm
coil_w = 10.0                                            # coil bundle width each side of the left leg, mm
coil_h = side - 2 * leg - 10.0                           # coil height, mm (5 mm clear of the yokes)

# Geometry in mm, centred on the core. Core = outer square minus window minus gap slot in the right leg.
def box(w, h, x, y, name, maxh=None):
    face = Rectangle(w, h).Face().Move((x, y, 0))
    face.faces.name = name
    if maxh:
        face.faces.maxh = maxh
    return face


gap = box(leg, g, side / 2 - leg, -g / 2, "gap", min(args.maxh, g / 4))
core = box(side, side, -side / 2, -side / 2, "iron", args.maxh)
core = core - box(side - 2 * leg, side - 2 * leg, -side / 2 + leg, -side / 2 + leg, "window") - gap
coil_in = box(coil_w, coil_h, -side / 2 + leg + 1.0, -coil_h / 2, "coil_in", args.maxh)       # in the window: +J
coil_out = box(coil_w, coil_h, -side / 2 - 1.0 - coil_w, -coil_h / 2, "coil_out", args.maxh)  # outside the leg: -J
air = box(5 * side, 5 * side, -2.5 * side, -2.5 * side, "air")
air.edges.name = "outer"                                   # named before the cut-outs, so only the box edges carry it
air = air - core - gap - coil_in - coil_out
core.faces.name = "iron"
shape = Glue([air, core, gap, coil_in, coil_out])

with TaskManager():
    mesh = Mesh(OCCGeometry(shape, dim=2).GenerateMesh(maxh=10.0))
    mesh.Curve(2)
    print(f"materials {sorted(set(mesh.GetMaterials()))}, elements {mesh.ne}", flush=True)
    area_coil = coil_w * coil_h * mm * mm
    j = args.ampere_turns / area_coil
    nu = mesh.MaterialCF({"iron": 1 / (mu0 * args.mur)}, default=1 / mu0)
    jz = mesh.MaterialCF({"coil_in": j, "coil_out": -j}, default=0)
    fes = H1(mesh, order=3, dirichlet="outer")
    u, v = fes.TnT()
    # Geometry is in mm: grad picks up 1/mm, dx picks up mm^2, so the stiffness term is unit-free and J carries mm^2.
    a = BilinearForm(nu * grad(u) * grad(v) * dx).Assemble()
    f = LinearForm(jz * mm * mm * v * dx).Assemble()
    A = GridFunction(fes)
    A.vec.data = a.mat.Inverse(fes.FreeDofs(), inverse="sparsecholesky") * f.vec
    B = CF((grad(A)[1], -grad(A)[0])) / mm               # T
    Bmag = sqrt(B * B)
    b_centre = abs(B(mesh(side / 2 - leg / 2, 0.0))[1])     # the gap cuts a vertical leg: flux crosses it as B_y
    gap_area = Integrate(CF(1), mesh, definedon=mesh.Materials("gap"))
    b_gap_mean = abs(Integrate(B[1], mesh, definedon=mesh.Materials("gap"))) / gap_area
    VTKOutput(mesh, coefs=[A, B, Bmag], names=["A_z", "B", "B_mag"], filename=f"{args.out}/ccore", subdivision=1).Do()

l_fe = 4 * (side - leg) - g                               # mean iron path, mm
b_circuit = mu0 * args.ampere_turns / ((g + l_fe / args.mur) * mm)
ratio = b_centre / b_circuit
print(f"gap {g} mm: B_y gap centre {b_centre:.4f} T, gap mean {b_gap_mean:.4f} T, circuit {b_circuit:.4f} T, "
      f"FEA/circuit {ratio:.3f}, unknowns {fes.ndof}, {time.time() - t0:.1f} s", flush=True)
with open(f"{args.out}/summary.json", "w") as fh:
    json.dump({"case": "c_core_2d", "gap_mm": g, "mu_r": args.mur, "ampere_turns": args.ampere_turns,
               "unknowns": fes.ndof, "B_gap_centre_T": b_centre, "B_gap_mean_T": b_gap_mean,
               "B_circuit_T": b_circuit, "fea_over_circuit": ratio, "B_max_T": max(Bmag(mesh(x, y)) for x, y in
               [(-side / 2 + leg / 2, 0), (0, side / 2 - leg / 2), (0, -side / 2 + leg / 2)])}, fh, indent=1)
