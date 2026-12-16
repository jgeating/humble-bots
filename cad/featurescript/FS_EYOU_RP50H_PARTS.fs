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
// Every external number (profile, ring splits, faces, hole patterns) is read from the RP50H
// skeleton derived into the same Part Studio ahead of this feature; see readSkeleton().
// Internal numbers: geats eyou-rp/RP50H (jobs_rp50h.json, NOTES_build.md, README decisions).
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
    CRB,
    annotation { "Name" : "Stator side (housing, rings, dome, CRB, ring screws)" }
    STATOR_SIDE,
    annotation { "Name" : "Output side (output parts and their screws)" }
    OUTPUT_SIDE
}

const STATOR_PARTS = [RP50HPart.HOUSING, RP50HPart.FRONT_RING, RP50HPart.REAR_RING, RP50HPart.DOME_COVER, RP50HPart.CRB];

function wanted(choice is RP50HPart, part is RP50HPart) returns boolean
{
    if (choice == RP50HPart.ALL || choice == part)
        return true;
    const stator = isIn(part, STATOR_PARTS);
    return (choice == RP50HPart.STATOR_SIDE && stator) || (choice == RP50HPart.OUTPUT_SIDE && !stator);
}

annotation { "Feature Type Name" : "EYOU RP50H parts",
             "Feature Type Description" : "Housing and output group of the EYOU RP50H, sized from the derived RP50H skeleton" }
export const eyouRp50hParts = defineFeature(function(context is Context, id is Id, definition is map)
    precondition
    {
        annotation { "Name" : "Part" }
        definition.part is RP50HPart;
        annotation { "Name" : "With the crossed roller bearing", "Default" : true }
        definition.withCrb is boolean;
    }
    {
        // Read the skeleton first: everything below is sized from it.
        const S = readSkeleton(context, id);
        const parts = partsTable(S);
        var built = 0;
        for (var i = 0; i < size(parts); i += 1)
        {
            const p = parts[i];
            if (!wanted(definition.part, p.part))
                continue;
            buildPart(context, id + ("p" ~ i), p);
            if (p.part == RP50HPart.HOUSING || p.part == RP50HPart.OUTPUT_CARRIER)
                // Part-owned axis connector at the origin, +Z toward the output: the assembly's revolute.
                opMateConnector(context, id + ("p" ~ i) + "axis", {
                            "coordSystem" : coordSystem(vector(0, 0, 0) * meter, vector(1, 0, 0), vector(0, 0, 1)),
                            "owner" : qBodyType(qCreatedBy(id + ("p" ~ i), EntityType.BODY), BodyType.SOLID) });
            built += 1;
        }
        if (definition.part == RP50HPart.CRB || ((definition.part == RP50HPart.ALL || definition.part == RP50HPart.STATOR_SIDE) && definition.withCrb))
        {
            // IKO CRBT 405 A, 40 x 51 x 5, centred in the housing seat (front split .. 5 mm behind it).
            buildCrossedRollerBearing(context, id + "crb", 40 * millimeter, 51 * millimeter, 5 * millimeter, 0 * millimeter);
            opTransform(context, id + "crbMove", {
                        "bodies" : qBodyType(qCreatedBy(id + "crb", EntityType.BODY), BodyType.SOLID),
                        "transform" : transform(vector(0, 0, S.zFrontSplit - 2.5) * millimeter) });
            built += 1;
        }
        var clashes = 0;
        if (definition.part == RP50HPart.ALL || definition.part == RP50HPart.STATOR_SIDE || definition.part == RP50HPart.OUTPUT_SIDE)
            built += buildScrews(context, id + "scr", S, definition.part);
        if (definition.part == RP50HPart.ALL)
        {
            clashes = clashCheck(context, qBodyType(qCreatedBy(id, EntityType.BODY), BodyType.SOLID));
        }
        reportFeatureInfo(context, id, clashes ~ " clashes; " ~ built ~ " parts built; " ~ S.linked ~ " skeleton values read, " ~ size(S.missing) ~ " defaults used");
        if (size(S.missing) > 0)
            reportFeatureWarning(context, id, "Not found in the skeleton, table default used: " ~ toString(S.missing));
    });

