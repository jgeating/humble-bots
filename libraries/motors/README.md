# Motors

Frameless and housed motors for robot joints, plotted with the same explorer as the actuators
(sizes, torque, motor constant Km, price). The page is the actuator explorer opened on motors only;
`build_motors.py` writes it.

Data: the Gemini motor base v3.1 (`actuators/drops/motors.json`), read as-is and labelled T5: not
re-verified against the makers yet. `actuators/build_actuators.py` reshapes it into
`explorer/motors_compact.json` and derives Km, sourceability and the cross-checks. Field names follow
the actuator schema (`actuators/SCHEMA.md`) wherever the meaning is the same.
