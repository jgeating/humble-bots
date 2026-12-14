# Physics & Simulation Domain

This directory is the first-class engineering home for physical models, analytical solvers, simulation scripts, and solver pipelines.

## Subdomains

### `electromagnetics/`
- **Magnetic Circuits & Actuators**: Reluctance networks, magnetic circuit analysis, Halbach arrays, permanent magnet field calculations.
- **Motor & Coil Design**: Stator winding configurations, slot/pole combinations, back-EMF estimation, torque-speed curves, inductance calculations.
- **Solvers & Tooling**:
  - Analytical field calculations (e.g. Biot-Savart, elliptic integrals, `magpylib`).
  - Finite Element Analysis (FEA) integrations: 2D magnetics via FEMM (`pyfemm`), 3D solvers via Elmer / OpenFOAM.

### `kinematics/`
- **Vehicle & Swerve Dynamics**: Forward and inverse kinematics for 4-wheel independent steer/drive (e.g., Penny / swerve platforms), slip estimation, traction control limits.
- **Robotic & Mechanism Kinematics**: Spatial coordinate transforms, DH parameters, Jacobian formulations, trajectory generation.

### `thermal/`
- **Power Dissipation & Conduction**: Heat sink thermal resistance calculations, PCB copper pour thermal spreading, transient component junction temperature estimation.
