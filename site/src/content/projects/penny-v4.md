---
title: "Penny v4"
status: "agentically authored overview - placeholder until human authoring"
---

*2024–2026 · Generation 4 — Direct-drive frameless swerve, CNC-milled truss, and standing rider simulation.*

![Overhead photo of Penny v4 showing the black-anodized machined truss chassis, four direct-drive swerve domes, eight perimeter load cells, and custom 4-layer control board.](./img/penny-v4-hero.jpg)

*Penny v4 with its footplates lifted off, showing the 625 × 625 mm machined aluminum truss, four direct-drive corner modules, eight perimeter load cells, and front control board.*

## Zero belts: eight direct-drive frameless motors

After retiring the [2024 twisted-belt prototype](/projects/penny/v4-twisted-belt/), Penny v4 removed every belt, pulley, and gearbox from the drivetrain. Each corner pairs two CubeMars RO-100 frameless torque motors with mjbots moteus N1 CAN-FD servo controllers:

- **Direct-drive steering:** The upper motor turns the module turret directly around a hollow center bore carrying power and CAN across a 6-wire slip ring.
- **Direct-drive wheel hub:** The lower motor sits directly inside a 156 mm (6 in) Hoyt St pneumatic tire, combining zero-lash torque delivery with pneumatic tire compliance so all four wheels stay planted over floor seams.

### Interactive photorealistic CAD & cross-section

Switch between the full studio render and the cutaway cross-section, then hover or tap any callout to inspect materials and CAD mass properties (44.2 kg total across 1,093 unique modeled components).

<div class="hh-cad-exp" id="v4-cad-exp">
  <div class="hh-cad-tabs" role="tablist" aria-label="Penny v4 CAD views">
    <button type="button" role="tab" class="active" aria-selected="true" data-view="iso">Studio Render</button>
    <button type="button" role="tab" aria-selected="false" data-view="section">Cutaway Cross-Section</button>
  </div>

  <div class="hh-cad-stage" data-stage="iso">
    <img src="/projects/img/penny-v4-photoreal-iso.jpg" alt="Photorealistic studio rendering of Penny v4 showing black-anodized 6061-T6 chassis, four direct-drive swerve domes, split footplates, and orange TPU corner bumpers" loading="eager" />
    <div class="hh-pins">
      <button type="button" class="hh-pin active" style="left:50%;top:60%" data-id="steer_dome" aria-label="Direct-Drive Steering Dome">1</button>
      <button type="button" class="hh-pin" style="left:41%;top:39%" data-id="footplates" aria-label="Dual Standing Footplates">2</button>
      <button type="button" class="hh-pin" style="left:53%;top:36%" data-id="battery" aria-label="12S Battery and Rotary Disconnect">3</button>
      <button type="button" class="hh-pin" style="left:24%;top:72%" data-id="truss" aria-label="Machined 6061-T6 Truss Chassis">4</button>
      <button type="button" class="hh-pin" style="left:27%;top:58%" data-id="loadcell" aria-label="Perimeter Load Cells">5</button>
      <button type="button" class="hh-pin" style="left:51%;top:84%" data-id="bumper" aria-label="95A Orange TPU Corner Bumpers">6</button>
      <button type="button" class="hh-pin" style="left:76%;top:45%" data-id="rail" aria-label="Quick-Release Rail">7</button>
    </div>
  </div>

  <div class="hh-cad-stage" data-stage="section" hidden>
    <img src="/projects/img/penny-v4-photoreal-section.jpg" alt="Photorealistic cross-section of Penny v4 slicing through both front direct-drive swerve modules, copper stator windings, hollow slip rings, pneumatic hub tires, and central electronics bay" loading="lazy" />
    <div class="hh-pins">
      <button type="button" class="hh-pin active" style="left:15%;top:33%" data-id="steer_motor" aria-label="Upper RO-100 Steering Motor">1</button>
      <button type="button" class="hh-pin" style="left:11%;top:27%" data-id="slipring" aria-label="Hollow-Bore Slip Ring">2</button>
      <button type="button" class="hh-pin" style="left:85%;top:64%" data-id="wheel_motor" aria-label="Lower RO-100 Wheel Hub Motor">3</button>
      <button type="button" class="hh-pin" style="left:87%;top:85%" data-id="tire" aria-label="156 mm Pneumatic Tire">4</button>
      <button type="button" class="hh-pin" style="left:29%;top:54%" data-id="esc" aria-label="Motor Controller Stack">5</button>
      <button type="button" class="hh-pin" style="left:48%;top:65%" data-id="rcb" aria-label="Central Control Board Bay">6</button>
      <button type="button" class="hh-pin" style="left:52%;top:28%" data-id="footplates" aria-label="Dual Standing Footplates">7</button>
    </div>
  </div>

  <div class="hh-cad-readout" aria-live="polite">
    <div class="hh-cad-rhead">
      <strong id="v4-cad-title">Direct-Drive Steering Dome & Turret (4×)</strong>
      <span class="hh-cad-meta" id="v4-cad-meta">6061-T6 Aluminum · 15.1 kg (all 4 upper mounts + turrets)</span>
    </div>
    <p id="v4-cad-desc">Houses the upper CubeMars RO-100 frameless steering motor and thin-section bearing, rotating the lower fork endlessly around the vertical steering axis.</p>
  </div>
