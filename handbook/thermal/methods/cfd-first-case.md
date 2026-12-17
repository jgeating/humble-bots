---
owner: thermals
status: working
last_reviewed: 2026-12-16
sources:
  - first laminar CFD case (curved cooling passage round a motor), 2026-12-16
---

# CFD: first case from a textbook duct

**Use it when:** starting CFD on a new cooling passage with open-source tools (ngsolve, laminar).
**Result you get:** friction factor and Nusselt number for the real passage, anchored to a known answer, with a three-mesh check.

## Steps

1. Solve the textbook version first: a straight rectangular duct of the same section; compare f·Re and Nu with Shah and London.
2. Change one thing at a time toward the real part (curvature, then inlet, then fins).
3. Curve the cells: mesh a straight box and bend it with `SetDeformation`, rather than meshing the curved part directly.
4. Walk up in Reynolds number; start each case from the previous solution.
5. Run three meshes per case and report the spread.
6. Submit to the workstation with `sim submit` ([compute](../../compute/README.md)); keep each model to one passage.

## Check it worked

- The straight-duct case matches the textbook f·Re and Nu.
- The FE mesh has the passage's volume (netgen can return a hollow surface with no error).
- Three meshes agree.
- A second, unrelated solver agrees: OpenFOAM matched the curved case within 0.1 % on pressure and 1 % on heat at three speeds ([ladder](cfd-openfoam-ladder.md)).

## Known limits

- ngsolve with a direct solver is comfortable to about 250,000 unknowns, about a minute a step on a 32-core workstation: one passage, not a whole housing.
- Laminar only. For turbulence, jets or a whole housing, use the [OpenFOAM ladder](cfd-openfoam-ladder.md).