// ---------------------------------------------------------------- the skeleton link
// The RP50H skeleton is derived into this Part Studio ahead of this feature (its sketches
// and mate connectors). Derived sketch entities carry no names, so each value is found
// by where it sits: the interface profile on the XZ plane, the hole circles on the
// face planes, the mate connectors on the axis. Values the skeleton does not hold
// (the CRB seat, the web, the internal stages) stay in the table below.

function r3(x is number) returns number { return round(x * 1000) / 1000; }
function near(a is number, b is number) returns boolean { return abs(a - b) < 0.01; }

function readSkeleton(context is Context, id is Id) returns map
{
    const all = qEverything(EntityType.BODY);
    // Solids, composites and sheets (the default planes) are not skeleton.
    const skel = qSubtraction(all, qUnion([qBodyType(all, BodyType.SOLID), qBodyType(all, BodyType.COMPOSITE), qBodyType(all, BodyType.SHEET)]));
    var circles = {};   // key -> [x, y, z, r] in mm, duplicates merged
    var segs = [];      // [[x1, z1], [x2, z2]] lines on the XZ plane
    for (var e in evaluateQuery(context, qOwnedByBody(skel, EntityType.EDGE)))
    {
        const c = evCurveDefinition(context, { "edge" : e });
        if (c is Circle)
        {
            const o = c.coordSystem.origin / millimeter;
            const q = [r3(o[0]), r3(o[1]), r3(o[2]), r3(c.radius / millimeter)];
            circles[toString(q)] = q;
        }
        else
        {
            const vs = evaluateQuery(context, qAdjacent(e, AdjacencyType.VERTEX, EntityType.VERTEX));
            if (size(vs) == 2)
            {
                const a = evVertexPoint(context, { "vertex" : vs[0] }) / millimeter;
                const b = evVertexPoint(context, { "vertex" : vs[1] }) / millimeter;
                if (abs(a[1]) < 1e-3 && abs(b[1]) < 1e-3 && (a[0] > 1 || b[0] > 1))
                    segs = append(segs, [[r3(a[0]), r3(a[2])], [r3(b[0]), r3(b[2])]]);
            }
        }
    }
    var mcz = [];
    for (var m in evaluateQuery(context, qBodyType(skel, BodyType.MATE_CONNECTOR)))
    {
        const cs = evMateConnector(context, { "mateConnector" : m });
        mcz = append(mcz, r3(cs.origin[2] / millimeter));
    }
    var circleList = [];
    for (var key, q in circles)
        circleList = append(circleList, q);
    var pts = [];
    for (var s in segs)
        pts = concatenateArrays([pts, s]);

    var S = { "linked" : 0, "missing" : [] };
    // Faces on the axis: output face (highest connector), housing front, housing rear (lowest).
    const zs = sort(mcz, function(a, b) { return b - a; });
    S = take(S, "zOut", size(zs) >= 3 ? zs[0] : undefined, 0);
    S = take(S, "zFront", size(zs) >= 3 ? zs[1] : undefined, -0.5);
    S = take(S, "zRear", size(zs) >= 3 ? zs[size(zs) - 1] : undefined, -55.5);

    // Interface profile.
    var rOD = undefined;
    for (var p in pts)
        if (p[1] < S.zFront - 1 && p[1] > S.zRear + 1 && (rOD == undefined || p[0] > rOD))
            rOD = p[0];
    S = take(S, "rOD", rOD, 29.5);
    var waist = [];       // vertices off the OD on the body length
    var odPts = [];       // vertices on the OD
    for (var p in pts)
    {
        if (p[1] < S.zFront - 1 && p[1] > S.zRear + 1 && p[0] > S.rOD - 2.5 && p[0] < S.rOD - 0.2)
            waist = append(waist, p);
        if (near(p[0], S.rOD) && p[1] < S.zFront - 1 && p[1] > S.zRear + 1)
            odPts = append(odPts, p);
    }
    var w1 = undefined; var w2 = undefined; var rW = undefined;
    for (var p in waist)
    {
        rW = p[0];
        if (w1 == undefined || p[1] > w1) w1 = p[1];
        if (w2 == undefined || p[1] < w2) w2 = p[1];
    }
    S = take(S, "rWaist", rW, 28);
    S = take(S, "zWaistTop", w1, -14.7);
    S = take(S, "zWaistBottom", w2, -41.7);
    var c1 = undefined; var c2 = undefined;   // chamfer starts on the OD
    for (var p in odPts)
    {
        if (p[1] > S.zWaistTop && (c1 == undefined || p[1] < c1)) c1 = p[1];
        if (p[1] < S.zWaistBottom && (c2 == undefined || p[1] > c2)) c2 = p[1];
    }
    S = take(S, "zChamferTop", c1, -13.2);
    S = take(S, "zChamferBottom", c2, -43.2);
    // Ring splits: short horizontal lines that end on the OD.
    var fs = undefined; var rs = undefined;
    for (var s in segs)
        if (near(s[0][1], s[1][1]) && (near(s[0][0], S.rOD) || near(s[1][0], S.rOD)) && min(s[0][0], s[1][0]) > 24)
        {
            const z = s[0][1];
            if (z < S.zFront - 1 && z > S.zChamferTop && (fs == undefined || z > fs)) fs = z;
            if (z > S.zRear + 0.5 && z < S.zChamferBottom && (rs == undefined || z < rs)) rs = z;
        }
    S = take(S, "zFrontSplit", fs, -4.2);
    S = take(S, "zRearSplit", rs, -53);
    // Front ring bore: the inner end of the front face line.
    var rFi = undefined;
    for (var p in pts)
        if (near(p[1], S.zFront) && p[0] > 20 && p[0] < S.rOD - 0.1 && (rFi == undefined || p[0] < rFi)) rFi = p[0];
    S = take(S, "rFrontRingBore", rFi, 23.9);
    // Dome: everything behind the housing rear face.
    var dz = undefined;
    for (var p in pts)
        if (p[1] < S.zRear - 0.01 && (dz == undefined || p[1] < dz)) dz = p[1];
    S = take(S, "zDomeBottom", dz, -59.5);
    var dStep = undefined; var rDome = undefined; var rFlat = undefined; var rHole = undefined;
    for (var p in pts)
    {
        if (p[1] < S.zRear - 0.01 && p[1] > S.zDomeBottom + 0.01 && (dStep == undefined || p[1] > dStep)) { dStep = p[1]; rDome = p[0]; }
        if (near(p[1], S.zDomeBottom))
        {
            if (rFlat == undefined || p[0] > rFlat) rFlat = p[0];
            if (rHole == undefined || p[0] < rHole) rHole = p[0];
        }
    }
    S = take(S, "zDomeStep", dStep, -56);
    S = take(S, "rDome", rDome, 23.5);
    S = take(S, "rDomeFlat", rFlat, 20);
    S = take(S, "rDomeHole", rHole, 3.5);
    // Output plate: the output face line and the plate's outer edge.
    var rPi = undefined; var rPo = undefined; var zPb = undefined;
    for (var p in pts)
    {
        if (near(p[1], S.zOut) && p[0] > 5 && p[0] < 24 && (rPi == undefined || p[0] < rPi)) rPi = p[0];
        if (p[1] < S.zOut && p[1] > S.zFrontSplit && p[0] > 20 && p[0] < S.rFrontRingBore && (rPo == undefined || p[0] > rPo)) rPo = p[0];
    }
    for (var p in pts)
        if (rPo != undefined && near(p[0], rPo) && p[1] < S.zOut && (zPb == undefined || p[1] < zPb)) zPb = p[1];
    S = take(S, "rPlateBore", rPi, 12.55);
    S = take(S, "rPlateOD", rPo, 23.7);
    S = take(S, "zPlateBack", zPb, -3.7);

    // Hole patterns: circles of a given diameter on a given face plane.
    S = takeRing(S, "frontCustomer", circleList, S.zFront, 2.6, 27.25, every(12, 15));
    S = takeRing(S, "frontRingScrews", circleList, S.zFront, 2, 27.25, every(12, 0));
    S = takeRing(S, "rearCustomer", circleList, S.zRear, 2.5, 27.25, every(12, 15));
    S = takeRing(S, "rearRingScrews", circleList, S.zRear, 2, 27.25, every(6, 30));
    S = takeRing(S, "plateScrews", circleList, S.zOut, 2, 14.75, [78, 198, 318]);
    S = takeRing(S, "capScrews", circleList, S.zOut, 1.6, 10.5, [0, 120, 240]);
    // M3 and dowels share Ø3 on the output face: the M3 are the six on 60° steps.
    var m3 = []; var dw = [];
    for (var q in circleList)
        if (near(q[2], S.zOut) && near(2 * q[3], 3))
        {
            const a = angleOf(q);
            const off = a - 60 * round(a / 60);
            if (abs(off) < 0.5) m3 = append(m3, q); else dw = append(dw, q);
        }
    S = takeRingFrom(S, "outputM3", m3, 16.5, every(6, 0));
    S = takeRingFrom(S, "dowels", dw, 17, [90, 210, 330]);
    println("RP50H skeleton: " ~ toString(S));
    return S;
}

