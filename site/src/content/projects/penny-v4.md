---
title: "Penny v4"
status: "agentically authored overview - placeholder until human authoring"
---

*2024–2026 · Generation 4 — Direct-drive frameless swerve, CNC-milled truss & 80-muscle rider simulation.*

<video controls autoplay loop muted playsinline preload="auto" poster="/projects/vid/penny-v4-80muscle-wobble-poster.jpg">
  <source src="/projects/vid/penny-v4-80muscle-wobble.mp4" type="video/mp4" />
</video>

*Real Dec 18 Sport-mode hardware telemetry (2.35 Hz fore/aft pad oscillation, left) running side-by-side against an 80-muscle standing human simulation at the identical gain (2.25 Hz, center) and a simulated velocity-mode control law (right).*

![Overhead photo of Penny v4 showing the black-anodized machined truss chassis, four direct-drive swerve domes, eight perimeter load cells, and custom RCB3 control board.](./img/penny-v4-hero.jpg)

*Penny v4 on the shop floor (footplates removed): a 625 × 625 mm black-anodized aluminum truss holding four direct-drive RO-100 swerve modules, eight calibrated perimeter load cells (white pucks 0–7), central rotary battery disconnect, and the custom RCB3-CR control board at bottom center.*

## Zero belts: eight direct-drive frameless actuators

After retiring the [2024 twisted-belt prototype](/projects/penny/v4-twisted-belt/), Penny v4 removed every belt, pulley, and gearbox from the drivetrain. Each corner pairs two **`CubeMars RO-100` frameless torque motors** with **`mjbots moteus N1` CAN-FD servo controllers**:

- **Direct-drive steering:** The upper `RO-100` turns the module turret directly around a hollow center bore carrying power and CAN across a slip ring.
- **Direct-drive wheel hub:** The lower `RO-100` sits directly inside a **`156 mm` (`6 in`) Hoyt St pneumatic tire**, giving zero-lash torque delivery plus real pneumatic tire compliance so all four corners stay planted across floor imperfections.

![Ghosted module v433 cutaway showing the CNC-machined top steering bracket over the direct-drive pneumatic wheel hub.](./img/penny-v4-module-bracket.jpg)

*Module v433 cutaway: the CNC-machined aluminum top steering bracket (orange, two-op milled in-house on a Langmuir MR-1 after 1 kN lateral / 1.5 kN vertical topology-optimization studies) sits directly above the 156 mm pneumatic hub wheel.*

| Parameter | Penny v4 |
|---|---|
| **Chassis** | `625 × 625 mm` (`24.6 in`) machined 6061/7075 truss; `450 mm` wheel spacing (`318 mm` steer radius) |
| **Full CAD Mass** | `78.7 kg` complete with `2× 7.5 kg` load plates and `5.2 kg` rear `12S` battery |
| **Actuation** | 8× `CubeMars RO-100` + `mjbots moteus N1` over dual `1 Mbps` CAN-FD buses (steer IDs `50–53`, drive `60–63`) |
| **Control PCBA** | Custom 4-layer `RCB3-CR` (`8× TI INA122` load-cell amps on `5-pin JST-GH`, `ESP32-C6` Wi-Fi UDP telemetry) |
| **Power & Safety** | `6S–12S` (`50.4 V` max), `100 ms` radio-loss latched stop, `250 ms` all-eight-motor fault group stop, `150 A` `PMB1` smart switch + `1.5 Ω` active brake clamp (in design) |

## Replacing the wiring rat's nest with custom PCBAs

Instead of spliced harnesses and loose breakout boards, all sensing and bus routing land on a dedicated 4-layer **Robot Control Board (`RCB3-CR`)**, mounted face-up in a 3D-printed quick-access tray where every `JST-GH` plug unplugs by hand:

![3D render of the custom 4-layer RCB3-CR control board.](./img/penny-v4-rcb3.jpg)

*The 4-layer RCB3-CR control board: eight socketed TI INA122 instrumentation amplifiers along the front edge for the footpad load cells, dual CAN-FD headers along the right edge, onboard IMU, and an ESP32-C6 streaming live Wi-Fi UDP telemetry.*

Safety logic is hardened across all eight axes: if radio SBUS drops for **`100 ms`**, or if any single motor faults or goes silent on CAN for **`250 ms`**, all eight motors latch into a group stop together (preventing one limp wheel while three keep driving) until explicitly re-armed. A companion **`150 A` smart Power Management Board (`PMB1`)** is in schematic capture to add solid-state `5× TOLT` MOSFET switching, hardware receiver-PWM kill decoding, `STM32G474` black-box fault capture, and a `1.5 Ω` brake-resistor energy dump.

## Closing the loop: 80-muscle human rider simulation

Tuning weight-shift gains on a `78 kg` robot by trial and error alone is slow because the rider's own ankles and calves are part of the feedback loop. Penny v4 pairs real ride telemetry with a **MuJoCo simulation running the real control laws under an 80-muscle standing human model** — reproducing both the `2.3 Hz` fore/aft coupled pad mode shown at the top of the page and lateral balance during fast turns:

<video controls autoplay loop muted playsinline preload="auto" poster="/projects/vid/penny-v4-80muscle-turn-poster.jpg">
  <source src="/projects/vid/penny-v4-80muscle-turn.mp4" type="video/mp4" />
</video>

*80-muscle standing rider carving a fast swerve turn in simulation, comparing baseline lateral drift against centripetal turn-compensation feedforward before ride testing.*
