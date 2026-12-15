"""Demo arm, joint-placed version of the L2 chain (after the 2026-12-15 update test showed that frames and components
placed by number do not follow a sketch edit).

- The distal holder in a link skeleton carries its own joint origin and frame markers, and a rigid joint ties it to the
  end of the link's layout line. Edit the line, and the holder (with the actuator interface it derives) follows.
- Link assemblies place the carried actuator, and the arm assembly places the next link, with rigid joints to that
  holder's joint origin, instead of fixed transforms.

A point gives a joint the model's axes, so only frames whose z is +-model z are joined (the flip covers -z); any other
orientation falls back to a fixed transform and is reported.
"""
import json
import math

import adsk.core
import adsk.fusion

import fx_arm as A
from fx import ACT, CM, app, find_file, finish, keep_active, new_doc

JG = adsk.fusion.JointGeometry


def joint_origin(comp, name):
    jo = comp.jointOrigins.itemByName(name)
    if jo:
        return jo
    jo = comp.jointOrigins.add(comp.jointOrigins.createInput(JG.createByPoint(comp.originConstructionPoint)))
    jo.name = name
    return jo


def z_flip(rpy):
    """(ok, flipped, angle_deg) for a frame whose z axis is +-model z."""
    ax = A.axes(rpy)
    z, x = ax["z"], ax["x"]
    if abs(abs(z[2]) - 1) > 1e-9:
        return False, False, 0.0
    flipped = z[2] < 0
    return True, flipped, math.degrees(math.atan2(x[1], x[0]))


def rigid(root, moving, fixed, flipped=False, angle=0.0, name=""):
    ji = root.joints.createInput(moving, fixed)
    ji.setAsRigidJointMotion()
    ji.isFlipped = flipped
    if abs(angle) > 1e-9:
        ji.angle = adsk.core.ValueInput.createByString(f"{angle} deg")
    j = root.joints.add(ji)
    if name:
        j.name = name
    return j


@keep_active
def add_joint_origins():
    """Joint origin 'origin' at the root origin of the documents that get placed by joint (new versions)."""
    out = {}
    for name in ["ACT40 (bought, placeholder)", "L3 forearm Asm"]:
        doc = app().documents.open(find_file(name), True)
        des = adsk.fusion.Design.cast(doc.products.itemByProductType("DesignProductType"))
        joint_origin(des.rootComponent, "origin")
        doc.save("joint origin at the root origin")
        out[name] = doc.dataFile.versionNumber
        doc.close(False)
    print(json.dumps(out))


@keep_active
def link_skeleton_jointed(lid="L2"):
    """As fx_arm.link_skeleton, but the distal holder is placed by a rigid joint to the layout line's end."""
    fr = {f["name"]: f for f in A.cframes()["links"][lid]["frames"]}
    name = f"{lid} {A.LINKS[lid]} Skeleton"
    doc, des = new_doc(name)
    root = des.rootComponent
    j = A.DISTAL[lid]
    lay = A.layout(root, lid, fr[j]["xyz"])
    end = lay.sketchCurves.sketchLines.item(0).endSketchPoint
    report = {"doc": name}
    if lid in A.PROXIMAL:                      # proximal interface sits on the link origin: never moves
        jp = A.PROXIMAL[lid]
        a = fr[f"{jp}_act"]
        occ = A.holder(root, f"{jp} output ({A.ACT_OF[jp]})", a["xyz"], a["rpy"], f"{A.ACT_OF[jp]} Output Skeleton")
        A.triad(occ.component, f"{jp}_act_output", [0, 0, ACT[A.ACT_OF[jp]]["output_z"]], [0, 0, 0])
    a = fr[f"{j}_act"]
    t = A.ACT_OF[j]
    occ = A.holder(root, f"{j} mount ({t})", a["xyz"], a["rpy"], f"{t} Mount Skeleton")
    comp = occ.component
    A.triad(comp, j, [0, 0, 0], [0, 0, 0])
    A.triad(comp, f"{j}_act_mount", [0, 0, ACT[t]["mount_z"]], [0, 0, 0])
    jo = joint_origin(comp, j)
    ok, flipped, ang = z_flip(a["rpy"])
    if ok:
        occ.isGrounded = False
        cpi = root.constructionPoints.createInput()
        cpi.setByPoint(end)                     # follows the sketch point; a joint on it takes the MODEL axes
        cp = root.constructionPoints.add(cpi)   # (a joint on the sketch point itself takes the sketch plane's axes)
        cp.name = f"{j} point"
        rigid(root, jo.createForAssemblyContext(occ), JG.createByPoint(cp), flipped, ang, f"{j} on layout end")
        report["placement"] = f"rigid joint to the layout end (flip {flipped}, angle {ang:.1f})"
    else:
        report["placement"] = "fixed transform (frame z not along model z)"
    report["layout_constrained"] = lay.isFullyConstrained
    print(json.dumps(report))
    finish(doc, des, name, "agent-fusion", "link skeleton, distal holder jointed to the layout line")


