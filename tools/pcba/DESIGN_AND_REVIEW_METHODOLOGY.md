# Robust PCBA Design & Adversarial Review Methodology
*A Field-Tested Engineering Guide to First-Pass PCB Hardware Success*

---

## 1. Executive Overview & Philosophy

Hardware development has an unforgiving feedback loop: a single swapped pin, undersized resistor footprint, or misoriented connector can result in weeks of delay, hundreds of dollars in re-spins, or destroyed prototype silicon.

Standard design-rule checks (DRC) and simple manual review miss **context-dependent semantic bugs**—errors where KiCad considers the netlist mathematically valid, but the physical physics (thermal rise, breakdown voltage, transient pulse energy, or connector keying) will destroy the board upon power-up.

This guide codifies the design, simulation, and multi-agent adversarial review practices developed across the Kinetik robotics platform (Penny V4/V5 swerve control board, PMB power management board, and the Rotary Haptic Knob).

---

## 2. The Multi-Agent Adversarial Review System

Human designers and single AI agents develop cognitive blind spots for their own work. The most effective way to eliminate hardware escapees is **clean-room adversarial peer review** with planted calibration faults.

```
       ┌────────────────────────────────────────────────────────┐
       │                  Lead Hardware Designer                │
       │    (Authors design_spec.py, netlist, layout, docs)     │
       └───────────────────────────┬────────────────────────────┘
                                   │
              Generates 2 Isolated Review Packages
                                   │
         ┌─────────────────────────┴─────────────────────────┐
         │                                                   │
         ▼                                                   ▼
┌───────────────────────────────┐   ┌───────────────────────────────┐
│       Package A (Golden)      │   │    Package B (Calibrated)     │
│  - connection-table.md        │   │  - Same connection-table.md   │
│  - design-notes.md (theory)   │   │  - 5-6 Planted Subtle Bugs    │
│  - scope.txt & datasheets     │   │  - (Tracked in secret key)    │
│  *NO access to work/ or logs* │   │  *NO access to work/ or logs* │
└───────────────┬───────────────┘   └───────────────┬───────────────┘
                │                                   │
                ▼                                   ▼
┌───────────────────────────────┐   ┌───────────────────────────────┐
│     Adversarial Agent A       │   │      Adversarial Agent B      │
│   (Zero-context analysis)     │   │   (Must hit >80% sensitivity) │
└───────────────┬───────────────┘   └───────────────┬───────────────┘
                │                                   │
                └─────────────────┬─────────────────┘
                                  ▼
                   ┌─────────────────────────────┐
                   │    Triage & Reconciliation   │
                   │  - Score Agent B vs key     │
                   │  - Classify Consensus Bugs  │
                   │  - Update check_schematic   │
                   └─────────────────────────────┘
```

### 2.1 The Two-Package Clean-Room Protocol & Two-Phase Blind Review
1. **Isolated Context**: The reviewers are given *only*:
   - `connection-table.md`: A plain markdown table of every component reference, pin number, pin name, and connected net.
   - `design-notes.md`: Architectural specification, power tree, component voltage/current limits, and operating envelope.
   - `scope.txt`: List of designators in scope.
   - Manufacturer datasheets (PDFs and archived text).
   - **Crucial Rule**: Reviewers have **no access** to developer chat history, devlogs, internal scripts, or PCB layout files. They evaluate the circuit strictly on first principles.
2. **Two-Phase Blind Calculation (Preventing "Design-Note Anchoring")**:
   - **Why Reviews Miss Calculation Bugs**: When a reviewer reads `design-notes.md` first (e.g., *"UVLO is set to 45 V; NTC trips at 109.9 °C"*), cognitive anchoring causes them to skim the resistor divider math.
   - **Phase 1 (Blind Netlist Reconstruction)**: Reviewers must inspect `connection-table.md` and `datasheets/` *before* reading `design-notes.md`. From the raw netlist alone, the reviewer must independently calculate every regulator output voltage, UVLO/OVLO rising and falling threshold (including pin bias currents), comparator trip/release temperature, RC/fault timer duration, ADC full-scale input voltage, and connector pin polarity.
   - **Phase 2 (Spec-vs-Netlist Diff)**: Only after locking in Phase 1 numbers does the reviewer open `design-notes.md` and compare their derived table against the specification. Any discrepancy $>2\%$ between the netlist's actual math and the prose claim is flagged as an immediate **MAJOR/BLOCKER**.
