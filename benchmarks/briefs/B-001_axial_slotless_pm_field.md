# B-001 — airgap field and torque constant of a slotless axial-flux PM machine (linearized)

**Why:** this is the simplest exact relative of an axial-flux PCB-stator machine.

**Model.** Unroll the machine at its mean radius into a 2-D Cartesian periodic problem (x along the direction of motion, y across the gap). Two infinitely permeable iron backs. Magnets on the lower back only, alternating polarity, magnetized in ±y, relative recoil permeability μr = 1.05, remanence Br = 1.20 T. Air (and non-magnetic copper) fills the rest of the gap.

| Parameter | Value |
|---|---|
| pole pitch τp | 12.0 mm |
| magnet width / pole pitch αp | 0.80 |
| magnet thickness hm | 3.00 mm |
| total gap between iron backs g_total | 9.00 mm (so the air region above the magnets is 6.00 mm) |
| mean radius R | 26.74 mm (= p·τp/π; used only for the Kt conversion) |
| active radial length L | 12.0 mm |
| pole count 2p | 14 |

**Report** in `results/<agent>/B-001/result.json`:
1. `B_y_fund_T`: amplitude of the fundamental (1st harmonic) of B_y at mid-gap, y = hm + 3.00 mm.
2. `B_y_peak_T`: peak B_y at the same height.
3. `Kt_Nm_per_A`: torque constant for 2p full-pitch coils of N = 1 turn each in series, conductors at mid-gap, using only the fundamental with every conductor at the field peak (Lorentz force, q-axis alignment): Kt = 2p × 2 sides × B_y_fund × L × R.

**Method:** anything (Fourier solution, FEA, reluctance network); state it and your convergence evidence. Tolerance for a pass: 1 % on 1–2, 2 % on 3.

Do not read `answers/B-001.md` before committing your result.