function take(S0 is map, key is string, value, fallback is number) returns map
{
    var S = S0;
    if (value == undefined)
    {
        S[key] = fallback;
        S.missing = append(S.missing, key);
    }
    else
    {
        S[key] = value;
        S.linked += 1;
    }
    return S;
}

function angleOf(q is array) returns number
{
    var a = atan2(q[1] * millimeter, q[0] * millimeter) / degree;
    if (a < -1e-6) a += 360;
    return r3(a);
}

function takeRing(S is map, key is string, circleList is array, z is number, dia is number, rDefault is number, aDefault is array) returns map
{
    var ring = [];
    for (var q in circleList)
        if (near(q[2], z) && near(2 * q[3], dia) && sqrt(q[0] * q[0] + q[1] * q[1]) > 0.5)
            ring = append(ring, q);
    return takeRingFrom(S, key, ring, rDefault, aDefault);
}

function takeRingFrom(S0 is map, key is string, ring is array, rDefault is number, aDefault is array) returns map
{
    var S = S0;
    if (size(ring) == 0)
    {
        S[key] = { "r" : rDefault, "a" : aDefault };
        S.missing = append(S.missing, key);
        return S;
    }
    var rs = 0;
    var angs = [];
    for (var q in ring)
    {
        rs += sqrt(q[0] * q[0] + q[1] * q[1]);
        angs = append(angs, angleOf(q));
    }
    S[key] = { "r" : r3(rs / size(ring)), "a" : sort(angs, function(a, b) { return a - b; }), "d" : r3(2 * ring[0][3]) };
    S.linked += 1;
    return S;
}