3. **Package B Calibration**:
   - To guard against lazy or rubber-stamping reviewers, the designer injects 5 to 6 deliberate, realistic errors into Package B (e.g., reversed Zener diode, swapped divider resistor values, unrated capacitor voltage).
   - If Agent B fails to catch $\ge 80\%$ of the planted bugs, the reviewer's prompt or methodology is rejected, and the review must be re-run with sharper directives.
4. **Multi-Model Antagonistic Review (Cross-Family Diversity)**:
   - Run independent adversarial reviews across distinct frontier model families (e.g., Claude + OpenAI/GPT). Different model families exhibit orthogonal strengths: one may excel at exhaustive nodal KCL state-space math and datasheet pin-current equations, while another excels at cross-board voltage-chain contracts, connector mating conventions, and harness failure modes.
5. **Consensus Classification**:
   - Findings caught independently by *both* Agent A and Agent B (or across model families) are immediate blockers.
   - Severity Grading:
     - **BLOCKER**: Causes short circuit, silicon destruction, thermal runaway, reverse polarity to load, defeat of E-stop/safety interlock, or fire hazard.
     - **MAJOR**: Functional failure (e.g. comparator stuck on, contactor fails to close, ADC clipping across sensor travel, regulator unstable, hallucinated/non-existent MPN).
     - **MINOR**: Out-of-spec voltage rating under extreme transient, missing pull-down, or un-optimized noise margin.
     - **NOTE**: Documentation ambiguity or testability improvement.

---

## 3. High-Voltage, Analog & Safety Physical Traps

These are the most common hardware failure modes in high-power motor drives, battery management boards ($24\text{V} - 60\text{V}$, $50\text{A} - 120\text{A}$), and mixed-signal robot controllers:

### 3.1 Connector Polarity vs Footprint Geometry (Never Trust Prose Memory!)
* **The Trap**: Relying on prose memory or assumed conventions for polarized DC power connectors (**AMASS XT30, XT60, XT90**). A previous version of this document stated from memory that AMASS connectors had Pin 1 = Positive and Pin 2 = Negative—which was the **exact opposite** of KiCad 9's official `Connector_AMASS.pretty` footprints!
* **The Ground Truth in KiCad 9 (`Connector_AMASS.pretty`)**:
  Across `AMASS_XT90PW-M_1x02_P10.90mm_Horizontal`, `AMASS_XT60-M_1x02_P7.20mm_Vertical`, `AMASS_XT30UPB-M_1x02_P5.0mm_Vertical`, and `AMASS_XT30PW-M_1x02_P2.50mm_Horizontal`:
  - **Pad 1 is ALWAYS Negative (`-`, chamfered/angled housing end) $\to$ `GND`**
  - **Pad 2 is ALWAYS Positive (`+`, flat housing end) $\to$ `VBUS` / `VBAT_IN`**
* **The Systemic Fix**: Never rely on prose notes for connector polarity. `check_schematic.py` must parse the `.kicad_mod` file directly, extract the coordinates of Pad 1, Pad 2, and the silkscreen/fab `+` and `-` markers (or chamfer polygon vertices), and assert programmatically that `Pad 1 == GND` and `Pad 2 == Positive Rail`.

### 3.2 Schematic Symbol vs Physical IC Package Pinout
* **The Trap**: Symbol generators or custom library creation scripts often assign sequential pin numbers ($1, 2, \dots, n$) to symbol pins. Small ICs (like VSSOP-10, SOT-23-6, or DFN-8) have physical pinouts that vary by package suffix.
  - *Example*: LM5069 VSSOP-10 physical pinout:
    - Pin 1: `SENSE`
    - Pin 2: `VIN`
    - Pin 3: `UVLO`
    - Pin 4: `OVLO`
    - Pin 5: `GND`
    - Pin 6: `TIMER`
    - Pin 7: `PWR`
    - Pin 8: `PGD`
    - Pin 9: `OUT`
    - Pin 10: `GATE`
  - If a symbol assumes Pin 7 is `OUT` (as in a DIP-8 or sequential order), the `PWR` pin (rated 11 V max) will be connected directly to 50 V `VBUS`, vaporizing the IC.
