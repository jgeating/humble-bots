---
title: "Penny v3"
status: "agentically authored overview - placeholder until human authoring"
---

*2018–2023 · Generation 3 — Low-profile four-wheel steered hub-motor swerve & dual load-cell footpads.*

<video controls playsinline preload="none" poster="/projects/vid/penny-v3-sampler-poster.jpg">
  <source src="/projects/vid/penny-v3-sampler.mp4" type="video/mp4" />
</video>

*Penny v3 flat-ground agility test: four independently steered hub motors tucked inside a 128 mm tall frame ([watch on YouTube ↗](https://www.youtube.com/watch?v=MCckQ3_P2LU)).*

## Dropping the deck and moving to four corners

Moving from three wheels to four transformed how the platform felt under a standing rider. Instead of three tall caster forks hanging underneath a triangular plate, **Penny v3** recessed four electric-skateboard hub motors inside cutouts in a **`128 mm` (`5.0 in`)** tall box frame — dropping standing deck height dramatically and squaring out the tip polygon around the rider's feet.

![Penny v3 with footpads removed, showing the four corner turrets, 12S4P battery pack, and eight button load cells along the frame.](./img/penny-v3-hero.jpg)

*Penny v3 with its footpads lifted off: four corner steering turrets inside a 615 mm wide black-anodized frame, a central 12S4P battery pack, and eight cylindrical button load cells supporting the two rider footplates.*

![Underside of Penny v3 stood on edge, showing the four belt-steered hub-motor modules and eccentric belt tensioners.](./img/penny-v3-underside.jpg)

*Underside of Penny v3: four wide hub-motor rollers recessed into bottom-plate cutouts, each steered via timing belts with curved eccentric tensioner brackets and two full-length aluminum center stiffener rails.*

| Parameter | Penny v3 |
|---|---|
| **Footprint & Height** | `615 mm` (`24.2 in`) width, `443.2 mm` (`17.45 in`) wheel-to-wheel, `128 mm` (`5.0 in`) deck height |
| **Drivetrain** | 4× independently belt-steered hub motors + VESC controllers + custom slip rings |
| **Power** | `12S4P` Li-ion pack (`44–50.4 V`) + 48 V → 12 V / 5 V DC-DC rail |
| **Rider Interface** | Dual `152 × 340 mm` (`6 × 13.4 in`) footpads on 8× `Sparkfun TAS606` (`350 Ω`) load cells + `BNO055` IMU |

## Hands-free control: dual instrumented footpads

To move beyond handheld RC sticks, Penny v3 introduced **dual force-sensing footpads** (iterated across 2019 BU and 2021 Drexel gimbal-pad studies). Four `TAS606` strain-gauge button load cells under each `152 × 340 mm` footplate measured vertical force distribution across both feet — turning forward/back lean, lateral weight transfer, and opposing left/right foot twist into planar velocity and spin commands, stabilized by an onboard `BNO055` 9-axis IMU:

<video controls playsinline preload="none" poster="/projects/vid/penny-v3-recap-poster.jpg">
  <source src="/projects/vid/penny-v3-recap.mp4" type="video/mp4" />
</video>

*2015–2023 progression recap ending with hands-free weight-shift riding on Penny v3 ([watch on YouTube ↗](https://www.youtube.com/watch?v=rDSnNYSkQrA)).*

## Why v3 forced a clean-sheet v4 redesign

Penny v3 proved four-wheel weight-shift riding worked, but years of upgrades exposed three limits that couldn't be fixed incrementally:

1. **Steering belts and encoder/VESC headaches.** Timing-belt steering stacks and eccentric idlers introduced compliance into steering zeroing, while getting magnetic steering encoders (`AS5048`) to behave reliably across VESC firmware revisions was a constant fight.
2. **Rigid four-point contact on uneven floors.** With four hard polyurethane hub sleeves and zero suspension, slight floor crowns unloaded one corner, breaking traction and disturbing yaw.
3. **Point-to-point harness density.** Eight VESC controllers, custom slip rings, load-cell amplifiers, and a ribbon-wired perfboard controller packed the central bay so tightly that chasing one intermittent wire meant hours of teardown — motivating both the [2024 twisted-belt experiment](/projects/penny/v4-twisted-belt/) and [today's direct-drive Penny v4](/projects/penny/).
