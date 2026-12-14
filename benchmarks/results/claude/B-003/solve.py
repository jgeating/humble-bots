"""B-003: slab, insulated at x=0, convective at x=L; exact series and implicit FD march."""
import json, time
import numpy as np
from scipy.optimize import brentq
import scipy.sparse as sp
import scipy.sparse.linalg as spla

L, K, RHO, CP, T0, TINF, H = 6e-3, 1.0, 1850.0, 1100.0, 120.0, 25.0, 25.0
ALPHA = K / (RHO * CP); BI = H * L / K


def eigen(n):
    """roots of zeta tan(zeta) = Bi, one per interval ((i)pi, (i+1/2)pi)."""
    f = lambda z: z * np.sin(z) - BI * np.cos(z)
    return np.array([brentq(f, i * np.pi + 1e-14, i * np.pi + np.pi / 2 - 1e-14) for i in range(n)])


def T_series(xs, t, n=200):
    z = eigen(n); C = 4 * np.sin(z) / (2 * z + np.sin(2 * z))
    fo = ALPHA * t / L**2
    th = np.sum(C[:, None] * np.exp(-z[:, None]**2 * fo) * np.cos(z[:, None] * np.atleast_1d(xs)[None, :] / L), axis=0)
    return TINF + (T0 - TINF) * th


def T_fd(t_end, nx, nt, track=None):
    """Crank-Nicolson, vertex-centred, ghost-node BCs. Returns T(0), T(L) at t_end, and
    (optional) linear-interpolated time where T(0) crosses `track`."""
    dx = L / (nx - 1); dt = t_end / nt; r = ALPHA * dt / dx**2
    main = np.full(nx, -2.0); up = np.ones(nx - 1); lo = np.ones(nx - 1)
    up[0] = 2.0                                     # insulated: ghost T_-1 = T_1
    lo[-1] = 2.0; main[-1] = -2.0 - 2 * dx * H / K  # convective ghost
    Lap = sp.diags([lo, main, up], [-1, 0, 1], format="csc")
    src = np.zeros(nx); src[-1] = 2 * dx * H / K * TINF
    I = sp.identity(nx, format="csc")
    A = (I - 0.5 * r * Lap).tocsc(); B = (I + 0.5 * r * Lap)
    lu = spla.splu(A)
    T = np.full(nx, T0); tc = None
    for k in range(nt):
        Tn = lu.solve(B @ T + r * src)
        if track is not None and tc is None and Tn[0] <= track < T[0]:
            tc = (k + (T[0] - track) / (T[0] - Tn[0])) * dt
        T = Tn
    return T[0], T[-1], tc


if __name__ == "__main__":
    t0 = time.time()
    print(f"alpha={ALPHA:.5e} Bi={BI} Fo60={ALPHA*60/L**2:.5f}")
    conv = []
    for n in (1, 2, 4, 10, 50, 200):
        Tc, Ts = T_series([0.0, L], 60.0, n)
        conv.append((n, Tc, Ts)); print("series n", n, Tc, Ts)
    Tc, Ts = T_series([0.0, L], 60.0, 200)
    tstar = brentq(lambda t: T_series([0.0], t, 200)[0] - 60.0, 1.0, 1e5, xtol=1e-9)
    print("series:", Tc, Ts, tstar)
    fd = []
    for nx, nt in ((31, 600), (61, 2400), (121, 9600), (241, 38400)):
        a, bsurf, _ = T_fd(60.0, nx, nt)
        _, _, tc = T_fd(1.2 * tstar, nx, int(nt * 1.2 * tstar / 60.0) , track=60.0)
        fd.append((nx, nt, a, bsurf, tc)); print("fd", nx, nt, a, bsurf, tc)
    json.dump({"series_conv": conv, "series": [Tc, Ts, tstar], "fd": fd, "wall": time.time() - t0},
              open(__file__.replace("solve.py", "raw.json"), "w"), indent=1)
    print("wall", time.time() - t0)