* **The Rule**: Every programmatic or graphical symbol pin table must be verified against the physical pin diagram on the first page of the manufacturer's datasheet.

### 3.3 Pulse Energy ($E = \frac{1}{2} C V^2$) & Thermal SOA
* **The Trap**: Sizing precharge switches or clamp components based only on steady-state power dissipation ($P = I^2 R$).
* **The Physics**: When precharging a large capacitive load (e.g. $C_{bus} = 2,820\ \mu\text{F}$ at $50.4\text{ V}$), the energy dumped during the precharge pulse is:
  $$E = \frac{1}{2} C_{bus} V_{bat}^2 = \frac{1}{2} (2.82 \times 10^{-3}\text{ F}) (50.4\text{ V})^2 = 3.58\text{ Joules}$$
  With two $20\ \Omega$ precharge resistors in parallel ($R_{eq} = 10\ \Omega$), the peak inrush current is $5.04\text{ A}$, decaying with $\tau = R C = 28.2\text{ ms}$.
  The P-channel precharge MOSFET dissipation during turn-on dumps over $1.0\text{ J}$ directly into the silicon die over $50\text{ ms}$.
* **The Failure**: A tiny SOT-23 MOSFET (`DMP10H4D2S`) has a thermal mass under $0.005\text{ J/K}$. A 1 Joule pulse causes a theoretical adiabatic temperature rise of $\Delta T > 200^\circ\text{C}$, cracking the die on the first battery connection.
* **The Rule**: High-voltage precharge and discharge switches must use DPAK (TO-252) or D2PAK packages rated for single-pulse avalanche energy ($E_{AS} > 50\text{ mJ}$) and transient thermal impedance $Z_{\theta JC}(t = 10\text{ ms}) < 1.0^\circ\text{C/W}$.

### 3.4 High-Voltage Comparator Hysteresis Scaling
* **The Trap**: Designing comparator hysteresis using standard 5V logic formulas without accounting for the attenuation divider ratio.
* **The Math**:
  When monitoring a high-voltage rail ($V_{bus} \approx 50\text{ V}$) using a resistive divider ($R_{top} = 200\text{ k}\Omega, R_{bot} = 10\text{ k}\Omega$) against a 2.5 V reference:
  $$V_{div} = V_{bus} \cdot \frac{R_{bot}}{R_{top} + R_{bot}} \approx \frac{V_{bus}}{21}$$
  If the comparator output swings between 0 V and 12 V, the hysteresis voltage at the divider node is:
  $$\Delta V_{div} = (V_{OH} - V_{OL}) \cdot \frac{R_{top} \parallel R_{bot}}{R_{hyst}}$$
  The hysteresis reflected at the actual bus voltage is multiplied by the inverse divider ratio:
  $$\Delta V_{bus} \approx \Delta V_{div} \cdot \frac{R_{top} + R_{bot}}{R_{bot}} = (V_{OH} - V_{OL}) \cdot \frac{R_{top}}{R_{hyst}}$$
* **The Pitfall**: If a designer chooses $R_{hyst} = 220\text{ k}\Omega$, the bus hysteresis is:
  $$\Delta V_{bus} = 12\text{ V} \cdot \frac{200\text{ k}\Omega}{220\text{ k}\Omega} = 10.9\text{ Volts!}$$
  For a regen chopper set to trip at 54.8 V, it will not turn off until $V_{bus}$ drops below $54.8 - 10.9 = 43.9\text{ V}$. Because the battery voltage is 50.4 V, the regen chopper will **stay locked ON permanently**, dumping 1,400 Watts into the brake resistors until the board burns.
* **The Fix**: To achieve a safe 1.2 V hysteresis:
  $$R_{hyst} = \frac{R_{top} \cdot \Delta V_{out}}{\Delta V_{bus}} = \frac{200\text{ k}\Omega \cdot 12\text{ V}}{1.2\text{ V}} = 2.0\text{ M}\Omega$$

