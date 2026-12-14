# B-003 — 1-D transient conduction: slab, insulated back face, convective front face

**Why:** a stator PCB or a housing wall after a torque burst.

| Parameter | Value |
|---|---|
| slab thickness L | 6.00 mm (x = 0 insulated, x = L convective) |
| material | k = 1.0 W/m·K, ρ = 1850 kg/m³, cp = 1100 J/kg·K (FR-4-like) |
| initial temperature | 120 °C uniform |
| ambient | 25 °C |
| convection coefficient h | 25 W/m²·K |

**Report** in `results/<agent>/B-003/result.json`: `T_center_60s_C` (temperature at x = 0 at t = 60 s), `T_surface_60s_C` (at x = L), `t_to_60C_center_s` (time for x = 0 to reach 60 °C). Tolerance: 0.2 °C and 1 % on the time. Method: anything; the exact series solution exists.

Do not read `answers/B-003.md` before committing your result.
