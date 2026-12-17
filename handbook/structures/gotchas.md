---
owner: structures
status: working
last_reviewed: 2026-12-16
sources:
  - whole-actuator contact FEA campaign, 2026-12-02 to 2026-12-07
---

# Structural analysis: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Micron slivers drop bodies silently

**Symptom:** a part is missing from the result, no error.
**Cause:** a ~1 µm countersink sliver makes the mesher drop the whole body.
**Workaround:** check the mesh status (body count and volumes) after every mesh; clean the sliver in the geometry truth.

## OCC defeature hangs

**Symptom:** meshing never returns on one part.
**Cause:** OpenCascade defeaturing stalls on some shafts and fillet chains.
**Workaround:** a per-part flag to skip defeaturing; mesh that part as is.

## Field files uploaded with every submit

**Symptom:** `sim submit` is slow and the run folder is huge.
**Cause:** VTUs written inside the case directory are part of the case sync.
**Workaround:** write VTUs to a sibling folder outside the case.
