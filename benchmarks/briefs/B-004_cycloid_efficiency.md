# B-004 — cycloid gearbox efficiency versus load (literature-anchored)

**Why:** cycloid efficiency claims often rest on one friction model; this checks it.

**Status:** opens once `reference/` holds at least two independent published efficiency-vs-load datasets for single- or dual-disc cycloid reducers with stated geometry (ratio, pin count, pin diameter, eccentricity, lubricant, speed). Gathering those is REQ-0001.

**Then:** each agent builds an efficiency model from first principles (rolling/sliding at the lobe–pin contacts, output pin/roller contacts, bearings, seals, churning) for the geometry of each dataset and reports predicted vs measured efficiency at the published load points, with the friction coefficients used and their sources. Pass: within the dataset's own scatter, with no fitted coefficients beyond a documented boundary μ from a cited source.