// ---------------------------------------------------------------- patterns (deg)
function every(count is number, start is number) returns array
{
    var a = [];
    for (var i = 0; i < count; i += 1)
        a = append(a, start + i * 360 / count);
    return a;
}

// Internal patterns: not in the skeleton (it carries only the external interfaces).
const POSTS = [0.4, 119.6, 240];            // carrier posts r 14.5
const PLANET_PINS = [60, 179.19, 300.81];   // planet-2 pins r 12.95
const SLEEVE_SCREWS = [0, 120, 240];        // motor sleeve M2 r 13
const RING2_PINS = [90, 210, 330];          // Ring 2 half holes r 23.55

const AL = material("Aluminum 6061", 2.7 * gram / centimeter ^ 3);
const STEEL_42CRMO4 = material("Steel 42CrMo4 QT", 7.85 * gram / centimeter ^ 3);

// ---------------------------------------------------------------- the table
// Every number that the skeleton holds comes from S; the rest are internal design values.
function partsTable(S is map) returns array
{
    const R = S.rOD;
    const ZF = S.zFront;
    const ZR = S.zRear;
    const FS = S.zFrontSplit;
    const RS = S.zRearSplit;
    const Z0 = S.zOut;
    const FC = S.frontCustomer;
    const FRS = S.frontRingScrews;
    const RC = S.rearCustomer;
    const RRS = S.rearRingScrews;
    const M3 = S.outputM3;
    const DW = S.dowels;
    const PS = S.plateScrews;
    const CS = S.capScrews;
    return [
    { "part" : RP50HPart.HOUSING, "name" : "Housing", "color" : color(0.561, 0.639, 0.722), "material" : AL,
      "poly" : [[R, FS], [R, S.zChamferTop], [S.rWaist, S.zWaistTop], [S.rWaist, S.zWaistBottom], [R, S.zChamferBottom], [R, RS], [25.6, RS],
                [25.6, RS + 1.6], [25, RS + 1.6], [25, -33.65], [24, -33.65], [24, -32.65], [25, -32.65], [25, -19],
                [8.5, -19], [8.5, -17], [23.3, -17], [23.3, FS - 5], [25.5, FS - 5], [25.5, FS]],
      "ops" : [
          { "k" : "hole", "n" : "M2.5 front tapped 6", "r" : FC.r, "a" : FC.a, "z" : FS, "s" : -1, "d" : 2.05, "csk" : 2.75, "depth" : 7.8 },
          { "k" : "hole", "n" : "M2 front ring tapped 5", "r" : FRS.r, "a" : FRS.a, "z" : FS, "s" : -1, "d" : 1.6, "csk" : 2.2, "depth" : 6.6 },
          { "k" : "hole", "n" : "M2.5 rear tapped 6", "r" : RC.r, "a" : RC.a, "z" : RS, "s" : 1, "d" : 2.05, "csk" : 2.75, "depth" : 7.8 },
          { "k" : "hole", "n" : "M2 rear ring tapped 4.5", "r" : RRS.r, "a" : RRS.a, "z" : RS, "s" : 1, "d" : 1.6, "csk" : 2.2, "depth" : 6.1 },
          { "k" : "hole", "n" : "M2 sleeve clearance csk", "r" : 13, "a" : SLEEVE_SCREWS, "z" : -17, "s" : -1, "d" : 2.4, "csk" : 4.6, "depth" : 2.5, "tip" : 180 },
          { "k" : "hole", "n" : "Ring 2 pin half holes 1.5", "r" : 23.55, "a" : RING2_PINS, "z" : FS - 5, "s" : -1, "d" : 1.5, "depth" : 6.2, "tip" : 180 },
          { "k" : "slot", "n" : "Keyways x4", "bx" : [[S.rWaist - 1.8, -1.5, -38.2], [R + 1.5, 1.5, -18.2]], "a" : [0, 90, 180, 270] }
      ] },
    { "part" : RP50HPart.FRONT_RING, "name" : "Front ring", "color" : color(0.878, 0.627, 0.188), "material" : AL,
      "poly" : [[S.rFrontRingBore, ZF], [R, ZF], [R, FS], [S.rFrontRingBore, FS]],
      "ops" : [
          { "k" : "hole", "n" : "M2.5 customer clearance (skeleton dia)", "r" : FC.r, "a" : FC.a, "z" : ZF, "s" : -1, "d" : FC.d == undefined ? 2.6 : FC.d, "depth" : ZF - FS + 0.8, "tip" : 180 },
          { "k" : "hole", "n" : "M2 ring screw csk 4.0", "r" : FRS.r, "a" : FRS.a, "z" : ZF, "s" : -1, "d" : 2.4, "csk" : 4.0, "depth" : ZF - FS + 0.8, "tip" : 180 }
      ] },
    { "part" : RP50HPart.REAR_RING, "name" : "Rear ring", "color" : color(0.780, 0.478, 0.227), "material" : AL,
      "poly" : [[25, RS], [R, RS], [R, ZR], [24, ZR], [24, RS - 1], [25, RS - 1]],
      "ops" : [
          { "k" : "hole", "n" : "M2.5 customer clearance 2.6", "r" : RC.r, "a" : RC.a, "z" : ZR, "s" : 1, "d" : 2.6, "depth" : RS - ZR + 0.5, "tip" : 180 },
          { "k" : "hole", "n" : "M2 ring screw csk 4.0", "r" : RRS.r, "a" : RRS.a, "z" : ZR, "s" : 1, "d" : 2.4, "csk" : 4.0, "depth" : RS - ZR + 0.5, "tip" : 180 }
      ] },
    { "part" : RP50HPart.DOME_COVER, "name" : "Dome cover", "color" : color(0.420, 0.557, 0.353), "material" : AL,
      "poly" : [[22, RS], [24.9, RS], [24.9, RS - 1], [S.rDome, RS - 1], [S.rDome, S.zDomeStep], [S.rDomeFlat, S.zDomeBottom],
                [S.rDomeHole, S.zDomeBottom], [S.rDomeHole, S.zDomeBottom + 1.5], [S.rDomeFlat - 0.6, S.zDomeBottom + 1.5], [22, S.zDomeBottom + 4.1]],
      "ops" : [] },
    { "part" : RP50HPart.OUTPUT_PLATE, "name" : "Output plate", "color" : color(0.290, 0.498, 0.757), "material" : AL,
      "poly" : [[S.rPlateBore, Z0], [S.rPlateOD - 0.3, Z0], [S.rPlateOD, Z0 - 0.3], [S.rPlateOD, S.zPlateBack], [S.rPlateOD - 2, S.zPlateBack],
                [S.rPlateOD - 2, FS], [20, FS], [20, -3.55], [12.25, -3.55], [12.25, Z0 - 0.3]],
      "ops" : [
          { "k" : "hole", "n" : "M3 boss clearance 5.2", "r" : M3.r, "a" : M3.a, "z" : Z0, "s" : -1, "d" : 5.2, "depth" : 4.5, "tip" : 180 },
          { "k" : "hole", "n" : "Dowel holes 3", "r" : DW.r, "a" : DW.a, "z" : Z0, "s" : -1, "d" : 3, "depth" : 4.5, "tip" : 180 },
          { "k" : "hole", "n" : "M2 plate screw cbore 4.2 x 0.5 + csk", "r" : PS.r, "a" : PS.a, "z" : Z0, "s" : -1, "d" : 2.4,
            "cb" : 4.2, "cbDepth" : 0.5, "csk" : 4.2, "depth" : 4.5, "tip" : 180 }
      ] },
    { "part" : RP50HPart.OUTPUT_CARRIER, "name" : "Output carrier", "color" : color(0.361, 0.361, 0.400), "material" : STEEL_42CRMO4,
      "poly" : [[2.9, -1.85], [12.25, -1.85], [12.25, -3.55], [20, -3.55], [20, FS - 5], [21.2, FS - 5], [21.2, FS - 5.3], [2.9, FS - 5.3]],
      "ops" : [
          { "k" : "boss", "n" : "M3 bosses 5", "r" : M3.r, "a" : M3.a, "z" : -3.55, "s" : 1, "d" : 5, "len" : 3.5 },
          { "k" : "boss", "n" : "Carrier posts 4.5", "r" : 14.5, "a" : POSTS, "z" : FS - 5.3, "s" : -1, "d" : 4.5, "len" : 5.4 },
          { "k" : "hole", "n" : "M3 tapped 6 (drill 2.5 x 8)", "r" : M3.r, "a" : M3.a, "z" : Z0 - 0.05, "s" : -1, "d" : 2.5, "csk" : 3.3, "depth" : 8 },
          { "k" : "hole", "n" : "Dowel holes 3 thru", "r" : DW.r, "a" : DW.a, "z" : -3.55, "s" : -1, "d" : 3, "depth" : 6.5, "tip" : 180 },
          { "k" : "hole", "n" : "M2 tapped thru (drill 1.6)", "r" : PS.r, "a" : PS.a, "z" : -3.55, "s" : -1, "d" : 1.6, "csk" : 2.2, "depth" : 6.5, "tip" : 180 },
          { "k" : "hole", "n" : "M1.6 tapped 3.2 (drill 1.25 x 4.6)", "r" : CS.r, "a" : CS.a, "z" : -1.85, "s" : -1, "d" : 1.25, "csk" : 1.76, "depth" : 4.6 },
          { "k" : "hole", "n" : "M2 tapped 4.5 in posts (drill 1.6 x 5.8)", "r" : 14.5, "a" : POSTS, "z" : FS - 10.7, "s" : 1, "d" : 1.6, "csk" : 2.2, "depth" : 5.8 },
          { "k" : "hole", "n" : "Planet 2 pin holes 3 x 3.1", "r" : 12.95, "a" : PLANET_PINS, "z" : FS - 5.3, "s" : 1, "d" : 3, "depth" : 3.1, "tip" : 180 },
          { "k" : "hole", "n" : "Sun 2 recess 10.4 x 0.5", "r" : 0, "a" : [0], "z" : FS - 5.3, "s" : 1, "d" : 10.4, "depth" : 0.5, "tip" : 180 }
      ] },
    { "part" : RP50HPart.CARRIER_REAR_PLATE, "name" : "Carrier rear plate", "color" : color(0.722, 0.290, 0.290), "material" : STEEL_42CRMO4,
      "poly" : [[5, FS - 10.7], [18, FS - 10.7], [18, FS - 12.2], [5, FS - 12.2]],
      "ops" : [
          { "k" : "hole", "n" : "Planet 2 pin holes 3 thru", "r" : 12.95, "a" : PLANET_PINS, "z" : FS - 12.2, "s" : 1, "d" : 3, "depth" : 2, "tip" : 180 },
          { "k" : "hole", "n" : "M2 clearance 2.4 + csk 4.6", "r" : 14.5, "a" : POSTS, "z" : FS - 12.2, "s" : 1, "d" : 2.4, "csk" : 4.6, "depth" : 2, "tip" : 180 },
          { "k" : "hole", "n" : "Sun 2 counterbore 12.8 x 0.5", "r" : 0, "a" : [0], "z" : FS - 10.7, "s" : -1, "d" : 12.8, "depth" : 0.5, "tip" : 180 }
      ] },
    { "part" : RP50HPart.OUTPUT_CAP, "name" : "Output cap", "color" : color(0.627, 0.353, 0.690), "material" : AL,
      "poly" : [[2.5, Z0 - 0.35], [12.25, Z0 - 0.35], [12.25, -1.85], [2.5, -1.85]],
      "ops" : [
          { "k" : "round", "n" : "R1 bore entry", "at" : [2.5, Z0 - 0.35], "rad" : 1 },
          { "k" : "hole", "n" : "M1.6 cbore 3.4 x 0.3 + csk", "r" : CS.r, "a" : CS.a, "z" : Z0 - 0.35, "s" : -1, "d" : 1.8,
            "cb" : 3.4, "cbDepth" : 0.3, "csk" : 3.4, "depth" : 1.7, "tip" : 180 }
      ] },
    { "part" : RP50HPart.THROUGH_TUBE, "name" : "Through tube", "color" : color(0.851, 0.788, 0.290), "material" : AL,
      "poly" : [[2.1, -1.85], [2.9, -1.85], [2.9, S.zDomeBottom + 3.1], [2.1, S.zDomeBottom + 3.1]],
      "ops" : [] }
    ];
}