def nested(root, *names):
    """The occurrence reached by a path of component-name prefixes, in root's context."""
    for o in root.allOccurrences:
        parts = o.fullPathName.split("+")
        if len(parts) == len(names) and all(p.startswith(n) for p, n in zip(parts, names)):
            return o
    raise KeyError("/".join(names))


@keep_active
def link_asm_jointed(lid="L2"):
    fr = {f["name"]: f for f in A.cframes()["links"][lid]["frames"]}
    name = f"{lid} {A.LINKS[lid]} Asm"
    doc, des = new_doc(name)
    root = des.rootComponent
    sk = A.insert(root, f"{lid} {A.LINKS[lid]} Skeleton", visible=False)
    A.insert(root, f"{lid} {A.LINKS[lid]}")
    j = A.DISTAL[lid]
    t = A.ACT_OF[j]
    act = A.insert(root, f"{t} (bought, placeholder)")
    act.attributes.add("fsk", "actuator", j)
    if lid in A.PROXIMAL:
        jp = A.PROXIMAL[lid]
        a = fr[f"{jp}_act"]
        pv = A.insert(root, f"{A.ACT_OF[jp]} (bought, placeholder)", a["xyz"], a["rpy"], visible=False)
        pv.attributes.add("fsk", "preview", jp)
    for o in root.occurrences:
        o.isGrounded = o.entityToken != act.entityToken
    hold = nested(root, f"{lid} {A.LINKS[lid]} Skeleton", f"{j} mount")
    rigid(root, act.component.jointOrigins.itemByName("origin").createForAssemblyContext(act),
          hold.component.jointOrigins.itemByName(j).createForAssemblyContext(hold), name=f"{t} on {j}")
    print(json.dumps({"doc": name, "occurrences": [o.name for o in root.occurrences], "joints": root.joints.count}))
    finish(doc, des, name, "agent-fusion", "link assembly, carried actuator jointed to the skeleton")


@keep_active
def arm_asm_jointed():
    """Arm assembly with L3 placed by a rigid joint to L2's J3 holder; the other links at their global frames."""
    top = {f["name"]: f for f in A.cframes()["top"]}
    name = "Arm Asm"
    doc, des = new_doc(name)
    root = des.rootComponent
    A.insert(root, "Arm Skeleton", visible=False)
    occs = {}
    for lid in A.LINKS:
        f = top[A.PROXIMAL[lid]] if lid in A.PROXIMAL else {"xyz": [0, 0, 0], "rpy": [0, 0, 0]}
        occs[lid] = A.insert(root, f"{lid} {A.LINKS[lid]} Asm", f["xyz"], f["rpy"])
    for lid, o in occs.items():
        o.isGrounded = lid != "L3"
    root.occurrences.item(0).isGrounded = True
    hold = nested(root, "L2 upper arm Asm", "L2 upper arm Skeleton", "J3 mount")
    l3 = occs["L3"]
    rigid(root, l3.component.jointOrigins.itemByName("origin").createForAssemblyContext(l3),
          hold.component.jointOrigins.itemByName("J3").createForAssemblyContext(hold), name="L3 on J3")
    print(json.dumps({"doc": name, "joints": root.joints.count}))
    finish(doc, des, name, "agent-fusion", "demo arm top assembly, forearm jointed to the upper arm's J3")
