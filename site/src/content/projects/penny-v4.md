---
title: "Penny v4"
status: "agentically authored overview - placeholder until human authoring"
---

*2024–2026 · Generation 4 — Direct-drive frameless swerve, CNC-milled truss, and standing rider simulation.*

![Overhead photo of Penny v4 showing the black-anodized machined truss chassis, four direct-drive swerve domes, eight perimeter load cells, and custom 4-layer control board.](./img/penny-v4-hero.jpg)

*Penny v4 with its footplates lifted off, showing the 625 × 625 mm machined aluminum truss, four direct-drive corner modules, eight perimeter load cells, and front control board.*

## Zero belts: eight direct-drive frameless motors

After retiring the [2024 twisted-belt prototype](/projects/penny/v4-twisted-belt/), Penny v4 removed every belt, pulley, and gearbox from the drivetrain (first public ride video coming soon). Each corner pairs two CubeMars RO-100 frameless torque motors with mjbots moteus N1 CAN-FD servo controllers:

- **Direct-drive steering:** The upper motor turns the module turret directly around a hollow center bore carrying power and CAN across a slip ring.
- **Direct-drive wheel hub:** The lower motor sits directly inside a 156 mm (6 in) Hoyt St pneumatic tire, combining zero-lash torque delivery with pneumatic tire compliance so all four wheels stay planted over floor seams.

![Ghosted module cutaway showing the CNC-machined top steering bracket over the direct-drive pneumatic wheel hub.](./img/penny-v4-module-bracket.jpg)

*Cutaway of one corner module showing the two-op CNC-milled aluminum top steering bracket (orange) seated directly over the 156 mm pneumatic hub wheel.*

| Parameter | Penny v4 |
|---|---|
| **Chassis** | 625 × 625 mm (24.6 in) machined aluminum truss; 450 mm wheel spacing |
| **Actuation** | 8× CubeMars RO-100 frameless motors + mjbots moteus N1 CAN-FD controllers |
| **Wheels** | 156 mm (6 in) pneumatic tires wrapped directly around the lower motor rotors |
| **Control Board** | Custom 4-layer PCB with 8× TI INA122 load-cell amplifiers, dual CAN-FD buses, IMU, and Wi-Fi telemetry |
| **Power** | 12S Li-ion pack with precharge switch and central rotary disconnect |

## Replacing the wiring harness with a custom control board

Instead of loose breakout boards and spliced harnesses, sensing and bus routing land on a custom 4-layer control board mounted face-up in a 3D-printed tray where every plug comes out by hand:

![3D render of the custom 4-layer control board.](./img/penny-v4-rcb3.jpg)

*The 4-layer control board places eight TI INA122 load-cell instrumentation amplifiers along the front edge, CAN-FD headers along the right edge, and Wi-Fi telemetry at the rear.*

## Standing rider simulation

Because a standing rider's ankles and legs are part of the balance loop, Penny v4 pairs hardware testing with a MuJoCo simulation running an 80-muscle standing human model over the swerve kinematics:

<video controls autoplay loop muted playsinline preload="metadata" poster="/projects/vid/penny-v4-80muscle-clean-poster.jpg" style="max-width:560px;width:100%;display:block">
  <source src="/projects/vid/penny-v4-80muscle-clean.mp4" type="video/mp4" />
</video>

*An 80-muscle simulated rider leaning into a swerve turn on Penny v4 in MuJoCo.*
