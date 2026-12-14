FeatureScript 2452;
import(path : "onshape/std/geometry.fs", version : "2452.0");

/**
 * Custom Feature Template
 * Demonstrates clean preconditions, UI groupings, query filtering, and geometric operations.
 */
annotation { "Feature Type Name" : "Custom Boss & Pocket" }
export const customBossPocket = defineFeature(function(context is Context, id is Id, definition is map)
    precondition
    {
        annotation { "Name" : "Target Face", "Filter" : EntityType.FACE && GeometryType.PLANE, "MaxNumberOfPicks" : 1 }
        definition.targetFace is Query;

        annotation { "Name" : "Diameter" }
        isLength(definition.diameter, LENGTH_BOUNDS);

        annotation { "Name" : "Height" }
        isLength(definition.height, LENGTH_BOUNDS);

        annotation { "Name" : "Operation Type", "UIHint" : "SHOW_LABEL" }
        definition.opType is OperationType;

        if (definition.opType == OperationType.ADD)
        {
            annotation { "Name" : "Draft Angle" }
            isAngle(definition.draftAngle, ANGLE_BOUNDS);
        }
    }
    {
        // 1. Verify selection
        if (isQueryEmpty(context, definition.targetFace))
        {
            throw regenError("Please select a target planar face.", ["targetFace"]);
        }

        // 2. Evaluate target face plane
        const facePlane = evPlane(context, {
            "face" : definition.targetFace
        });

        // 3. Create sketch circle on target face
        const sketchId = id + "sketch1";
        const sketch = newSketchOnPlane(context, sketchId, {
            "sketchPlane" : facePlane
        });

        skCircle(sketch, "circle1", {
            "center" : vector(0, 0) * inch,
            "radius" : definition.diameter / 2
        });

        skSolve(sketch);

        // 4. Extrude geometry
        const extrudeId = id + "extrude1";
        opExtrude(context, extrudeId, {
            "entities" : qSketchRegion(sketchId),
            "direction" : facePlane.normal,
            "endBound" : BoundingType.BLIND,
            "endDepth" : definition.height
        });

        // 5. Clean up temporary sketch geometry if needed
        qCreatedBy(sketchId, EntityType.BODY);
    });

export enum OperationType
{
    annotation { "Name" : "Add Boss" }
    ADD,
    annotation { "Name" : "Cut Pocket" }
    REMOVE
}
