FeatureScript 3149;
import(path : "onshape/std/common.fs", version : "3149.0");

// ============================================================================
// EYOU RP50H housing and output group, every part from one table.
//
// Frame (the skeleton's): axis along Z, z = 0 on the output plate face, +Z toward
// the output, so the actuator lies at negative z. Each part is a revolved [r, z]
// outline (mm) plus a list of operations:
//   hole  : revolved hole tool (counterbore, 90 deg countersink, drill, 118 deg
//           point or flat bottom), copied to every angle, then subtracted
//   boss  : cylinder joined to the part, copied to every angle
//   slot  : box cut, copied to every angle (keyways)
//   round : fillet on the circular edge through a given [r, z] point
// Holes start on plane z and run along s (-1 = toward the rear, +1 = forward).
// Numbers: geats eyou-rp/RP50H (jobs_rp50h.json, NOTES_build.md, README decisions).
//
// Paste with FS_CROSSED_ROLLER_BEARING.fs appended (without its two header
// lines): the "CRB" choice calls its buildCrossedRollerBearing().
// ============================================================================

export enum RP50HPart
{
    annotation { "Name" : "All parts" }
    ALL,
    annotation { "Name" : "Housing" }
    HOUSING,
    annotation { "Name" : "Front ring" }
    FRONT_RING,
    annotation { "Name" : "Rear ring" }
    REAR_RING,
    annotation { "Name" : "Dome cover" }
    DOME_COVER,
    annotation { "Name" : "Output plate" }
    OUTPUT_PLATE,
    annotation { "Name" : "Output carrier" }
    OUTPUT_CARRIER,
    annotation { "Name" : "Carrier rear plate" }
    CARRIER_REAR_PLATE,
    annotation { "Name" : "Output cap" }
    OUTPUT_CAP,
    annotation { "Name" : "Through tube" }
    THROUGH_TUBE,
    annotation { "Name" : "CRB (IKO CRBT 405 A)" }
    CRB
}

annotation { "Feature Type Name" : "EYOU RP50H parts",
             "Feature Type Description" : "Housing and output group of the EYOU RP50H, built from one table" }
export const eyouRp50hParts = defineFeature(function(context is Context, id is Id, definition is map)
    precondition
    {
        annotation { "Name" : "Part" }
        definition.part is RP50HPart;
        annotation { "Name" : "With the crossed roller bearing", "Default" : true }
        definition.withCrb is boolean;
    }
    {
        var built = 0;
        for (var i = 0; i < size(PARTS); i += 1)
        {
            const p = PARTS[i];
            if (definition.part != RP50HPart.ALL && definition.part != p.part)
                continue;
            buildPart(context, id + ("p" ~ i), p);
            built += 1;
        }
        if (definition.part == RP50HPart.CRB || (definition.part == RP50HPart.ALL && definition.withCrb))
        {
            // IKO CRBT 405 A, 40 x 51 x 5, centred in the housing seat (-4.2 .. -9.2).
            buildCrossedRollerBearing(context, id + "crb", 40 * millimeter, 51 * millimeter, 5 * millimeter, 0 * millimeter);
            opTransform(context, id + "crbMove", {
                        "bodies" : qBodyType(qCreatedBy(id + "crb", EntityType.BODY), BodyType.SOLID),
                        "transform" : transform(vector(0, 0, -6.7) * millimeter) });
            built += 1;
        }
        reportFeatureInfo(context, id, built ~ " parts built");
    });

// ---------------------------------------------------------------- patterns (deg)
function every(count is number, start is number) returns array
{
    var a = [];
    for (var i = 0; i < count; i += 1)
        a = append(a, start + i * 360 / count);
    return a;
}

const FRONT_CUSTOMER = every(12, 15);       // 12 x M2.5 on PCD 54.5
const RING_SCREWS_12 = every(12, 0);        // 12 x M2 front ring screws
const RING_SCREWS_6 = every(6, 30);         // 6 x M2 rear ring screws
const OUTPUT_M3 = every(6, 0);              // 6 x M3 on PCD 33
const DOWELS = [90, 210, 330];              // 3 x 3 on PCD 34
const PLATE_SCREWS = [78, 198, 318];        // 3 x M2 on PCD 29.5
const CAP_SCREWS = [0, 120, 240];           // 3 x M1.6 on PCD 21
const POSTS = [0.4, 119.6, 240];            // carrier posts r 14.5
const PLANET_PINS = [60, 179.19, 300.81];   // planet-2 pins r 12.95
const SLEEVE_SCREWS = [0, 120, 240];        // motor sleeve M2 r 13
const RING2_PINS = [90, 210, 330];          // Ring 2 half holes r 23.55

