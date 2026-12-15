# Fusion gotchas

Traps found while scripting Autodesk Fusion through its API: the local Fusion MCP (Python) and the cloud Fusion Compute MCP (TypeScript). Each one cost real time. Add a line when you hit a new one, with the Fusion version if it matters.

## Modelling

- **An extrude cut hits every body it passes through, in other components too.** Always set `ExtrudeFeatureInput.participantBodies = [own body]`, for joins as well. Fixing it afterwards needs `timelineObject.rollTo(True)`, and `feature.parentComponent` may then name the wrong owner.
- **Inferred constraints.** A rectangle whose corner lands on another corner or a dimensioned point gets a constraint Fusion inferred, and the next dimension then fails as over-constrained. Draw a little off and let the dimensions pull it true.
- **Diameter to a centre line:** `sketchDimensions.addLinearDiameterDimension(centerLine, line, textPoint)`. It reads as the full diameter, not the radius.
- **Circular-pattern copies read as loose** (`isFullyConstrained` false) although the pattern fixes them: an angle dimension then over-constrains. Add a construction ray from the centre to each copy; the sketch then reads fully constrained (2707.1.23).
- **`isFixed` on a point, then `SketchPoint.move`, silently does nothing.** Unfix, move, then fix again.
- **`e` is not a valid parameter name** (it is Euler's constant). Renaming a parameter to a name that already exists fails silently.
- **Male threads by boolean are unreliable** in script kernels: long helical grooves cut into a cylinder fail without an error. Check the volume, or model the thread as a fused ridge trimmed with a box.

## Components, occurrences, joints

- **The first `addNewComponent` in a design is grounded to its parent**, and a joint to it then fails with "conflicts with assembly relationships". Set `isGroundToParent = False` first.
- **`transform2` on a child occurrence needs a root proxy** (`child.createForAssemblyContext(parentOcc)`). Otherwise give the transform when you create it: `addNewComponent(matrix)`.
- **`transform2` set after insert does not last in a parametric design.** It reads back right at once, but the next `computeAll()` puts the occurrence back at its insert matrix (`snapshots.hasPendingSnapshot` turns True). Give the transform to `addByInsert` / `addNewComponent`, or capture the position with `design.snapshots.add()`, which adds a Position item to the timeline (2707.1.23).
- **A rigid joint to an occurrence nested inside another inserted assembly** moved the moving occurrence's transform, but its children and bodies stayed put (2707.1.23). Read the nested occurrence's `transform2` after a `computeAll()` and insert at it instead.
- **Opening an assembly by script opens its referenced documents too**, hidden, and they stay in `app.documents` after it closes. Close only your own folder's (`fx.close_mine()`).
- **Grounding every occurrence adds a Pin item to the timeline for each one.** Ground one part and use a rigid group for the rest.
- **The first occurrence of a KiCad STEP import may refuse to move.** Use `addExistingComponent` at the target transform, then delete the stuck one.

## Derive and references

- **Derive brings in** sketches, construction planes, components and favourite parameters. Since 2026-12 parameters arrive renamed `<name>_Ref` and read-only. The suffix grows by one at each level (`a_Ref_Ref`), so names can collide.
- **Derived parameter values freeze when the Derive is made.** Through the API, `getLatestVersion()` plus `computeAll()` plus save, close and reopen still leaves the old value; derived geometry does update. A fresh Derive reads current values. (Fusion 2707.1.23; the UI Get Latest button was not tested.)
- **Toggling a Derive's favourites off and on** leaves any used `_Ref` parameter behind as a frozen orphan and adds a new `<name>_Ref1`.
- **Joint origins do not derive.** The feature builds healthy, but no joint origin appears. Joint origins at the source root are skipped silently.
- **`isPlaceObjectsAtOrigin`** puts a derived component at the target's origin instead of where it sat in the source.
- **`DeriveFeatures.createInput(sourceDesign)`** takes a Design, not a DataFile. `sourceEntities` needs assembly-context proxies (a native body fails with "invalid argument"). `setSourceEntities(entities, excluded)` needs both arguments.
- **Derived sketch geometry arrives unconstrained.** Set curves and points `isFixed`. Updates from the source still flow.
- **`documentReference.version` jumps as soon as the source saves**, even though the geometry is still old. Trust `isOutOfDate`.
- **A joint on a sketch point takes the sketch plane's axes**, not the model's. Put a construction point on the sketch point (`setByPoint`) and join to that to get model axes.
- **References follow the file, not its name.** Renaming and moving a document into `archived/` leaves every assembly that inserted it still pointing at it. Rebuild or replace the reference.
- **API Get Latest, what works:** poll the Derive's `documentReference.isOutOfDate` until it is True, then call `doc.updateAllReferences()` and `computeAll()`. `documentReferences` reads 0 and `getLatestVersion()` throws on a document opened by script. **Never save a consumer before checking its geometry:** saving too early pins it as latest with old geometry.
- **Sketches drawn on derived geometry don't re-solve after an API update.** Projected curves move; the part's own constrained curves and the features built on them stay put. A part built fresh after the edit comes out right, so agent parts regenerate ([`METHOD.md`](METHOD.md) §5).
- **Clearing a document for a regenerate:** `timeline.moveToEnd()`, then delete each item's `entity` from the last to the first (check it is still valid: deleting one can take later ones with it), then any occurrence left. The file, and every reference to it, stays.
- **Through the API, Get Latest can silently do nothing.** A part whose Derive was made by script showed 0 `documentReferences`, and the Derive's `documentReference` threw "InternalValidationError : doc". `updateAllReferences()` returned True, but the geometry stayed old. (2707.1.23; the UI button was not tried.)
- **Anything placed by number stays put.** A frame marker or a component placed by transform does not follow a later sketch edit, even though Derive and Get Latest pass the sketch itself through. Attach it to the sketch geometry (constraints, or a joint to a sketch point).
- **`documentReferences` can be empty until the design computes**: read them after `computeAll()`.
- **Order matters.** Derive reads the saved source: save the source, Get Latest in the consumer, then save the consumer. Saving a top level saves every part whose Derive updated.
- **Derive goes into the active component**, whichever component's `deriveFeatures` you call. To derive into a holder, `occ.activate()` first, then `design.activateRootComponent()`.
- **Derive into a placed holder needs `isPlaceObjectsAtOrigin = True`.** Otherwise the derived sketches keep their source position and ignore the holder's transform.
- **`sourceEntities` takes occurrences, not components** ("invalid argument entities"). The holders then come across as components with their placement.
- **Links:** `SketchEntity.isLinked` / `isReference` and `referencedEntity` return the exact source edge. They return null when the reference is not parametric. The MCP has no query type for links; read them through a script.

## Scripts and the MCP

- **A script that raises usually rolls back its whole transaction, but not always.** Sketches made before the error can stay behind as empty leftovers named "(1)", "(2)". Look for them.
- **MCP calls time out at about 60 s while Fusion keeps running.** Wait instead of sending the call again.
- **Screenshots capture the active document only.** Activate yours, take the shot, then give back the document that was active: the owner or another session may be working in it.
- **Timeline groups report `healthState` 5.** Read the children for the real health.
- **Per-face appearance edits are very slow.** Thousands of them can hang Fusion. Recolour by editing the shared appearance's `opaque_albedo` once.
- **Section analysis is not in the API.** For a section picture, copy the bodies with `TemporaryBRepManager`, take a box difference into a scratch direct-modelling document, then screenshot.
- **`fireCustomEvent` returns False** when its event was registered by an MCP-run script. Main-thread events need a real add-in started from Utilities › Add-Ins.
- **After `saveAs`, `dataFile.id` is a local path until the upload lands**, and `latestVersionNumber` lags too. Opening the file in the same script fails ("Missing key for PIMOpenWorkflowTracker"), and so does inserting it ("InternalValidationError : group"). Do it in the next call.
- **A design made by script has no material**, so `body.appearance` is None. Set `body.material` (or an appearance) on every body.
- **`DataFile.versions.item(0)` is the newest version**, not the first.
- **Bodies show black, in the Fusion window and in captures, when they wear a metal appearance** (Aluminum - Satin, Steel - Satin, which `body.material` brings) and the viewport lighting is dark: a metal draws by reflecting the environment. A plain light paint then reads only as dark slate. What works: a non-metal paint copied into the design (`appearances.addByCopy`), light `opaque_albedo`, roughness 0.8, and a little emission tinted the same colour (`opaque_emission` True, `opaque_luminance` 300, `opaque_luminance_modifier` = the colour). Mass still comes from the material. Never set a black appearance (seen 2026-12-15, 2707.1.23; `fx.colour` in the demo build).
- **The first capture after opening a large assembly can come back blank white.** Take it again.
- **Mass properties:** `getXYZMomentsOfInertia` is about the world origin, and its products come back as tensor elements (xy = −∫xy dm).
- **Configurations work through the API:** `design.createConfiguredDesign()`, `columns.addVisibilityColumn(occ)`, then a cell `.value` per row.
- **Never call `purchase` or the AI image operations** without the owner's yes. They can spend Flex tokens.

## Cloud Fusion Compute MCP (TypeScript)

- **TypeScript only, no Python.** `Design.cast` won't compile (use `as Design`). Const enums can't be aliased. `rootComponent.name` can't be set (`saveAs` names it).
- **Beta limits:** 2 sessions at once, 1 h per session, it stops after 15 min idle, one call at a time per session, and a call fails after 300 s. Each call takes about 2 to 20 s.
- **Screenshots** honour `directions` (front, top, iso…) and width and height. Camera edits throw, and section analysis does not render headless. For a section, split bodies on a plane and remove features in a session you never save. A section view comes out as "bottom".
- **Edit parts with their assembly closed.** Saves can drop edits made while the assembly is open.
- **`doc.updateAllReferences()`** pulls the latest versions. Ground sub-occurrences through `root.allOccurrences` proxies. `DataFile.move(folder)` works. `doc.close()` once crashed the worker.

## CAM

- **A 2D contour's cutting side comes from the chain's `isReverted`, not from `compensation`.** Compensation left or right only flips climb and conventional. A wrong side once cut 3 mm oversize pockets.
- **After any reselect or derived update, post to scratch and check.** Use a generic post (grbl) and check that the finish path sits about stock-to-leave from the roughing path (KD-tree distance) before the owner posts for real.
- **Giving an operation a new tool resets spindle speed and coolant to the tool's preset.** Air coolant and a 16,000 rpm spindle once landed on a machine that has neither. Recheck both against the machine's limits.
- **Use the machine maker's post processor**, not one from Fusion's library, when the maker publishes one.
- **A derived CAM document sees changes only after `updateAllReferences`** (with the Design workspace active) and `computeAll`.

## STEP import

- **KiCad writes some bend faces as horn tori** (`ADVANCED_FACE .F.`), and Fusion then fills the wrong side. Flipping the face sense to `.T.` fixes it. Check the volume against the maker's model.
