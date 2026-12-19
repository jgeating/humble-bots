---
title: "Penny v4 (Abandoned Twisted-Belt Prototype)"
status: "agentically authored overview - placeholder until human authoring"
---

*2023–2024 · Abandoned v4 branch — Keeping both motors stationary on the chassis via a $90^\circ$ twisted timing belt through the steering axis.*

<video controls playsinline preload="none" poster="/projects/vid/penny-v4-twisted-belt-poster.jpg" style="max-height:540px;width:auto;display:block;margin:0 auto">
  <source src="/projects/vid/penny-v4-twisted-belt.mp4" type="video/mp4" />
</video>

*Bench test of the 3D-printed twisted-belt swerve module spinning a 5-inch pneumatic wheel and steering continuously without a drive-motor slip ring ([watch Short on YouTube ↗](https://www.youtube.com/shorts/ZGnkrqO86AI)).*

## The idea: keep both motors fixed to the frame

Every earlier swerve build paid a penalty for getting drive power past the $360^\circ$ steering joint: [v2](/projects/penny/v2/) hung heavy drive motors outboard on swinging caster forks, while [v3](/projects/penny/v3/) routed high-current motor power across custom slip rings into hub motors.

Before committing to direct-drive frameless rings, the first v4 design (`Nov 2023 – Aug 2024`) tested a purely mechanical bypass: bolt **both** `6374` outrunner motors (`0.053 N·m/A`, $K_m = 0.27\text{ N}\cdot\text{m}/\sqrt{\text{W}}$, driven by `ODrive Pro` controllers) rigidly to the underside of the chassis, and pass wheel torque down the center of the steering turret through a **twisted timing belt**.

![Studio CAD render of the full four-wheel twisted-belt robot showing sculpted twin pods and stationary inboard 6374 motors underneath.](./img/penny-v4-tb-cad.jpg)

*May 2024 top-level CAD concept: four corner clamshell modules under sculpted covers, with all eight 6374 outrunner cans hanging stationary inboard beneath the frame.*

## Inside the twisted-belt module

Opening the top clamshell of the 3D-printed prototype exposes how two independent belt stages shared one concentric axis:

![Open top housing of the 3D-printed twisted-belt module showing the Gates GT3 5MGT upper drive belt, concentric center pulley, thin-section turret bearing, and lower steering belt window.](./img/penny-v4-tb-internals-top.jpg)

*Top cover removed: an upper `Gates GT3 5MGT` toothed belt transfers wheel power from the fixed `6374` pinion (bottom right) to a concentric pulley centered inside the thin-section turret bearing (top). Through the window below it, a second belt and eccentric cam tensioner rotate the steering turret.*

![Angled view of the open twisted-belt module showing the 5-inch pneumatic wheel tucked underneath the clamshell and the ODrive phase leads exiting the stationary base.](./img/penny-v4-tb-internals-side.jpg)

*Side angle with the upper belt exposed: from the center pulley, the inner drive belt twists $90^\circ$ down the hollow steering bore to the horizontal `5 in` Hoyt St pneumatic tire below — zero moving wires across the steering joint.*

![Assembled 3D-printed clamshell swerve module and ODrive Pro + 6374 mezzanine stack on the bench.](./img/penny-v4-tb-module.jpg)

*Assembled 3D-printed clamshell corner module showing the inboard `6374` motor can (left) and single-sided `5 in` pneumatic wheel shroud (right).*

| Parameter | v4 Twisted-Belt Prototype (Abandoned) |
|---|---|
| **Actuators** | 2× chassis-fixed `6374` BLDC outrunners + `ODrive Pro` controllers per corner (`13S / 58 V`, `~4 kW` peak) |
| **Drive Path** | Upper horizontal `5MGT` timing belt → concentric center pulley → $90^\circ$ twisted belt down steering bore → `5 in` Hoyt St tire |
| **Steer Path** | Lower timing belt with eccentric cam idler driving the outer clamshell turret inside a thin-section ball bearing |
| **Slip Rings** | **None** — all motor leads and encoders stayed stationary on the chassis |

## Why it was abandoned in October 2024

The bench mockup proved the kinematics worked and spun smoothly in a vise, and full-robot 3D-print sets (including MJF nylon pulleys and brackets) were laid out in August 2024. Three practical realities killed it before cutting metal:

1. **Tight twisted-belt clearances and bearing pop-out.** Twisting a `5MGT` toothed belt $90^\circ$ inside a compact hollow steering shaft left millimeter clearances — requiring printed sight-holes just to check belt tracking. Under load, early prints popped intermediate pulley bearings until races were fully clamped, and stacked belt stretch plus keyway slop degraded wheel-side stiffness.
2. **Structural stiffness vs. packaging bloat.** Printed housings flexed too much for a standing rider, while thickening the multi-stage clamshell into machined aluminum and fitting two `ODrive Pro` enclosures per corner stretched the robot's planform.
3. **Frameless direct-drive motors solved the root problem cleaner.** In October 2024, sizing **`CubeMars RO-100` frameless torque motors** inside `6 in` (`156 mm`) Hoyt St pneumatic wheels showed that direct drive could eliminate *every* belt, pulley, idler, and intermediate shaft at once — trading a mechanical belt maze for a simple 4-wire CAN/power slip ring and leading directly to [today's Penny v4](/projects/penny/).
