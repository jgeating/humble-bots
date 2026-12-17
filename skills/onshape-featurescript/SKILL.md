---
name: onshape-featurescript
description: >-
  Use this skill when writing, testing, reviewing, or debugging Onshape FeatureScript code, creating custom features, defining geometric queries, building UI preconditions, or implementing 3D manipulators.
---

# Onshape FeatureScript Development Skill

FeatureScript is Onshape's domain-specific programming language for building parametric CAD features that run directly on the Onshape geometry server.

## When to Use This Skill
- Creating new custom features for Onshape Part Studios.
- Writing robust preconditions, UI annotations, and error checking (`regenError`).
- Constructing geometric queries (`qCreatedBy`, `qAdjacent`, `qGeometry`, `qUnion`).
- Evaluating geometry safely (`evPlane`, `evDistance`, `evBox3d`, `evVolume`).
- Adding interactive 3D viewport manipulators (triads, linear arrows, angular dials).

## Standard Procedures

### 1. Template & Syntax Reference
- Use the starter template at [basic_feature.fs](../../../cad/tools/featurescript/templates/basic_feature.fs).
- Review language rules and standard library imports in [cheatsheet.md](../../../cad/tools/featurescript/cheatsheet.md).

### 2. Feature Structure & Zero-API-Call Local Lint Checklist
> **STRICT QUOTA GUARD (`< 480 / 2,500` annual calls left):** `onshape-featurescript` (`fs-mcp`) consumes directly from the user's personal `2,500/yr` pool (`test_feature` burns **~5–7 calls** per run; `create_geometry` burns **~6–10**; `test_featurescript` burns **~2–4**; `put_featurescript` burns **~2–3**). **NEVER call `test_feature`, `create_geometry`, `test_featurescript`, or `read_featurescript_notes` during development.** Verify 100% locally (`0` calls) and stop until the user explicitly approves a `put_featurescript` push:

1. **Version Declaration (Match Existing Repo Files — Never Guess):** Copy the exact `FeatureScript <ver>;` and `import(path : "onshape/std/common.fs", version : "<ver>.0");` header from an existing working `.fs` file in the repo (e.g., `2892` or `3083`). Guessing a nonexistent/future version causes silent compile failure.
2. **Reserved Words & Stdlib Global Collisions:** Never name variables `box` (reserved keyword) or top-level constants `X_AXIS`, `Y_AXIS`, `Z_AXIS`, `WORLD_ORIGIN`, `XY_PLANE`, `YZ_PLANE`, `XZ_PLANE` (collides with `onshape/std/curveGeometry.fs` in real Feature Studios). Avoid nested ternaries (`a ? x : b ? y : z`).
3. **Precondition & `defaults` Map:**
   - Every input parameter must be strictly typed (`isLength`, `isAngle`, `isInteger`, `Query`, `enum`).
   - Whenever adding parameters to an existing custom feature, pass a complete `defaults` map as the 2nd argument to `defineFeature(fn, defaults)` so existing Part Studio instances do not break.
   - Use UI hints like `"Filter" : EntityType.FACE && GeometryType.PLANE` to prevent invalid selections.
4. **Execution Body & Local Python Mirror:**
   - Mirror the exact math and 2D/3D solids locally in Python (`cadquery` / `matplotlib`) across edge cases (including degenerate dimensions clamped via `MIN_SECTION >= 10 um`, non-tangent boolean overcuts `>= 0.15 mm`, and `opCreateCompositePart` for disjoint bodies) for **`0` Onshape API calls**.
   - Check if queries are empty with `isQueryEmpty(context, query)` and evaluate geometry with `ev...` functions.
5. **Error Reporting & Single-Push Discipline:** Use `reportFeatureInfo` or `throw regenError("Message", ["field"])`. Wait for explicit user approval before executing **1 single `put_featurescript` call** (`~2–3` API calls), and log it immediately in [`cad/ONSHAPE.md`](../../../cad/ONSHAPE.md).
