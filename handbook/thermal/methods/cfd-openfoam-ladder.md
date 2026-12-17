---
owner: thermals
status: working
last_reviewed: 2026-12-16
sources:
  - practice ladder run with OpenFOAM v2512 on the workstation, 2026-12-16
  - Shah and London; Dean 1978; Gnielinski 1976; Kader 1981; Moser, Kim and Mansour 1999
  - Pirozzoli, Bernardini and Orlandi 2016 (Gnielinski checked against channel simulations)
---

# CFD: the OpenFOAM practice ladder

**Use it when:** a cooling case outgrows one laminar passage (a housing, a jet, turbulence), or OpenFOAM is new to you or to the machine.
**Result you get:** a solver setup you can trust, because each step matched a known answer before the next one started.

## The ladder

Take the steps in order. Stay on a step until it passes.

| Step | Known answer | What we got, finest mesh |
|---|---|---|
| 1. Two flat plates, 2-D, laminar | exact: f·Re 96, Nu 7.541 | pressure 0.03 % off, heat 0.01 %; pressure error falls 4 times per mesh doubling |
| 2. Straight rectangular duct, 3-D, laminar | Shah and London | pressure 0.2 %, heat 1 % |
| 3. The same duct wrapped round a cylinder | a second, unrelated solver ([ngsolve](cfd-first-case.md)) | pressure 0.1 %, heat under 1 %, at three speeds |
| 4. Turbulent channel, k-omega SST, cells down to the wall | Dean and channel simulation (pressure), Gnielinski and Kader (heat) | pressure 1 to 3 %, heat 4 to 7 %; **not mesh-independent yet** |
| 5. Air jet on a flat plate | published measurements | not done yet |
| 6. Jet on ribs, then the real part | step 5, then the bench | not done yet |

## Steps

1. **Run it in a pinned container** (`opencfd/openfoam-default`, by digest). Read the first trap in [gotchas](../gotchas.md) before writing the wrapper script.
2. **Write structured cases with `blockMesh`**, curves as `arc` edges. In a structured block the cell number is `i + ni (j + nj k)`, so fields can be read back with numpy alone.
3. **Steady flow with `simpleFoam`, `consistent yes`, U relaxed 0.8 to 0.9.** For a passive temperature in laminar flow, run `scalarTransportFoam` afterwards on the frozen flow; with turbulence, use the `scalarTransport` function object so it sees the eddy diffusivity.
4. **Schemes:** `bounded Gauss linearUpwind` for U and T. Never undamped `linear`. `upwind` only to get a start.
5. **Pressure solver for long thin cells:** conjugate gradients with a multigrid preconditioner. It took 3 cycles a step where plain multigrid took 50 to 120, ran 2.6 times faster and gave the same answer to 8 digits.

   ```
   p { solver PCG; tolerance 1e-12; relTol 0.1;
       preconditioner { preconditioner GAMG; smoother DICGaussSeidel; tolerance 1e-12; relTol 0.1; nVcycles 2; } }
   ```

6. **Monitor the number you care about every step** (`surfaceFieldValue`: inlet pressure, flow-weighted outlet temperature), and reject the run if it has not settled:

   ```bash
   # v[] = the monitored value at each step; settled = finite, and moved under 0.05 % over the last 50 steps
   awk '!/^#/ {v[n++] = $2} END {
       lo = hi = v[n-1]; for (i = n - 50; i < n; i++) {if (v[i] < lo) lo = v[i]; if (v[i] > hi) hi = v[i]}
       m = v[n-1] < 0 ? -v[n-1] : v[n-1]
       if (n < 60 || m == 0 || m > 1e6 || (hi - lo) / m > 5e-4) print "NOT SETTLED"; else print "settled"}' postProcessing/dp/0/*.dat
   ```

   Set the `1e6` ceiling to something absurd for your own case.
7. **Three meshes, each started from the coarser answer** (`mapFields <coarse> -consistent -sourceTime latestTime`). From a cold start the finest turbulent mesh was still 2 % off after 1,500 steps; started from the coarser answer it was within 0.5 % by step 800.
8. **Ask the queue for what the case needs.** These ran in under 1 GB. A small memory request with an honest time limit slots in beside big jobs; an 8 GB request waited.

## Walls in turbulent flow

| Wall treatment | Re 10,000 | Fast air |
|---|---|---|
| Cells down to the wall (first cell y+ under 1) | pressure 2 %, heat 7 % | Re 27,700: pressure 1 to 3 %, heat 4 % |
| Wall functions (first cell y+ about 20 to 80) | **pressure 19 % low**, heat 6 % low | Re 200,000: pressure 5 to 8 % low, heat about 1 % |

Small fans make slow air, so wall functions are out for most of our cooling: the duct is too thin, in wall units, for the first cell to sit where the formula holds.

## Check it worked

- The monitored value has settled, and is a sane number.
- Heat measured at the wall agrees with heat carried off by the air.
- The last mesh step changes the answer by under 3 %, **and** the steps are shrinking as fast as the scheme says they should.
- The reference fits the geometry, and both sides average over the same length.

## Known limits

- **Step 4 converges too slowly:** the mesh error halves per doubling where it should fall four times, so the finest answers would still move by about 1.5 to 3.5 %. The wall treatment of omega is the first suspect; not shown yet.
- Between Re 2,000 and 10,000, air is neither properly laminar nor properly turbulent. Run both models and show the spread.
- The direct-simulation friction value and the Dean and Kader formulas were taken from secondary sources; open the originals before leaning on a 1 % match.
- Nothing here has been compared with a bench measurement.
