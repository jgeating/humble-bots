# FeatureScript Architecture & Quick Reference

FeatureScript is Onshape's statically-typed functional/imperative language for defining parametric CAD features. It executes on Onshape's cloud geometry kernel.

---

## 1. Core Language Constructs

### Standard Imports & Versioning
```featurescript
FeatureScript 2452; // Target release version
import(path : "onshape/std/geometry.fs", version : "2452.0");
import(path : "onshape/std/evaluate.fs", version : "2452.0");
import(path : "onshape/std/manipulator.fs", version : "2452.0");
```

### Feature Definition Lifecycle
```featurescript
annotation { "Feature Type Name" : "My Feature", "Icon" : "..." }
export const myFeature = defineFeature(function(context is Context, id is Id, definition is map)
    precondition
    {
        // Parameter definitions and UI controls
    }
    {
        // Execution body (geometry modifications)
    },
    {
        // Optional feature editing logic / manipulators
    });
```

---

## 2. Common Precondition Types & UI Annotations

| Parameter Type | Declaration | Example Annotation |
| :--- | :--- | :--- |
| **Length** | `isLength(definition.len, LENGTH_BOUNDS);` | `annotation { "Name" : "Thickness" }` |
| **Angle** | `isAngle(definition.angle, ANGLE_BOUNDS);` | `annotation { "Name" : "Draft" }` |
| **Integer** | `isInteger(definition.count, POSITIVE_COUNT_BOUNDS);` | `annotation { "Name" : "Instances" }` |
| **Boolean** | `definition.flip is boolean;` | `annotation { "Name" : "Opposite Direction" }` |
| **Query (Entity)** | `definition.faces is Query;` | `annotation { "Name" : "Faces", "Filter" : EntityType.FACE }` |
| **Enum** | `definition.mode is MyMode;` | `annotation { "Name" : "Mode", "UIHint" : "SHOW_LABEL" }` |

---

## 3. Querying Geometry (`Query`)

FeatureScript operates on queries, which resolve lazily against the geometry context:

```featurescript
// Common queries
qCreatedBy(id + "extrude1", EntityType.BODY);   // Bodies created by operation
qOwnerBody(definition.targetFace);              // Body containing face
qAdjacent(definition.targetFace, AdjacencyType.EDGE); // Adjacent edges
qGeometry(qEverything(EntityType.FACE), GeometryType.PLANE); // Planar faces
qNthElement(query, 0);                          // First entity in query
qUnion([query1, query2]);                       // Combine queries
```

---

## 4. Geometric Evaluation (`evaluate.fs`)

Never guess positions or dimensions; evaluate them from the context:

```featurescript
// Planes, axes, coordinates
const facePlane = evPlane(context, { "face" : definition.targetFace });
const faceNormal = facePlane.normal;
const origin = facePlane.origin;

// Distances & bounds
const distResult = evDistance(context, { "side0" : entityA, "side1" : entityB });
const box = evBox3d(context, { "topology" : definition.targetBody });

// Mass properties
const vol = evVolume(context, { "entities" : definition.targetBody });
```

---

## 5. Operations (`op...` vs `f...`)

- **`f...` Features**: High-level features equivalent to user UI clicks (e.g., `fExtrude`, `fFillet`, `fChamfer`).
- **`op...` Operations**: Low-level kernel commands (e.g., `opExtrude`, `opBoolean`, `opDeleteFace`, `opTransform`).

```featurescript
// Boolean operation
opBoolean(context, id + "boolean1", {
    "tools" : qCreatedBy(id + "bossExtrude", EntityType.BODY),
    "targets" : definition.targetBody,
    "operationType" : BooleanOperationType.UNION
});
```

---

## 6. Debugging & Error Handling

```featurescript
// Logging to Onshape Feature Studio console
println("Computed dimension: " ~ definition.length);

// Throwing a user-facing regeneration error
if (isQueryEmpty(context, definition.faces))
{
    throw regenError("Select at least one planar face.", ["faces"]);
}

// Visual debug geometry overlay
debug(context, definition.targetFace, DebugColor.RED);
```