const AL = material("Aluminum 6061", 2.7 * gram / centimeter ^ 3);
const STEEL_42CRMO4 = material("Steel 42CrMo4 QT", 7.85 * gram / centimeter ^ 3);

// ---------------------------------------------------------------- the table
const PARTS = [
    { "part" : RP50HPart.HOUSING, "name" : "Housing", "color" : color(0.561, 0.639, 0.722), "material" : AL,
      "poly" : [[29.5, -4.2], [29.5, -13.2], [28, -14.7], [28, -41.7], [29.5, -43.2], [29.5, -53], [25.6, -53],
                [25.6, -51.4], [25, -51.4], [25, -33.65], [24, -33.65], [24, -32.65], [25, -32.65], [25, -19],
                [8.5, -19], [8.5, -17], [23.3, -17], [23.3, -9.2], [25.5, -9.2], [25.5, -4.2]],
      "ops" : [
          { "k" : "hole", "n" : "M2.5 front tapped 6", "r" : 27.25, "a" : FRONT_CUSTOMER, "z" : -4.2, "s" : -1, "d" : 2.05, "csk" : 2.75, "depth" : 7.8 },
          { "k" : "hole", "n" : "M2 front ring tapped 5", "r" : 27.25, "a" : RING_SCREWS_12, "z" : -4.2, "s" : -1, "d" : 1.6, "csk" : 2.2, "depth" : 6.6 },
          { "k" : "hole", "n" : "M2.5 rear tapped 6", "r" : 27.25, "a" : FRONT_CUSTOMER, "z" : -53, "s" : 1, "d" : 2.05, "csk" : 2.75, "depth" : 7.8 },
          { "k" : "hole", "n" : "M2 rear ring tapped 4.5", "r" : 27.25, "a" : RING_SCREWS_6, "z" : -53, "s" : 1, "d" : 1.6, "csk" : 2.2, "depth" : 6.1 },
          { "k" : "hole", "n" : "M2 sleeve clearance csk", "r" : 13, "a" : SLEEVE_SCREWS, "z" : -17, "s" : -1, "d" : 2.4, "csk" : 4.6, "depth" : 2.5, "tip" : 180 },
          { "k" : "hole", "n" : "Ring 2 pin half holes 1.5", "r" : 23.55, "a" : RING2_PINS, "z" : -9.2, "s" : -1, "d" : 1.5, "depth" : 6.2, "tip" : 180 },
          { "k" : "slot", "n" : "Keyways x4", "bx" : [[26.2, -1.5, -38.2], [31, 1.5, -18.2]], "a" : [0, 90, 180, 270] }
      ] },
    { "part" : RP50HPart.FRONT_RING, "name" : "Front ring", "color" : color(0.878, 0.627, 0.188), "material" : AL,
      "poly" : [[23.9, -0.5], [29.5, -0.5], [29.5, -4.2], [23.9, -4.2]],
      "ops" : [
          { "k" : "hole", "n" : "M2.5 customer clearance 2.6", "r" : 27.25, "a" : FRONT_CUSTOMER, "z" : -0.5, "s" : -1, "d" : 2.6, "depth" : 4.5, "tip" : 180 },
          { "k" : "hole", "n" : "M2 ring screw csk 4.0", "r" : 27.25, "a" : RING_SCREWS_12, "z" : -0.5, "s" : -1, "d" : 2.4, "csk" : 4.0, "depth" : 4.5, "tip" : 180 }
      ] },
    { "part" : RP50HPart.REAR_RING, "name" : "Rear ring", "color" : color(0.780, 0.478, 0.227), "material" : AL,
      "poly" : [[25, -53], [29.5, -53], [29.5, -55.5], [24, -55.5], [24, -54], [25, -54]],
      "ops" : [
          { "k" : "hole", "n" : "M2.5 customer clearance 2.6", "r" : 27.25, "a" : FRONT_CUSTOMER, "z" : -55.5, "s" : 1, "d" : 2.6, "depth" : 3, "tip" : 180 },
          { "k" : "hole", "n" : "M2 ring screw csk 4.0", "r" : 27.25, "a" : RING_SCREWS_6, "z" : -55.5, "s" : 1, "d" : 2.4, "csk" : 4.0, "depth" : 3, "tip" : 180 }
      ] },
    { "part" : RP50HPart.DOME_COVER, "name" : "Dome cover", "color" : color(0.420, 0.557, 0.353), "material" : AL,
      "poly" : [[22, -53], [24.9, -53], [24.9, -54], [23.5, -54], [23.5, -56], [20, -59.5], [3.5, -59.5], [3.5, -58],
                [19.4, -58], [22, -55.4]],
      "ops" : [] },
    { "part" : RP50HPart.OUTPUT_PLATE, "name" : "Output plate", "color" : color(0.290, 0.498, 0.757), "material" : AL,
      "poly" : [[12.55, 0], [23.4, 0], [23.7, -0.3], [23.7, -3.7], [21.7, -3.7], [21.7, -4.2], [20, -4.2], [20, -3.55],
                [12.25, -3.55], [12.25, -0.3]],
      "ops" : [
          { "k" : "hole", "n" : "M3 boss clearance 5.2", "r" : 16.5, "a" : OUTPUT_M3, "z" : 0, "s" : -1, "d" : 5.2, "depth" : 4.5, "tip" : 180 },
          { "k" : "hole", "n" : "Dowel holes 3", "r" : 17, "a" : DOWELS, "z" : 0, "s" : -1, "d" : 3, "depth" : 4.5, "tip" : 180 },
          { "k" : "hole", "n" : "M2 plate screw cbore 4.2 x 0.5 + csk", "r" : 14.75, "a" : PLATE_SCREWS, "z" : 0, "s" : -1, "d" : 2.4,
            "cb" : 4.2, "cbDepth" : 0.5, "csk" : 4.2, "depth" : 4.5, "tip" : 180 }
      ] },
    { "part" : RP50HPart.OUTPUT_CARRIER, "name" : "Output carrier", "color" : color(0.361, 0.361, 0.400), "material" : STEEL_42CRMO4,
      "poly" : [[2.9, -1.85], [12.25, -1.85], [12.25, -3.55], [20, -3.55], [20, -9.2], [21.2, -9.2], [21.2, -9.5], [2.9, -9.5]],
      "ops" : [
          { "k" : "boss", "n" : "M3 bosses 5", "r" : 16.5, "a" : OUTPUT_M3, "z" : -3.55, "s" : 1, "d" : 5, "len" : 3.5 },
          { "k" : "boss", "n" : "Carrier posts 4.5", "r" : 14.5, "a" : POSTS, "z" : -9.5, "s" : -1, "d" : 4.5, "len" : 5.4 },
          { "k" : "hole", "n" : "M3 tapped 6 (drill 2.5 x 8)", "r" : 16.5, "a" : OUTPUT_M3, "z" : -0.05, "s" : -1, "d" : 2.5, "csk" : 3.3, "depth" : 8 },
          { "k" : "hole", "n" : "Dowel holes 3 thru", "r" : 17, "a" : DOWELS, "z" : -3.55, "s" : -1, "d" : 3, "depth" : 6.5, "tip" : 180 },
          { "k" : "hole", "n" : "M2 tapped thru (drill 1.6)", "r" : 14.75, "a" : PLATE_SCREWS, "z" : -3.55, "s" : -1, "d" : 1.6, "csk" : 2.2, "depth" : 6.5, "tip" : 180 },
          { "k" : "hole", "n" : "M1.6 tapped 3.2 (drill 1.25 x 4.6)", "r" : 10.5, "a" : CAP_SCREWS, "z" : -1.85, "s" : -1, "d" : 1.25, "csk" : 1.76, "depth" : 4.6 },
          { "k" : "hole", "n" : "M2 tapped 4.5 in posts (drill 1.6 x 5.8)", "r" : 14.5, "a" : POSTS, "z" : -14.9, "s" : 1, "d" : 1.6, "csk" : 2.2, "depth" : 5.8 },
          { "k" : "hole", "n" : "Planet 2 pin holes 3 x 3.1", "r" : 12.95, "a" : PLANET_PINS, "z" : -9.5, "s" : 1, "d" : 3, "depth" : 3.1, "tip" : 180 },
          { "k" : "hole", "n" : "Sun 2 recess 10.4 x 0.5", "r" : 0, "a" : [0], "z" : -9.5, "s" : 1, "d" : 10.4, "depth" : 0.5, "tip" : 180 }
      ] },
    { "part" : RP50HPart.CARRIER_REAR_PLATE, "name" : "Carrier rear plate", "color" : color(0.722, 0.290, 0.290), "material" : STEEL_42CRMO4,
      "poly" : [[5, -14.9], [18, -14.9], [18, -16.4], [5, -16.4]],
      "ops" : [
          { "k" : "hole", "n" : "Planet 2 pin holes 3 thru", "r" : 12.95, "a" : PLANET_PINS, "z" : -16.4, "s" : 1, "d" : 3, "depth" : 2, "tip" : 180 },
          { "k" : "hole", "n" : "M2 clearance 2.4 + csk 4.6", "r" : 14.5, "a" : POSTS, "z" : -16.4, "s" : 1, "d" : 2.4, "csk" : 4.6, "depth" : 2, "tip" : 180 },
          { "k" : "hole", "n" : "Sun 2 counterbore 12.8 x 0.5", "r" : 0, "a" : [0], "z" : -14.9, "s" : -1, "d" : 12.8, "depth" : 0.5, "tip" : 180 }
      ] },
    { "part" : RP50HPart.OUTPUT_CAP, "name" : "Output cap", "color" : color(0.627, 0.353, 0.690), "material" : AL,
      "poly" : [[2.5, -0.35], [12.25, -0.35], [12.25, -1.85], [2.5, -1.85]],
      "ops" : [
          { "k" : "round", "n" : "R1 bore entry", "at" : [2.5, -0.35], "rad" : 1 },
          { "k" : "hole", "n" : "M1.6 cbore 3.4 x 0.3 + csk", "r" : 10.5, "a" : CAP_SCREWS, "z" : -0.35, "s" : -1, "d" : 1.8,
            "cb" : 3.4, "cbDepth" : 0.3, "csk" : 3.4, "depth" : 1.7, "tip" : 180 }
      ] },
    { "part" : RP50HPart.THROUGH_TUBE, "name" : "Through tube", "color" : color(0.851, 0.788, 0.290), "material" : AL,
      "poly" : [[2.1, -1.85], [2.9, -1.85], [2.9, -56.4], [2.1, -56.4]],
      "ops" : [] }
];

