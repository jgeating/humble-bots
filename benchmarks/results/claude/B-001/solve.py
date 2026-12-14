"""B-001: slotless PM field between two infinitely permeable iron backs.
Route A: exact 2-D Fourier (scalar potential) per odd harmonic.
Route B: conservative finite-difference solve of div(mu0*mur*grad(phi)) = div(Br y_hat),
         phi = 0 on both iron backs, periodic in x over one pole pair."""
import json, time
import numpy as np
import scipy.sparse as sp
import scipy.sparse.linalg as spla

MU0 = 4e-7 * np.pi
BR, MUR = 1.20, 1.05
TAU, ALPHA, HM, G = 12.0e-3, 0.80, 3.00e-3, 9.00e-3
L_ACT, R_MEAN, P2 = 12.0e-3, 26.74e-3, 14
Y_EVAL = HM + 3.00e-3


def fourier_By(x, y, nmax):
    """B_y in the air region (hm <= y <= g); magnet centred at x = 0 (north up)."""
    ha = G - HM
    By = np.zeros_like(x)
    for n in range(1, nmax + 1, 2):
        k = n * np.pi / TAU
        Brn = 4 * BR / (n * np.pi) * np.sin(n * np.pi * ALPHA / 2)
        # overflow-safe: cosh(k(g-y))/[cosh(k ha) + mur sinh(k ha) coth(k hm)]
        ratio = np.exp(-k * (y - HM)) * (1 + np.exp(-2 * k * (G - y))) / (1 + np.exp(-2 * k * ha))
        By += Brn * ratio / (1 + MUR * np.tanh(k * ha) / np.tanh(k * HM)) * np.cos(k * x)
    return By


def fd_By(h):
    nx = int(round(2 * TAU / h)); ny = int(round(G / h))
    xc = (np.arange(nx) + 0.5) * h - TAU            # cell centres, x in [-tau, tau)
    yc = (np.arange(ny) + 0.5) * h
    Xc, Yc = np.meshgrid(xc, yc, indexing="ij")
    inmag = Yc < HM
    mu = np.where(inmag, MUR, 1.0)
    pol = np.where(np.abs(Xc) < ALPHA * TAU / 2, 1.0, np.where(np.abs(np.abs(Xc) - TAU) < ALPHA * TAU / 2, -1.0, 0.0))
    br = np.where(inmag, BR * pol, 0.0)
    # nodes: i in 0..nx-1 (periodic, node i at x = -tau + i*h), j in 0..ny (j=0,ny Dirichlet)
    nj = ny - 1                                     # interior node rows j=1..ny-1
    idx = lambda i, j: (i % nx) * nj + (j - 1)
    rows, cols, vals = [], [], []
    rhs = np.zeros(nx * nj)
    for i in range(nx):
        cl, cr = (i - 1) % nx, i                    # cells left/right of node column i
        for j in range(1, ny):
            r = idx(i, j); diag = 0.0
            # vertical edges (j -> j+1 uses cells row j; j -> j-1 uses row j-1)
            for jj, crow, sgn in ((j + 1, j, +1), (j - 1, j - 1, -1)):
                m = 0.5 * (mu[cl, crow] + mu[cr, crow]); b = 0.5 * (br[cl, crow] + br[cr, crow])
                diag += m
                if 1 <= jj <= ny - 1:
                    rows.append(r); cols.append(idx(i, jj)); vals.append(-m)
                # outward flux term from Br: sgn*b*h/MU0 moves to rhs
                rhs[r] -= sgn * b / MU0 * h
            for ii, ccol in ((i + 1, cr), (i - 1, cl)):
                m = 0.5 * (mu[ccol, j - 1] + mu[ccol, j])
                diag += m
                rows.append(r); cols.append(idx(ii, j)); vals.append(-m)
            rows.append(r); cols.append(r); vals.append(diag)
    A = sp.csr_matrix((vals, (rows, cols)), shape=(nx * nj, nx * nj))
    # node equation: sum_faces mu*(phi_i - phi_nb) + sgn*b*h/mu0 = 0  (flux B = -mu0 mu grad phi + Br)
    phi_in = spla.spsolve(A.tocsc(), rhs)
    phi = np.zeros((nx, ny + 1)); phi[:, 1:ny] = phi_in.reshape(nx, nj)
    jy = int(round(Y_EVAL / h))
    By = -MU0 * (phi[:, jy + 1] - phi[:, jy - 1]) / (2 * h)
    xn = -TAU + np.arange(nx) * h
    return xn, By


def fund(x, By):
    return 2 * np.mean(By * np.cos(np.pi * x / TAU))


if __name__ == "__main__":
    t0 = time.time(); out = {"fourier": [], "fd": []}
    xs = np.linspace(-TAU, TAU, 20001)[:-1]
    for nmax in (1, 11, 51, 201, 1001, 4001):
        By = fourier_By(xs, Y_EVAL, nmax)
        out["fourier"].append((nmax, fund(xs, By), By.max()))
    for h in (0.2e-3, 0.1e-3, 0.05e-3, 0.025e-3):
        xn, By = fd_By(h)
        out["fd"].append((h * 1e3, fund(xn, By), By.max()))
    for k, v in out.items():
        print(k); [print("  ", r) for r in v]
    Bf = out["fourier"][-1][1]; Bpk = out["fourier"][-1][2]
    Kt = P2 * 2 * Bf * L_ACT * R_MEAN
    print("Kt", Kt, "wall", time.time() - t0)
    json.dump({"out": out, "Bf": Bf, "Bpk": Bpk, "Kt": Kt, "wall": time.time() - t0},
              open(__file__.replace("solve.py", "raw.json"), "w"), indent=1)
