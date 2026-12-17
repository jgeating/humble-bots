# Cross-check checklists

Copy the list for the task type into the bundle as `CHECKLIST.md`. Add project limits the claims depend on (with their values), drop lines that cannot apply.

## Simulation (EM, structural, thermal)

- Mesh convergence: is there a mesh study with a GCI for each claimed number? Does the number move when the mesh is refined?
- Boundary conditions and symmetry: are they the right ones for this field, and is the periodicity correct for the slot/pole count?
- Material properties: source, temperature, B-H curve range; does the solution stay inside the range the data covers?
- Nonlinear convergence: did the solver or any fixed-point loop converge? Residuals stated?
- Independent parity: Maxwell-stress vs co-energy torque within 1.5 %; second solver or analytic estimate within its stated band.
- Units and conversions: peak vs RMS, line vs phase, mechanical vs electrical angle, 20 °C vs hot resistance.
- Model range: is any fitted or empirical term used outside the range it was fitted in?
- Energy and loss: watts dissipated at every operating point; do copper, iron and eddy losses add up?
- Reproducibility: does the stored result match a re-run from the stored params and code?

## PCBA

- Clearances and creepage against the fab's rules and the working voltage; copper to edge, drill to copper, annular ring.
- Current: trace and via ampacity at the stated current and temperature rise; neck-downs; parallel vias share current?
- Derating: voltage, current, temperature and ripple margins on every stressed part.
- Thermal: dissipation per part, path to ambient, hottest junction.
- Connectivity: the netlist matches the schematic intent; no unconnected or shorted nets; polarity and pinout against datasheets.
- Stack-up: layer count, copper weights and dielectric match what the analysis assumed.
- DRC run and its rule file; any waived violation has a reason.
- Assembly: fiducials, courtyard overlaps, connector access, test points.

## Feature or geometry design

- Every limit and clearance in the claims has a number and a source; none is loosened to make a part fit.
- Rebuild the outline from its driving dimensions; do the driven values come out as stated?
- Minimum wall, radius and feature size against the process (walls ≥ 0.80 mm, structural ≥ 1.50 mm).
- Every hole has a purpose and a clearance check; nothing collides with moving parts through the full motion.
- Assembly order: can it be put together and taken apart; are fasteners reachable?
- Comparisons are like for like: same model, same terms, same temperature, same constraints.
- Load path and stiffness where a part carries load; bearings by ISO 281 / ISO 76.
- Is there a simpler shape that meets the same limits?