// ---------------------------------------------------------------- screws and clash check
// Countersunk screws, flush in their countersinks: nominal shank through the clearance
// hole, then the tap-drill diameter less 0.1 below the split, standing in for the thread.
// Head 0.2 under the countersink. zTop: head top; s: direction into the joint;
// split: where the thread starts; len: under-head length.
function screwTable(S is map) returns array
{
    const FS = S.zFrontSplit;
    const RS = S.zRearSplit;
    const Z0 = S.zOut;
    return [
        { "n" : "M2 csk screw, front ring", "q" : S.frontRingScrews, "zTop" : S.zFront, "s" : -1, "d" : 2, "dk" : 3.8, "dm" : 1.5, "split" : FS, "len" : S.zFront - FS + 4 },
        { "n" : "M2 csk screw, rear ring", "q" : S.rearRingScrews, "zTop" : S.zRear, "s" : 1, "d" : 2, "dk" : 3.8, "dm" : 1.5, "split" : RS, "len" : RS - S.zRear + 3.5 },
        { "n" : "M2 csk screw, output plate", "q" : S.plateScrews, "zTop" : Z0 - 0.5, "s" : -1, "d" : 2, "dk" : 4.0, "dm" : 1.5, "split" : -3.55, "len" : Z0 - 0.5 + 3.55 + 3 },
        { "n" : "M1.6 csk screw, output cap", "q" : S.capScrews, "zTop" : Z0 - 0.65, "s" : -1, "d" : 1.6, "dk" : 3.2, "dm" : 1.15, "split" : -1.85, "len" : Z0 - 0.65 + 1.85 + 2.5 },
        { "n" : "M2 csk screw, carrier rear plate", "q" : { "r" : 14.5, "a" : POSTS }, "zTop" : FS - 12.2, "s" : 1, "d" : 2, "dk" : 4.4, "dm" : 1.5, "split" : FS - 10.7, "len" : 5 }
    ];
}

