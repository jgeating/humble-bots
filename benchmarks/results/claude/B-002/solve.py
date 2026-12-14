"""B-002: Hertz line contact, steel cylinder (D = 3 mm) on steel plane, closed form.
Route A: Hertz half-width and peak pressure; subsurface stresses on the load axis
         (McEwen / Johnson 'Contact Mechanics' eq. 4.49, plane strain sigma_y = nu(sx+sz)),
         maximised numerically over depth for the largest of the three principal shears.
Route B: independent check of the subsurface field by numerically integrating the Flamant
         line-load kernel against the elliptical pressure (no closed-form stress formula)."""
import json, time
import numpy as np
from scipy.optimize import minimize_scalar
from scipy.integrate import quad

E, NU, D, LEN, F = 210e3, 0.30, 3.0, 5.0, 400.0     # MPa, -, mm, mm, N
R = D / 2                                           # plane radius = inf
ESTAR = 1.0 / (2 * (1 - NU**2) / E)
q = F / LEN                                         # N/mm
b = np.sqrt(4 * q * R / (np.pi * ESTAR))
p0 = 2 * q / (np.pi * b)


def stresses_closed(z):
    s = np.sqrt(b**2 + z**2)
    sx = -p0 / b * ((b**2 + 2 * z**2) / s - 2 * z)
    sz = -p0 / b * b**2 / s
    return sx, sz, NU * (sx + sz)


def stresses_flamant(z):
    # sigma from line load P at x=s on surface, at point (0, z): Flamant solution
    w = lambda s: p0 * np.sqrt(max(1 - (s / b)**2, 0.0))
    r4 = lambda s: (s**2 + z**2)**2
    sx = quad(lambda s: -2 / np.pi * w(s) * z * s**2 / r4(s), -b, b, epsabs=1e-12, limit=200)[0]
    sz = quad(lambda s: -2 / np.pi * w(s) * z**3 / r4(s), -b, b, epsabs=1e-12, limit=200)[0]
    return sx, sz, NU * (sx + sz)


def tau_max(z, fn):
    sig = sorted(fn(z))
    return 0.5 * (sig[-1] - sig[0])


if __name__ == "__main__":
    t0 = time.time()
    res = {}
    for name, fn in (("closed", stresses_closed), ("flamant", stresses_flamant)):
        o = minimize_scalar(lambda z: -tau_max(z, fn), bounds=(0.3 * b, 1.5 * b), method="bounded",
                            options={"xatol": 1e-10})
        res[name] = (-o.fun, o.x)
    print(f"b = {b:.6f} mm  p0 = {p0:.3f} MPa  E* = {ESTAR:.2f}")
    for k, (t, z) in res.items():
        print(f"{k}: tau_max = {t:.4f} MPa ({t/p0:.5f} p0) at z = {z:.6f} mm ({z/b:.5f} b)")
    # surface check: largest principal shear at z -> 0 involves sigma_y
    print("tau(z=1e-6) =", tau_max(1e-6 * b, stresses_closed) / p0, "p0")
    json.dump({"b": b, "p0": p0, "res": res, "wall": time.time() - t0},
              open(__file__.replace("solve.py", "raw.json"), "w"), indent=1)