// ---------------------------------------------------------------- builders
const RP_AXIS = line(vector(0, 0, 0) * meter, vector(0, 0, 1));
// Sketch x = world X (radius), sketch y = world Z (height).
function rzPlane(r is number) returns Plane
{
    return plane(vector(r, 0, 0) * millimeter, vector(0, -1, 0), vector(1, 0, 0));
}

function buildPart(context is Context, pid is Id, p is map)
{
    // Every id sits under pid + op, so each parent id stays contiguous in the history.
    // The part is whatever solid pid has made that is not a live tool.
    revolveRZ(context, pid + "main", 0, p.poly);
    const all = qBodyType(qCreatedBy(pid, EntityType.BODY), BodyType.SOLID);
    for (var j = 0; j < size(p.ops); j += 1)
    {
        const op = p.ops[j];
        const oid = pid + ("o" ~ j);
        if (op.k == "hole" || op.k == "slot")
        {
            var seed;
            if (op.k == "hole")
                seed = holeTool(context, oid + "t", op);
            else
            {
                fCuboid(context, oid + "t", { "corner1" : vector(op.bx[0][0], op.bx[0][1], op.bx[0][2]) * millimeter,
                            "corner2" : vector(op.bx[1][0], op.bx[1][1], op.bx[1][2]) * millimeter });
                seed = qCreatedBy(oid + "t", EntityType.BODY);
            }
            const tool = aroundAxis(context, oid + "p", seed, op.a);
            opBoolean(context, oid + "cut", { "tools" : tool, "targets" : qSubtraction(all, tool),
                        "operationType" : BooleanOperationType.SUBTRACTION });
        }
        else if (op.k == "boss")
        {
            const t0 = -0.1;  // reach 0.1 into the part so the join is not face to face
            const seed = revolveRZ(context, oid + "t", op.r, [[0, op.z + op.s * t0], [op.d / 2, op.z + op.s * t0],
                        [op.d / 2, op.z + op.s * op.len], [0, op.z + op.s * op.len]]);
            aroundAxis(context, oid + "p", seed, op.a);
            opBoolean(context, oid + "join", { "tools" : all, "operationType" : BooleanOperationType.UNION });
        }
        else if (op.k == "round")
        {
            opFillet(context, oid + "round", {
                        "entities" : qContainsPoint(qOwnedByBody(all, EntityType.EDGE), vector(op.at[0], 0, op.at[1]) * millimeter),
                        "radius" : op.rad * millimeter });
        }
    }
    setProperty(context, { "entities" : all, "propertyType" : PropertyType.NAME, "value" : p.name });
    setProperty(context, { "entities" : all, "propertyType" : PropertyType.APPEARANCE, "value" : p.color });
    setProperty(context, { "entities" : all, "propertyType" : PropertyType.MATERIAL, "value" : p.material });
}