function buildScrews(context is Context, id is Id, S is map, choice is RP50HPart) returns number
{
    const T = screwTable(S);
    var n = 0;
    for (var i = 0; i < size(T); i += 1)
    {
        const c = T[i];
        if (choice == RP50HPart.STATOR_SIDE && i > 1)
            continue;
        if (choice == RP50HPart.OUTPUT_SIDE && i < 2)
            continue;
        const tSplit = c.s * (c.split - c.zTop);
        const ut = [[0, 0], [c.dk / 2, 0], [c.d / 2, (c.dk - c.d) / 2], [c.d / 2, tSplit], [c.dm / 2, tSplit], [c.dm / 2, c.len], [0, c.len]];
        var rz = [];
        for (var q in ut)
            rz = append(rz, [q[0], c.zTop + c.s * q[1]]);
        const sid = id + ("s" ~ i);
        const seed = revolveRZ(context, sid + "t", c.q.r, rz);
        const bodies = aroundAxis(context, sid + "p", seed, c.q.a);
        setProperty(context, { "entities" : bodies, "propertyType" : PropertyType.NAME, "value" : c.n });
        setProperty(context, { "entities" : bodies, "propertyType" : PropertyType.APPEARANCE, "value" : color(0.15, 0.15, 0.17) });
        setProperty(context, { "entities" : bodies, "propertyType" : PropertyType.MATERIAL, "value" : STEEL_42CRMO4 });
        n += size(c.q.a);
    }
    return n;
}

// Every pair of solids that overlaps in volume (touching faces are fine), printed by name.
function clashCheck(context is Context, solids is Query) returns number
{
    const hits = evCollision(context, { "tools" : solids, "targets" : solids });
    var n = 0;
    var touching = 0;
    for (var h in hits)
    {
        if (h.toolBody == h.targetBody)
            continue;
        if (match(toString(h["type"]), "ABUT.*").hasMatch)
        {
            touching += 1;
            continue;
        }
        n += 1;
        println("CLASH " ~ toString(h["type"]) ~ " " ~ getProperty(context, { "entity" : h.toolBody, "propertyType" : PropertyType.NAME }) ~ " x "
                ~ getProperty(context, { "entity" : h.targetBody, "propertyType" : PropertyType.NAME }));
    }
    println("CLASH CHECK: " ~ n ~ " overlapping, " ~ touching ~ " touching (pairs counted both ways)");
    return n;
}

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