### 3.5 Shunt Reference (TL431) Capacitive Instability
* **The Trap**: Adding a standard 100 nF bypass capacitor directly across a TL431 voltage reference cathode and anode.
* **The Physics**: The internal feedback loop of a TL431 exhibits negative dynamic impedance at intermediate capacitive loads. The datasheet defines a distinct **Boundary of Stability**:
  - Stable: $C_L < 10\text{ pF}$ (parasitic only)
  - **UNSTABLE (Relaxation Oscillation)**: $10\text{ nF} \le C_L \le 2.2\ \mu\text{F}$
  - Stable: $C_L \ge 10\ \mu\text{F}$ (with ESR $> 0.1\ \Omega$)
* **The Rule**: Never place a 100 nF capacitor directly across TL431 cathode-to-anode. Either leave it unbypassed ($C_L = 0$) or use $\ge 10\ \mu\text{F}$.

### 3.6 Hardware Sequencing Interlocks
* **The Trap**: Relying solely on passive RC time delays to sequence high-power contactors after precharge.
* **The Failure**: If the battery is connected when the bus already has high capacitance, or if the user power cycle is fast, the contactor FETs can gate on while $V_{bus} < 30\text{ V}$, causing a massive inrush spike that blows the shunts or trips the controller into an infinite retry loop.
* **The Solution**: Gate the main contactor controller on **physical bus voltage threshold**:
  - Connect the LM5069 `UVLO` divider directly to `VBUS` (set below minimum battery voltage, e.g. 34.2 V for 12S), not to `VBAT`.
  - Add a fast Schottky clamp diode (`BAT54WS`) from `SYS_EN` to the `UVLO` pin.
  - *Result*: The contactor FETs physically *cannot* turn on until $V_{bus}$ has precharged above the UVLO threshold, and they shut off within microseconds if the master switch or E-stop opens.

### 3.7 Multi-State Nodal KCL & Parasitic Backfeed Verification
* **The Trap**: Analyzing an enable or safety interlock network only in its nominal "Switch Closed" state, while assuming that opening a mechanical switch (`J201` Master Switch or `J202` E-Stop) sets the downstream node to $0\text{ V}$.
* **The Failure**: An open switch is **high-impedance ($\infty\ \Omega$)**, not a short to ground. If any resistor connected to an always-on rail (`+12V`) couples into the enable net (for instance, an NTC pull-up resistor coupled through a comparator hysteresis resistor), it forms a **parasitic voltage divider** with the pull-down resistor when the switch opens. On PMB Rev A, a $4.75\text{ k}\Omega$ pull-up to `+12V` and $7.5\text{ k}\Omega$ hysteresis resistor backfed `SYS_EN` to $3.65\text{ V} > 1.25\text{ V}$ when the E-stop opened—completely defeating both the Master Switch and E-Stop!
* **The Systemic Fix**:
  1. Power pull-up networks that couple into safety/enable nets from the **switched downstream rail** (`ESTOP_OK`), never from an unswitched housekeeping rail (`+12V`), or isolate them via an open-collector stage + blocking diode.
  2. In `check_schematic.py`, run a **Multi-State Nodal KCL Solver** across the full Cartesian product of discrete system states (`SW_OPEN/CLOSED` $\times$ `ESTOP_OPEN/CLOSED` $\times$ `TEMP_NORMAL/OT`) and assert that every safety net drops strictly below its turn-off threshold (with $\ge 50\%$ margin) in every `OFF` or `FAULT` state.