// Revolves a closed [r, z] outline (mm), drawn at radius offset r0 on the XZ plane,
// a full turn about the vertical line through (r0, 0). Returns the body.
function revolveRZ(context is Context, id is Id, r0 is number, outline is array) returns Query
{
    var pts = [];
    for (var q in outline)
        pts = append(pts, vector(q[0], q[1]) * millimeter);
    const sketch = newSketchOnPlane(context, id + "sketch", { "sketchPlane" : rzPlane(r0) });
    skPolyline(sketch, "outline", { "points" : append(pts, pts[0]) });
    skSolve(sketch);
    opRevolve(context, id + "revolve", {
                "entities" : qSketchRegion(id + "sketch"),
                "axis" : line(vector(r0, 0, 0) * millimeter, vector(0, 0, 1)),
                "angleForward" : 2 * PI * radian });
    opDeleteBodies(context, id + "cleanup", { "entities" : qCreatedBy(id + "sketch") });
    return qCreatedBy(id + "revolve", EntityType.BODY);
}

// A hole tool at radius op.r, angle 0: counterbore, 90 deg countersink, drill, point.
// Outline in [u, t]: u from the hole axis, t depth from the start plane along op.s.
function holeTool(context is Context, id is Id, op is map) returns Query
{
    const e = 0.3;  // the tool starts this far outside the start face
    var ut = [[0, -e]];
    var t = 0;
    if (op.cb != undefined)
    {
        ut = append(ut, [op.cb / 2, -e]);
        ut = append(ut, [op.cb / 2, op.cbDepth]);
        t = op.cbDepth;
    }
    if (op.csk != undefined)
    {
        if (op.cb == undefined)
        {
            ut = append(ut, [op.csk / 2, -e]);
            ut = append(ut, [op.csk / 2, 0]);
        }
        t += (op.csk - op.d) / 2;
        ut = append(ut, [op.d / 2, t]);
    }
    else if (op.cb == undefined)
        ut = append(ut, [op.d / 2, -e]);
    else
        ut = append(ut, [op.d / 2, t]);
    ut = append(ut, [op.d / 2, op.depth]);
    const tip = op.tip == undefined ? 118 : op.tip;
    if (tip < 179)
        ut = append(ut, [0, op.depth + op.d / 2 / tan(tip / 2 * degree)]);
    else
        ut = append(ut, [0, op.depth]);
    var rz = [];
    for (var q in ut)
        rz = append(rz, [q[0], op.z + op.s * q[1]]);
    return revolveRZ(context, id, op.r, rz);
}

// Turns a body built at angle 0 to the first angle and copies it to the others.
function aroundAxis(context is Context, id is Id, body is Query, angles is array) returns Query
{
    if (abs(angles[0]) > 1e-9)
        opTransform(context, id + "first", { "bodies" : body, "transform" : rotationAround(RP_AXIS, angles[0] * degree) });
    if (size(angles) < 2)
        return body;
    var turns = [];
    var names = [];
    for (var i = 1; i < size(angles); i += 1)
    {
        turns = append(turns, rotationAround(RP_AXIS, (angles[i] - angles[0]) * degree));
        names = append(names, "copy" ~ i);
    }
    opPattern(context, id + "copies", { "entities" : body, "transforms" : turns, "instanceNames" : names });
    return qUnion([body, qCreatedBy(id + "copies", EntityType.BODY)]);
}
