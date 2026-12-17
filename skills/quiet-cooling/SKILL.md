---
name: quiet-cooling
description: Size quiet forced-air cooling for motors, actuators or electronics inside a machine: heat map, fins, duct, fan choice from the fan library, noise, soft mount, then CFD on the workstation. Use for any fan, duct, airflow, heatsink or "how hot does it get" question, and whenever someone proposes more or bigger fans.
---

# Quiet cooling

The order matters: **heat, area, duct, fan, mount**. Fans come fourth, because the first three decide how little air is needed, and noise goes as about the fifth power of speed.

Background, lessons and traps: [`handbook/thermal/`](../../handbook/thermal/README.md). CFD methods: [first case](../../handbook/thermal/methods/cfd-first-case.md), [OpenFOAM ladder](../../handbook/thermal/methods/cfd-openfoam-ladder.md).

Tools, all in [`knowledge/thermal/`](../../knowledge/thermal/): `pick_fan.py` (rank the whole fan library by noise at a duty), `fan_series.py` (fan laws, fans in series, operating point), `isolator.py` (soft mount), `noise_law_fit.py` (noise against speed, refit when the library grows).

## 1. Heat map
For each source: watts, which part its housing is bolted to, and whether the proposed airflow can reach that part. Do the sustained worst case (a robot: holding its load straight out, and the same while moving).
- Motor copper loss: find out whether the maker's "phase resistance" is per phase or terminal to terminal, by comparing with a motor of known resistance in the same frame. The two readings differ by a factor of two in heat; torque per root watt against a known motor of the same size shows which is credible. Carry a high case (here +25 %) to the end.
- Holding still is not always the worst case. Run the real duty cycle too: a joint that carries no weight still heats when it swings the load fast. Use mean torque squared, plus gear loss and iron loss while turning.
- List the sources by mounting part. Two motors in one part share its air and warm each other: solve them together. A motor that is almost cold while holding can be the hottest neighbour in a fast cycle.
- Time limits: give winding and housing separate temperatures (winding to housing 0.3 to 0.9 K/W for 50 to 90 mm motors) and stop at whichever limit comes first. Above rated torque it is usually the winding, and air hardly helps in the first ten minutes. Standing still, the hottest phase makes 1.5 to 2 times its share.
- Done when: every source has watts, a mounting part and a "reached by the air: yes / no".

- Heat goes with torque squared, so reach decides more than any fan: on one arm, longer links made 2.7 times the holding heat. Ask how fixed the lengths are before sizing air, and offer a spring that carries the arm's own weight.

## 2. No air at all
Temperatures with natural convection and radiation, twice: bare metal, and under covers. Compare with two limits: the maker's housing limit, and what a hand may touch. Count heat leaving by conduction into the neighbouring parts, with a low and a high value: it can decide the answer. Include the time to reach the limit; a machine that rests may never get there.
- Done when: each source is marked needs air / marginal / needs none. Sources that need none get no fan.

## 3. Area before air
Compute the conductance of the bare hot surface in the stream, then with fins on the clamp or bracket that already touches it. In narrow passages (a few mm, a few m/s) the flow is laminar: more speed barely raises h, more area raises cooling in proportion.
- Sweep fin height, pitch and arc at fixed temperature and read off noise: here 12 mm fins instead of 8 were worth 16 dB.
- Give the no-fin case its own best gap (narrow), or the comparison is rigged.
- Check fin efficiency, the clamp joint, the air's own warming, air that slips past the fins (15 % assumed), and that the fins can be made.
- Never scale a fin band to another part by diameter: redraw it. If both ends of the part can be opened, run the air lengthwise through fins all the way round; that has several times the flow area of wrapping round it.
- Ribs under a cover: the air takes the open space above short ribs. Let the tops follow the cover (1 to 2 mm short of it) before adding ribs or a bigger fan.
- A fan blowing into a closed cup mostly stirs: 0.3 to 0.5 W/K for an 80 mm fan. Air needs a way out.
- Done when: the flow that meets the limit is known with and without fins.