### 3.8 Datasheet Pin-Current Terms, $\sqrt{P\cdot R}$ Voltage Limits, & Sensor Self-Heating
* **The Trap**: Using idealized textbook voltage-divider formulas ($V_{\text{trip}} = V_{\text{ref}}(1 + R_1/R_2)$) and checking only average power dissipation ($P \le P_{\text{rated}}$).
* **Three Real-World Physics Limits**:
  1. **IC Pin Hysteresis/Bias Currents**: Hot-swap controllers like the `LM5069` (`SNVS604E` Eq. 3–4) sink $I_{\text{UVLO}} = 21\ \mu\text{A}$ into the `UVLO` pin before turn-on, shifting the rising threshold by $+I_{\text{UVLO}} \cdot R_1$ ($+1.73\text{ V}$ on an $82.5\text{ k}\Omega$ upper resistor). Always code the exact datasheet equation—including pin current terms—into `check_schematic.py`.
  2. **Power Resistor Working Voltage ($V_{\max} = \sqrt{P_{\text{rated}} \times R}$)**: Low-ohmic thick-film power resistors (such as Bourns `PWR263S-35` 35 W D2PAK) are dielectric-limited to $V_{\max} = \sqrt{P \cdot R}$. A $10\ \Omega$, $35\text{ W}$ resistor has $V_{\max} = \sqrt{350} = 18.7\text{ V}$! Applying $54\text{ V}$ across four $10\ \Omega$ resistors in parallel violates their voltage limit by $2.9\times$ and risks internal arc-over. Instead, wire four $20\ \Omega$, $35\text{ W}$ resistors in a **2-Series, 2-Parallel (2S2P)** array so each resistor sees $\frac{1}{2} V_{\text{bus}} = 26.3\text{ V} < \sqrt{35 \times 20} = 26.46\text{ V}$.
  3. **Thermistor Max Voltage & Self-Heating**: 0603 SMD NTC thermistors (e.g. Murata `NCP18XH103F03RB`) have a $5.0\text{ V}$ maximum voltage rating and self-heating constant $\delta \approx 1\text{–}2\text{ mW/}^\circ\text{C}$. Pulling a $10\text{ k}\Omega$ NTC up to $12\text{ V}$ through $4.75\text{ k}\Omega$ puts $8.1\text{ V}$ and $6.6\text{ mW}$ across the NTC at $25^\circ\text{C}$. Always size the pull-up ($\ge 47\text{ k}\Omega$) and low-voltage comparator threshold ($\approx 0.32\text{ V}$) so $V_{\text{NTC}}(25^\circ\text{C}) < 3.5\text{ V}$ and $P_{\text{NTC}}(25^\circ\text{C}) < 1.5\text{ mW}$.

### 3.9 Precharge One-Shot Timeout & Contactor Shunt Topology
* **The Trap**: Driving a resistive precharge switch (`Q201`) with a continuous DC level (`SYS_EN`), and tapping the precharge source upstream of the hot-swap sense shunts (`VBAT_F`).
* **Two Failure Modes**:
  1. **Shorted Bus Thermal Runaway**: If `VBUS` is shorted to ground, `VBUS` never reaches the contactor `UVLO` turn-on threshold, so a DC-driven precharge switch stays ON forever, dumping $V_{\text{bat}}^2 / R_{\text{pre}} \approx 254\text{ W}$ into `R204 || R205` until the board catches fire.
  2. **Contactor Bypass Leak**: If the precharge switch connects upstream of the `LM5069` current shunts, an overcurrent trip that opens the main contactor FETs still leaves the precharge resistors feeding up to $5\text{ A}$ into the fault!
* **The Systemic Fix**:
  - Connect the precharge switch source to `VBUS_SNS` (**downstream** of the current sense shunts `R202 || R203`).
  - Gate the precharge switch through an **AC-coupled one-shot** (`C204` + `R207`) so precharge conducts only for a bounded window ($\approx 350\text{ ms}$, $>12\tau$ for normal precharge) and then automatically turns OFF.

### 3.10 Cross-Board Voltage Envelopes, ADC Full-Scale Range, & Safety Pin Adjacency
* **System Voltage Chain Ordering**: Across all boards on a common bus, enforce a strict monotonic inequality in `check_schematic.py`:
  $$V_{\text{UVLO,off}} < V_{\text{UVLO,on}} < V_{\text{bat,min}} < V_{\text{bat,max}} < V_{\text{TVS,standoff}} < V_{\text{regen,off}} < V_{\text{regen,on}} < V_{\text{OVLO,off}} < V_{\text{load,abs\_max}}$$
