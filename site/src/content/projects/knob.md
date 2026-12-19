---
title: "Knob (Viscous-Damped Lamp Dimmer)"
status: "agentically authored overview - placeholder until human authoring"
---

*2026 · Flush `2 in` (`50.8 mm`) rotary dimmer mechanism & circular 12 V controller PCBA for a minimalist wooden lamp.*

![Annotated CAD cross-section of the V2 flush wooden dimmer knob showing the turned wood faceplate, blind magnetic carrier, nested bearings, damping grease chamber, and circular rear PCBA.](./img/knob-v2-section.jpg)

*Early V2 cartridge architecture: the entire dimmer — turned wood knob, blind magnetic quick-release carrier, bearings, damping-grease chamber, on-axis encoder magnet, and circular 12 V controller board — tucks cleanly inside a 2-inch bore in the wooden lamp body.*

## The goal: manual-lens feel on a wooden lamp

Off-the-shelf rotary dimmers ruin minimalist hardware in two ways: potentiometers feel scratchy and light, and integrated push/click switches have sloppy overtravel right past the click.

For a solid-wood table lamp (powered by an internal `120 V AC → 12 V DC` base supply driving a high-output `GY6.35` bulb cooled by `1/8"–1/4"` natural-convection airflow gaps), the target was a flush wooden knob that feels like the focus ring on an old manual cinema lens:

- **Pure fluid drag (`20–50 mN·m` running torque)** with minimal static-to-sliding stiction drop.
- **Zero mechanical contact in the sensor:** an on-axis diametric `N35H` magnet (`Ø8 × 3 mm`) read across a `1.5 mm` air gap by a 14-bit **`AS5047P` contactless magnetic encoder**, so the *only* thing your fingers feel is the damper and `1/32"` (`0.8 mm`) felt end-stops.
- **Zero visible fasteners:** the turned wooden cap glues onto a 3-lobed 3D-printed kinematic carrier and snaps blindly onto a central pot magnet.

![3-lobed kinematic carrier and blind magnetic snap-in assembly for the turned wooden faceplate.](./img/knob-carrier.jpg)

*Three-lobe self-indexing carrier: the turned wood faceplate bonds to the outer ring and snaps blindly onto the rotor's center steel-cup pot magnet, hiding all mounting screws behind the knob.*

## What V0–V3 taught: why axial grease gaps drift when you touch them

The first 3D-printed iterations (`V0–V3`) sheared damping grease between conical/flat axial surfaces carried on nested `6705-ZZ` (`25 × 32 × 4 mm`) and `6 × 10 × 3 mm` ball bearings. In a flat annular gap of thickness $h$ between radii $r_i$ and $r_o$, Newtonian viscous torque scales inversely with film thickness:

$$
\tau \approx \frac{\pi \, \mu \, \omega \, (r_o^4 - r_i^4)}{2 \, h}
$$

![Engineering section analysis of the flat axial shear gap, equalization reservoir, and labyrinth seal showing sensitivity to axial rotor play δz.](./img/knob-shear-physics.jpg)

*Why flat axial dampers fight bearing play: because $\tau \propto 1/h$ across a `0.12–0.15 mm` film, even tens of microns of axial play ($\delta z$) when pushing or leaning on the knob shifts the drag torque and pumps grease out of the active land.*

In real hand testing on the early prints, light axial pressure on the wooden face altered the axial gap enough to change the drag torque and gradually migrate grease.

## Moving shear from axial to radial (`5200-ZZ` cartridge)

After evaluating a spring-preloaded POM friction track (`ASRaymond F1240-008` finger spring) and a lock-ring-preloaded `2× 6805-ZZ` back-to-back duplex pair, the v6 cartridge solved axial push geometrically:

![Updated v6 full-assembly cross-section showing the single double-row 5200-ZZ angular-contact bearing and cylindrical radial shear gap.](./img/knob-v6-section.jpg)

*Current v6 cartridge cross-section: a single `5200-ZZ` (`10 × 30 × 14.3 mm`) double-row angular-contact bearing with hard-clamped inner and outer races, paired with a cylindrical radial shear gap (`Ø35.7 mm` rotor skirt turning inside a `Ø36.0 mm` stator bore).*

1. **Radial (cylindrical) shear gap:** Moving the grease film to a concentric cylinder (`Ø35.7 mm` rotor skirt inside a `Ø36.0 mm` baseplate bore = `0.15 mm` radial clearance × `5.8 mm` length, giving `~30 mN·m` at `1 rad/s` with `~21 Pa·s` grease) means axial finger pressure no longer changes the shear gap thickness at all.
2. **Single `5200-ZZ` double-row angular-contact bearing:** Clamping the outer race into the `Ø49.4 mm` baseplate and sandwiching the inner race between the front steel-cup pot magnet and rear encoder-magnet carrier locks out tilt play without needing a bulky threaded preload nut (`32.8 mm` total stack height above the PCB).

| Parameter | Current Knob Cartridge (v6) |
|---|---|
| **Envelope** | Fits `2.0 in` (`50.8 mm`) lamp bore; `Ø49.4 mm` housing/PCB OD; `32.8 mm` stack above PCB |
| **Bearing** | `5200-ZZ` (`10 × 30 × 14.3 mm`) double-row angular contact, both races hard-clamped |
| **Viscous Damper** | Radial cylindrical gap (`Ø35.7 / Ø36.0 mm`, `0.15 mm` clearance × `5.8 mm` long, `~30 mN·m` @ `1 rad/s`) |
| **Position Sensor** | Contactless `AS5047P` magnetic encoder + on-axis `N35H Ø8 × 3 mm` diametric magnet (`1.5 mm` air gap) |
| **Controller PCBA** | Circular 12 V low-side PWM dimmer (`STM32G031`, `1.5 A` PTC + TVS protection, 3× NTC board thermistors) |

## Circular 12 V controller PCBA & return-path checks

Directly behind the baseplate sits a custom `Ø49.4 mm` circular controller board (`KNOB REV E`) mounting on three `Ø44 mm` bolt-circle ears:

![KiCad schematic, 3D Rev E circular board render, and padne ground-plane potential and current-density FEA plots.](./img/knob-pcba-fea.jpg)

*Circular KiCad controller board (`KNOB REV E`): schematic, 3D board render showing the 12 V input / GY6.35 bulb headers and calibration buttons, and `padne` copper-plane FEA checking 12 V PWM loop current density and ground-plane IR drop beneath the magnetic encoder.*

The `AS5047P` encoder sits alone on the knob-facing side dead-center on the shaft axis, while the rear side carries `12 V` input protection, a `3.3 V` buck regulator, an `STM32G031` MCU, low-side MOSFET PWM bulb dimming, calibration buttons, and three NTC thermistors to log internal lamp temperatures during enclosed thermal testing.