- **Before putting grease or a pad between bolted parts, ask what the joint carries.** A joint that holds torque by friction stays dry (a diamond-coated friction foil passes about 1,200 W/m2K, range 800 to 2,000). Use gaps that carry no load instead: a soft pad in a 1 mm gap beside the body can beat the joint itself. Near a friction joint, silicone-free pads only.

## 4. Duct
List every loss from intake to exit (cover mesh, windows, bends, fin passages, exit slots) with its area. Put the speed only where the heat is: everywhere else keep the air slow. State which loss is largest; that is what CFD will study.
- As soon as real parts exist, slice them every few mm along the air path and tabulate the free area. Brackets and bridges hide the choke.
- List the ways out as well as the way through: a running gap of 0.6 mm on a 120 mm circle is 230 mm2. Solve the branches in parallel; a leak can take more than half the air.
- Done when: pressure against flow is a curve, and the largest loss has a name.

## 5. Fan
- A soft-mounted fan needs a seal as well as a gap. Free space round it inside a housing joins outlet to inlet: 3 mm round a 60 mm fan is 780 mm2, and nearly half the air only circled. Close it with a thin soft lip that barely adds stiffness.
- `pick_fan.py` at the duty, for each frame that fits. Check the winner on the maker's page (voltage range, mass, speed control).
- **Series fans:** in a duct where loss goes as flow squared, flow at equal loudness grows at most as sqrt(stack pressure) x N^(-1/5): 9 to 15 % more air for a second fan (pressure gain 0.75 per extra fan). Use a second fan for headroom or redundancy, not to make up for missing fins. Put vanes between them and lock their speeds together, or they beat.
- Two hot spots in one stream add their pressures and the second gets warm air. Compare with one fan per hot spot before choosing.
- Maker's noise is in open air. A fan choked to a quarter of its free-air flow behind a crowded inlet runs louder: add 3 to 8 dB (estimate), never quote below about 12 dBA (bearing hum), and leave half a fan diameter of clear inlet.
- Done when: noise at the holding duty, the working duty and the high-heat case is stated for one and two fans.

## 6. Soft mount
Acceleration travel sets how soft it can be: f_n = sqrt(a / travel) / 2 pi, with a = gravity + 1.7 x the sudden move (a lightly damped mount overshoots). Aim f_n below half of the slowest fan speed in Hz, and set a minimum speed rather than let the fan idle on the resonance. Solid rubber pads in a gap of a few mm are many times too stiff and put the resonance in the fan's speed range; use bending legs or bellows. Every wire across the gap is a second spring: make it slack and thin.
- Done when: stiffness target, travel, and transmission at each running speed are stated.

## 7. Collisions with everyone else
Cables through the duct and their twist length, cover openings (the fabric must breathe), exits aimed away from people and the work, fan supply voltage, who trims or machines what.
- Done when: each affected owner (CAD, electrical) has a line saying what is asked of them.

## 8. Check, then CFD, then ears
Check that the FE mesh has the part's volume: netgen can return a surface with nothing inside and no error, and the result then ignores the air. An independent critic recomputes from the inputs. CFD goes to the workstation (`sim submit`) and starts with the largest loss, not with the whole machine. Noise is not simulated: buy the fan and the tube and listen; that test is cheap and settles more than any model.

**CFD, in short** (steps and numbers in the two method pages):
- Solve a version with a known answer first, then change one thing at a time toward the real part. Do not climb until the step you are on passes.
- One narrow passage: ngsolve is enough. A housing, a jet or turbulence: OpenFOAM.
- A clean exit proves nothing. Judge a run by the pressure or heat you care about settling, not by the exit code or the residual.
- Small fans make slow air (Re about 2,000 to 10,000). Wall functions do not hold there: put cells down to the wall, show three meshes, and count on 5 to 10 %, not 1 %.
- When CFD and a reference disagree, check the reference too.
