# fusion-skeleton

A robot's kinematic skeleton as one YAML file. From it the agent writes Fusion skeletons (joint frames and shared parameters), reads back what the owner changed, exports each link, and builds the URDF. It is the robot-scale half of [`../METHOD.md`](../METHOD.md).

Read [`SPEC.md`](SPEC.md) first: the decisions, the frame maths, the Fusion file layout, the sync rules and the open questions.

```bash
python3 -m pytest -q tests                                  # 45 tests; needs numpy + PyYAML (matplotlib for the picture)
python3 -m skeleton check examples/arm3.yaml                # validate, print global joint frames
python3 -m skeleton urdf  examples/arm3.yaml --mass-dir exports --out arm3.urdf
python3 tools/render_frames.py examples/arm3.yaml docs/frames_arm3.png
```

![Demo arm at the zero pose](docs/frames_arm3.png)

| Folder | What |
|---|---|
| `skeleton/` | schema and loader, SE(3) maths, per-design frame sets, master parameters, mass combination, URDF, three-way sync plan |
| `fusion/addin/FusionSkeletonBridge/` | Fusion add-in: localhost HTTP bridge with a token, and `ops.py` (the Fusion API side) |
| `fusion/` | `client.py` (agent side), `sync.py` (push and export), `derive_test/` (with the 2026-12-15 results), `checks/` |
| `examples/` | `arm3.yaml`: a 3-DOF demo arm with two made-up actuators, `ACT50` and `ACT40` |

**State (2026-12-15):**
- The maths, the URDF builder and the sync plan are tested.
- In Fusion, these were verified: parameters, frame triads (write, move, read back), mass properties, and STEP/STL export.
- Not yet run in Fusion: `place_occurrences`, `update_references`, and the add-in's main-thread hand-off.
- The Derive test showed that derived parameter values do not refresh, while geometry does. See SPEC decision 6.