</div>

<style>
.hh-cad-exp { border: 1px solid var(--line); border-radius: 12px; background: var(--panel); padding: 12px; margin: 1.25rem 0; }
.hh-cad-tabs { display: flex; gap: 6px; margin-bottom: 10px; }
.hh-cad-tabs button { padding: 6px 12px; border-radius: 8px; border: 1px solid var(--line); background: var(--soft); color: var(--muted); font-size: 13px; font-weight: 600; cursor: pointer; }
.hh-cad-tabs button.active { background: var(--accent-soft); color: var(--accent); border-color: var(--accent); }
.hh-cad-stage { position: relative; width: 100%; border-radius: 8px; overflow: hidden; background: #e2e6e8; }
.hh-cad-stage img { display: block; width: 100%; height: auto; margin: 0 !important; border-radius: 0 !important; }
.hh-pins { position: absolute; inset: 0; }
.hh-pin { position: absolute; transform: translate(-50%, -50%); width: 26px; height: 26px; border-radius: 999px; border: 2px solid #ffffff; background: rgba(14, 124, 116, 0.90); color: #ffffff; font: 700 12px/1 var(--f); cursor: pointer; display: grid; place-items: center; box-shadow: 0 2px 8px rgba(0,0,0,0.35); transition: transform .12s, background .12s; padding: 0; }
.hh-pin:hover, .hh-pin.active { transform: translate(-50%, -50%) scale(1.18); background: #e06224; }
.hh-cad-readout { margin-top: 10px; padding: 11px 14px; border-radius: 8px; background: var(--soft); border: 1px solid var(--line); }
.hh-cad-rhead { display: flex; flex-wrap: wrap; align-items: baseline; justify-content: space-between; gap: 8px; margin-bottom: 4px; }
.hh-cad-rhead strong { font-size: 14.5px; color: var(--ink); }
.hh-cad-meta { font-size: 12px; color: var(--accent); font-weight: 600; }
.hh-cad-readout p { margin: 0; font-size: 13.5px; color: var(--muted); line-height: 1.5; }
.hh-sch-wrap { border: 1px solid var(--line); border-radius: 12px; background: var(--panel); padding: 10px; margin: 1.25rem 0; overflow-x: auto; }
.hh-sch-wrap img { display: block; width: 100%; height: auto; margin: 0 !important; border-radius: 6px; }
</style>

<script>
(function() {
  const INFO = {
    steer_dome:  { t: "Direct-Drive Steering Dome & Turret (4×)", m: "6061-T6 Aluminum · 15.1 kg (all 4 upper mounts + turrets)", d: "Houses the upper CubeMars RO-100 frameless steering motor and thin-section bearing, rotating the lower fork endlessly around the vertical steering axis." },
    footplates:  { t: "Dual Standing Footplates", m: "Anodized 6061-T6 / Composite · 152 × 340 mm each", d: "Two independent left/right rider platforms resting on eight perimeter strain-gauge load cells so lean and twist drive planar velocity and yaw." },
    battery:     { t: "12S Li-ion Battery & Rotary Disconnect", m: "12S Pack (36–50.4 V) · 4.29 kg", d: "Sits low in the central chassis bay beneath the split footplates, feeding the 48 V traction bus through a central rotary disconnect and precharge switch." },
    truss:       { t: "Machined 6061-T6 Truss Chassis", m: "Black-Anodized 6061-T6 · 17.78 kg", d: "625 × 625 mm CNC-milled structural frame carrying all four corner steering mounts, rider foot loads, and recessed electronics bays." },
    loadcell:    { t: "Perimeter Footpad Load Cells (8×)", m: "Alloy Steel Strain Gauges · 0.27 kg (8 cells)", d: "Four button load cells under each footplate (TAS606 & RB-Phi-121, 350 Ω) measure vertical weight transfer and opposing foot torque." },
    bumper:      { t: "95A Orange TPU Corner Bumpers (4×)", m: "95A Flexible TPU · 0.47 kg (set of 4)", d: "Wrap-around compliant corner guards protecting the machined aluminum frame and motor domes against wall or curb strikes." },
    rail:        { t: "Quick-Release Side Handle / Rail", m: "Machined 6061-T6 & Clamp Hardware", d: "Bolt-on perimeter lift rail for carrying the 44 kg platform and clamping test instrumentation." },
    steer_motor: { t: "Upper RO-100 Frameless Steering Motor", m: "Copper Windings + Steel Rotor · 4× corners", d: "Direct-drive outrunner torque motor turning the steering turret with zero belts, gears, or backlash." },
    slipring:    { t: "Hollow-Bore 6-Wire Slip Ring", m: "10 A Through-Bore Rotary Joint", d: "Passes 48 V traction power and CAN-FD straight down the vertical steering axis so every wheel can spin 360° continuously." },
    wheel_motor: { t: "Lower RO-100 Direct-Drive Wheel Hub (4×)", m: "Copper Stator + Steel Rotor · 6.10 kg (all 4 wheel assemblies)", d: "Sits concentrically inside the wheel hub so motor torque goes straight into the tire bead with zero intermediate reduction." },
    tire:        { t: "156 mm (6 in) Pneumatic Tire", m: "Compliant Rubber Tire · Hoyt St", d: "Adds natural suspension compliance over floor seams and rough pavement so all four corners maintain traction." },
    esc:         { t: "Motor Controller Stack (moteus N1)", m: "FR-4 PCBA + Aluminum Heatsink", d: "High-frequency FOC servo controllers (two per corner, eight total) split across dual 1 Mbps CAN-FD buses." },
    rcb:         { t: "Central Control Board Bay (RCB3-CR)", m: "4-Layer FR-4 PCBA · 0.18 kg", d: "Unified STM32H723ZGT6 controller with 8× TI INA122P load-cell amps, 3× CAN-FD transceivers, IMU, microSD, and ESP32-C6 Wi-Fi telemetry." }
  };
  const root = document.getElementById('v4-cad-exp');
  if (!root) return;
  const tabs = root.querySelectorAll('.hh-cad-tabs button');
  const stages = root.querySelectorAll('.hh-cad-stage');
  const tEl = document.getElementById('v4-cad-title');
  const mEl = document.getElementById('v4-cad-meta');
  const dEl = document.getElementById('v4-cad-desc');
  function pick(id, stageEl) {
    const it = INFO[id];
    if (!it) return;
    tEl.textContent = it.t;
    mEl.textContent = it.m;
    dEl.textContent = it.d;
    stageEl.querySelectorAll('.hh-pin').forEach(p => p.classList.toggle('active', p.dataset.id === id));
  }
  stages.forEach(st => {
    st.querySelectorAll('.hh-pin').forEach(p => {
      p.addEventListener('mouseenter', () => pick(p.dataset.id, st));
      p.addEventListener('focus', () => pick(p.dataset.id, st));
      p.addEventListener('click', () => pick(p.dataset.id, st));
    });
  });
  tabs.forEach(tb => tb.addEventListener('click', () => {
    const v = tb.dataset.view;
    tabs.forEach(b => { b.classList.toggle('active', b === tb); b.setAttribute('aria-selected', b === tb ? 'true' : 'false'); });
    stages.forEach(st => {
      const show = st.dataset.stage === v;
      st.hidden = !show;
      if (show) {
        const active = st.querySelector('.hh-pin.active') || st.querySelector('.hh-pin');
        if (active) pick(active.dataset.id, st);
      }
    });
  }));
})();
</script>

### Interactive 3D CAD: articulate all 8 joints & hide parts

Load the full 3D Penny v4 assembly in the browser to orbit, toggle individual subsystems on/off, slice live cross-sections, and articulate all four steering turrets and four drive wheels via the joint sliders:

<div class="hh-3d-box" id="v4-3d-box">
  <div class="hh-3d-launch">
    <p><strong>Penny v4 — 8-DOF Direct-Drive Swerve (5.7 MB)</strong><br />Includes all 4 steering turrets, 4 hub-drive wheels, truss chassis, battery, and cross-section view.</p>
    <button type="button" class="hh-3d-btn" data-src="/projects/cad/penny-v4.cvz" data-height="520">Load Interactive 3D CAD</button>
  </div>
</div>

<style>
.hh-3d-box { border: 1px solid var(--line); border-radius: 12px; background: var(--panel); overflow: hidden; margin: 1rem 0; }
.hh-3d-launch { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 18px; }
.hh-3d-launch p { margin: 0; font-size: 13.5px; color: var(--muted); line-height: 1.45; }
.hh-3d-launch strong { color: var(--ink); font-size: 14.5px; }
.hh-3d-btn { padding: 9px 16px; border-radius: 8px; border: 1px solid var(--accent); background: var(--accent); color: #ffffff; font-weight: 600; font-size: 13.5px; cursor: pointer; white-space: nowrap; }
.hh-3d-btn:hover { opacity: 0.9; }
</style>

<script>
(function() {
  const btn = document.querySelector('#v4-3d-box .hh-3d-btn');
  if (!btn) return;
  btn.addEventListener('click', () => {
    const box = document.getElementById('v4-3d-box');
    const src = btn.dataset.src;
    const h = btn.dataset.height || '500';
    if (!document.querySelector('script[src="/cadview/cadview.js"]')) {
      const s = document.createElement('script');
      s.type = 'module';
      s.src = '/cadview/cadview.js';
      document.head.appendChild(s);
    }
    box.innerHTML = '<cad-view src="' + src + '" ui="full" style="display:block;width:100%;height:' + h + 'px"></cad-view>';
  });
})();
</script>

*Interactive 8-DOF 3D CAD of Penny v4 — click to load, open the parts tree to hide/show components, or drag the 8 joint sliders to steer and spin every wheel.*

| Parameter | Penny v4 |
|---|---|
| **Chassis** | 625 × 625 mm (24.6 in) machined 6061-T6 aluminum truss; 450 mm wheel spacing |
| **CAD Mass** | 44.2 kg total (17.8 kg truss, 21.2 kg four swerve modules, 4.3 kg 12S pack, 0.9 kg bumpers/electronics) |
| **Actuation** | 8× CubeMars RO-100 frameless motors + mjbots moteus N1 CAN-FD controllers |
| **Wheels** | 156 mm (6 in) pneumatic tires wrapped directly around the lower motor rotors |
| **Control Board** | Custom 4-layer [RCB3-CR board](/projects/penny/pcbas/) (STM32H723, 8× INA122P, 3× CAN-FD, IMU, Wi-Fi telemetry) |
| **Power** | 12S Li-ion pack (36–50.4 V) with precharge switch and central rotary disconnect (moving to [PMB1](/projects/penny/pcbas/)) |

## Whole-system electrical schematic & custom PCBAs

Instead of loose breakout boards and spliced harnesses, all eight load cells, dual 1 Mbps CAN-FD motor buses, SBUS receiver, E-STOP interlock, and Wi-Fi telemetry land on a single custom 4-layer control board mounted face-up in a 3D-printed tray. Explore the full four-generation board evolution and hover over every component on the interactive [Penny PCBAs page](/projects/penny/pcbas/).

<div class="hh-sch-wrap">
  <img src="/projects/img/penny_v4_electrical_schematic.svg" alt="Whole-system electrical schematic for Penny v4 showing the 12S Li-ion battery, precharge and PMB1 power stage, 48 V traction bus across four slip-ring swerve corners, dual CAN-FD buses, RCB3-CR control board, eight load cells, SBUS receiver, and E-STOP loop" loading="lazy" />
</div>

*Whole-system Penny v4 electrical architecture: 48 V traction power, Front (CAN2) and Back (CAN1) 1 Mbps CAN-FD motor buses through hollow-bore slip rings, eight shielded footpad load cells, and dual-path safety cutoffs ([inspect the interactive RCB3-CR PCBA →](/projects/penny/pcbas/)).*

## Standing rider simulation

Because a standing rider's ankles and legs are part of the balance loop, Penny v4 pairs hardware testing with a MuJoCo simulation running an 80-muscle standing human model over the swerve kinematics:

<video controls autoplay loop muted playsinline preload="metadata" poster="/projects/vid/penny-v4-80muscle-clean-poster.jpg" style="max-width:560px;width:100%;display:block">
  <source src="/projects/vid/penny-v4-80muscle-clean.mp4" type="video/mp4" />
</video>

*An 80-muscle simulated rider leaning into a swerve turn on Penny v4 in MuJoCo.*