* **ADC Full-Scale vs. `VREF+`**: When `VREF+` is set below `VDDA` (e.g. $V_{\text{REF+}} = 2.50\text{ V}$ for ratiometric load cells while `VDDA` = $3.3\text{ V}$), **every** analog input divider on the board must scale its maximum sensor voltage ($3.3\text{ V}$ or $5.0\text{ V}$) to $\le 2.50\text{ V}$. Feeding a $3.3\text{ V}$ auxiliary sensor through a $1\text{ k}\Omega / 100\text{ k}\Omega$ network clips the top $24\%$ of sensor travel ($2.50\text{–}3.30\text{ V}$) at `0xFFFF`.
* **External Rail Fault Isolation**: Never route raw internal logic rails (`+3V3`, `+5V`) directly to off-board wire-harness pins (`Qwiic`, `SPI`, `AUX_ADC`, `RC`, `ESTOP`). Every off-board supply pin must pass through a current-limiting switch (`TPS2051C` $\to$ `+5V_EXT`) or polyfuse (`PTC` $\to$ `+3V3_EXT`) so a pinched cable cannot brown out the MCU.
* **Safety Connector Pin-Bridge Ordering**: On any connector carrying an active-high enable or E-stop signal (`ESTOP_RUN_IN`), never place the signal pin adjacent to a power pin (`+5V_EXT`). Place `GND` between power and `ESTOP_RUN_IN` (`Pin 1 = +5V_EXT`, `Pin 2 = GND`, `Pin 3 = ESTOP_RUN_IN`) so an adjacent pin-to-pin bridge or moisture short fails safe to `GND` (STOP).

