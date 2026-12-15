# Demo arm in Fusion

A test of the method on the demo arm `examples/arm3_coincident.yaml`. In this variant each actuator sits exactly on its joint frame, and only clocking is allowed. The links are plates bolted to the actuator faces.

![The demo arm in Fusion, wireframe](../../docs/arm3c_fusion.png)

| Document | What it is |
|---|---|
| `ACT50 Mount Skeleton`, `ACT50 Output Skeleton` (and ACT40) | Standard actuator skeletons: a face plane and a bolt pattern each, no bodies |
| `ACT50 (bought, placeholder)` (and ACT40) | Made-up actuator bodies, deriving their two skeletons |
| `Lk <name> Skeleton` | The link's layout line (dimensioned), frame triads, and holders deriving the actuator skeletons at the joint frames |
| `Lk <name>` | The link part: one Derive of its skeleton, plates around the interfaces, bolt holes projected from the actuator skeletons |
| `Lk <name> Asm` | Skeleton (hidden), part, the actuator it carries, and a hidden preview of the actuator that drives it |
| `Arm Skeleton`, `Arm Asm` | Global joint triads, and every link assembly placed at its joint frame |

Build it with `fx.py` and `fx_arm.py`, one step per MCP call (see the top of `fx.py`). Checked on 2026-12-15: every sketch is fully constrained, and the 10 visible bodies show no interference.

## Update test (2026-12-15)

Changed the upper-arm length `L2_x` from 300 to 350 mm in the `L2 upper arm Skeleton` layout sketch, saved, then ran Get Latest and saved down the chain: part, then L2 Asm, then Arm Asm (`fx_update.py`).

| What | Followed the edit? |
|---|---|
| Layout line in the skeleton | yes, its end moved to 350 |
| The same line, derived into the part | yes, 350 |
| The J3 frame marker and the J3 actuator holder in the skeleton | **no**, still at 300 |
| Upper-arm plate, elbow actuator, forearm | **no**, unchanged |
| Get Latest down the chain | ran clean, with no errors or broken features |

**Why:** the frame markers and holders were placed by number when the skeleton was built, not attached to the layout sketch, and the assemblies place each link by a fixed transform. Derive itself works; the links between the pieces are missing.

**Fix to try next:**
- Attach each frame marker's origin to the layout line's end point.
- Place the actuator holders and the links with rigid joints to those points, instead of fixed transforms.

The skeleton is left at 350 mm, so it now differs from `arm3_coincident.yaml`: a first case for pulling a Fusion edit back into the robot file.
