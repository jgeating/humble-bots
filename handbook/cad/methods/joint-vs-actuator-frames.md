---
owner: cad-architect
status: working
last_reviewed: 2026-12-16
sources: [owner decision 2026-12-15 on a 7-DOF arm skeleton]
---

# Joint frames vs actuator frames in a skeleton

**Use it when:** building the skeleton of any jointed mechanism (arm, leg, gimbal) driven by bought actuators.
**Result you get:** a skeleton whose joint frames read as the textbook kinematics, with every packaging offset held in separate actuator frames.

## Steps

1. **Joints first.** Place one frame per joint (J1…Jn, numbered along the chain) at the plain kinematic spot: axes coincident where they intersect (spherical shoulder or wrist where the design allows), no offsets, z along the joint axis. These frames are the kinematic model.
2. **Actuators second.** For each joint add two more frames: actuator **input** (the mount face on the proximal link) and actuator **output** (the flange on the distal link), offset along the joint axis by the actuator's real dimensions from its drawing or STEP.
3. Keep the offsets only in the actuator frames, driven by named variables (`a3_out_offset`, …). Never move a joint frame to make an actuator fit.
4. **Links reference actuator frames for geometry** (bolt circles, flanges, envelopes) and **joint frames for kinematics** (DH/URDF export, reach, range-of-motion checks).
5. Order and name frames in chain order: J1, A1-in, A1-out, J2, … so the tree sorts the way the arm is built ([handover hygiene](handover-hygiene.md)).

## Check it worked

- Export joint frames alone: the kinematic chain matches the intended joint order with zero offsets where axes intersect.
- Swap one actuator for a different size: only that joint's actuator frames and the links that reference them move; joint frames and the kinematic export are unchanged.

## Why

Folding actuator offsets into joint frames made the kinematics unreadable and tied them to one actuator choice; separate frames let the actuator change without touching the kinematic model.

## Known limits

- Where the design really has an offset axis (e.g. an offset wrist for range of motion), that offset is kinematic and belongs in the joint frames; it is a design choice, not packaging.