### 3.11 Automated Catalog & MPN Verification (Zero Hallucinated Codes)
* **The Trap**:
  1. Writing LCSC part numbers (`Cxxxxxxx`) or manufacturer part numbers from LLM memory (e.g., guessing package suffixes like `B3100A-13-F` or `SBR5100B-13` that do not exist in the manufacturer's catalog) without querying the live distributor API.
  2. Creating a separate "turnkey BOM generator" script (`generate_pcbway_bom.py`) with a hardcoded `MANUFACTURERS` dictionary that overrides `design_spec.PARTS` MPNs, strips the `LCSC Part #` column, or forgets to check `dnp=True`.
* **The Systemic Fix**:
  - **Single Source of Truth (`check_bom_parity`)**: Production BOM generators (`generate_pcbway_bom.py`, `generate_production_package.py`) MUST derive every component's MPN, LCSC code, and DNP status directly from `design_spec.PARTS`. `check_schematic.py` (Check 15) parses the exported production CSV and asserts 1:1 MPN/LCSC/DNP parity against `design_spec.PARTS`.
  - **Live LCSC API Verification (`wmsc.lcsc.com/ftps/wm/product/detail?productCode=C...`)**: Verify every `SOURCED` entry and every BOM substitution against the live LCSC API, asserting exact match on `productModel` (MPN), `encapStandard` (package), and `stockNumber > 0`. Always include the `LCSC Part #` column in PCBWay turnkey BOMs so Shenzhen procurement agents match domestic inventory directly.
  - Every fuse holder or socketed component must specify both the PCB holder/socket MPN and the mated insert MPN + current/voltage rating in `PARTS`.

---

## 4. Copper IR Drop & Current Density FEM Simulation

Standard 2D trace calculators (like IPC-2152 formulas) assume uniform rectangular traces in open air. In high-current boards, real copper carries current through complex polygon shapes, necked pin antipads, and via arrays.

```
XT90 (+) Input  ───►  Keystone Fuse  ───►  Parallel Shunts  ───►  4x D2PAK FETs  ───►  8x XT60 Outputs
   [50A - 100A]         [30 mil neck]        [Kelvin Sense]        [Via Stitching]        [Plane Return]
```

### 4.1 Headless FEM Simulation with `padne`
For any board carrying $>30\text{ A}$, run finite element analysis before committing to fabrication:
1. Export Gerbers or ODB++ and define layer stackup (copper thickness: 2 oz outer, 1 oz inner).
2. Configure excitation in `padne`:
   - Source: XT90 terminal pad (+80 A).
   - Sinks: Distributed motor controller output pins (-10 A each across 8 outputs).
3. Evaluate:
   - **Current Density Map**: Red zones exceeding $50\text{ A/mm}^2$ indicate thermal bottlenecks that will delaminate FR4 under sustained load.
   - **Ground Return Bounce**: Solid 1 oz copper planes can develop $10 - 25\text{ mV}$ of DC gradient across 100 mm under 80 A. Sensitive analog signals (Kelvin current shunts, thermistor dividers) must not share return paths with high-current grounds.

### 4.2 High-Current Layout Rules
- **Shunt Resistor Copper Necking**: Ensure copper entering and exiting 2512 current shunts matches the full pad width. Do not route through necked 20 mil traces.
- **Via Current Derating**:
  - Standard $0.3\text{ mm}$ hole / $0.6\text{ mm}$ pad via carries:
    - $\approx 1.5\text{ A}$ continuous for $10^\circ\text{C}$ temperature rise (1 oz copper plating).
  - For an 80 A contactor stage, provide **at least 40 to 50 stitching vias** distributed across the FET drain/source thermal pads.
- **Inner Copper Polygons**: Dedicate internal high-priority copper polygons (`In2.Cu`) to high-current nets (`VBAT_IN`, `VBAT_F`, `VBUS_SNS`, `VBUS`). Keep signal traces off internal high-current planes.

---

## 5. Automated Continuous Verification Pipeline

To make hardware designs reproducible and immune to layout or documentation drift, implement a programmatic build and test loop:

| Stage | Script / Tool | What It Validates |
|---|---|---|
| **1. Netlist Specification** | `design_spec.py` | Programmatic net connections, verified component MPN/LCSC catalog, power/voltage ratings, and bypass requirements. |
| **2. Semantic & Nodal Verification** | `check_schematic.py` | Multi-state nodal KCL solver (open/closed switches, E-stop, OT), `.kicad_mod` footprint polarity geometry parser, datasheet pin-current equations, $\sqrt{P\cdot R}$ resistor voltage limits, ADC full-scale vs `VREF+`, and external rail protection. |
| **3. Seeded Fault Injection** | `seed_faults.py` | Injects synthetic schematic and rule-level errors (including inverted connectors, backfed enables, clipped ADCs, and adjacent power/E-stop pins) to prove `check_schematic.py` detects 100% of failure modes. |
| **4. Mechanical Collision** | `placement.py` & `check_courtyards()` | Mathematical bounding-box intersection of component courtyards, board edge clearances, and connector mating clearances before routing. |
| **5. Auto-Routing & Pours** | `Freerouting` + `build_board.py` | Headless track routing, custom copper polygon generation, clearance-checked thermal via stitching, and ground island elimination. |
| **6. Vendor DRC & Parity** | `kicad-cli pcb drc --schematic-parity` | Vendor manufacturing limits (min space, annular ring, drill) and strict netlist-to-schematic parity. |

---

## 6. Pre-Fabrication Release Checklist

Before releasing any board for tooling and fabrication:
- [ ] **Footprint Geometry Polarity**: Every polarized connector (XT30, XT60, XT90, JST) parsed directly from `.kicad_mod` (`Pad 1 == GND` `-`, `Pad 2 == VBUS` `+` on AMASS XT footprints).
- [ ] **Pin 1 Audit**: Pin 1 on every IC matches the datasheet physical package view (pin 1 dot/notch).
- [ ] **Multi-State Nodal KCL**: Enable, E-stop, and fault nets verified across all `(SW_OPEN, SW_CLOSED) x (ESTOP_OPEN, ESTOP_CLOSED) x (TEMP_NORMAL, TEMP_OT)` combinations with zero parasitic backfeed.
- [ ] **Datasheet Pin-Current & $\sqrt{P\cdot R}$ Math**: UVLO/OVLO/regen thresholds include datasheet pin currents ($I_{\text{UVLO}}$); power resistors satisfy $V_{\text{applied}} \le \sqrt{P_{\text{rated}} \times R}$; thermistors satisfy $V < 5\text{ V}$ and $P_{\text{self-heat}} < 1.5\text{ mW}$.
- [ ] **Cross-Board & Harness Contracts**: System voltage chain monotonic across all boards; all ADC inputs $\le V_{\text{REF+}}$ at full sensor scale; all off-board power pins isolated via current switch or PTC (`+5V_EXT`, `+3V3_EXT`); active-high safety pins separated from power pins by `GND`.
- [ ] **Live Catalog Verification**: Every MPN and LCSC `C`-code verified against live JLCPCB/distributor API; fuse holders specify both holder MPN and fuse insert MPN/rating.
- [ ] **Capacitor & Resistor Voltage Derating**: Class II MLCCs derated cleanly; resistors across $>50\text{ V}$ rails use $\ge 0805$ ($150\text{ V}$ rated).
- [ ] **Thermal Relief & Planes**: High-current pads and stitching vias clear of routed signal tracks; zero DRC violations, zero unconnected items, zero schematic parity issues.
