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
