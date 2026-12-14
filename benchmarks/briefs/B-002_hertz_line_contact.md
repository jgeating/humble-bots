# B-002 — Hertz line contact: steel cylinder on steel plane

**Why:** cycloid ring pins on lobes and rolling-element bearings are line contacts.

| Parameter | Value |
|---|---|
| cylinder diameter | 3.00 mm |
| contact length | 5.00 mm |
| normal load | 400 N |
| both bodies | E = 210 GPa, ν = 0.30 |

**Report** in `results/<agent>/B-002/result.json`: `half_width_mm` (contact half-width b), `p_max_MPa` (peak contact pressure), `tau_max_MPa` (maximum principal shear stress beneath the surface, on the load axis) and `z_tau_max_mm` (its depth). Tolerance: 0.5 % (closed form), 3 % if you use FEA, with a mesh study.

Do not read `answers/B-002.md` before committing your result.
