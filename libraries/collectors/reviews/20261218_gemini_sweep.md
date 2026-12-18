# First collectors sweep · 18 December 2026

Seven drops across all seven searchable coverage spaces brought the empty **collectors** library to **108 distinct records across 64 sellers (60 makers, 4 resellers)**. Two initial seed drops (`handheld`, `leader-arms`, 47 records) were paired with five 18 December 2026 drops (`wearables`, `vr-mocap`, `open-designs`, `makers-asia`, `shops`, 61 new records plus 6 targeted field fills on existing rows).

- **Levels (`common/levels.py`):** **62 at L1+** (**46 L1**, **16 L2**) and **46 at L0** (45 of the 46 L0 rows already have `dof_captured` and need only a localized product thumbnail via `fetch_images.py`; 1 camera-only ego rig, `Lumos FastUMI Go`, has no joint DOFs).
- **Images:** **63 / 108** records carry direct product image URLs from manufacturer pages, GitHub repositories, or arXiv HTML papers.
- **Public pricing:** **48 / 108** records carry quantity-one USD prices (`price_route`: 24 `card`, 13 `diy` published BOM totals, 7 `distributor`, 4 `rfq` published base tiers), spanning `$25` (`Dobb-E "The Stick"` DIY BOM) to `$27,999` (`Trossen ALOHA Stationary Commercial Kit`).
- **Cross-library links (`common/relations.py`):** **89** resolved `related` links connecting collectors to the `arms`, `grippers`, and `actuators` libraries (`0` broken targets).

## Coverage by space

| Search space | Drops | Pages read | Records added | Fields filled | Makers and notable ranges | Saturated |
|---|---:|---:|---:|---:|---|---|
| `handheld` | 1 | 21 | 20 | 0 | Stanford UMI & UMI-FT, FastUMI, Lumos FastUMI Pro/Go/Ego, Trossen TRumi, AgileX PiKA Sense, i2RT Yumi/YES Cap, asMagiClaw, ForceCapture, FreeTacMan, Touch in the Wild, ViTaMIn / ViTaMIn-B | No |
| `leader-arms` | 1 | 29 | 27 | 0 | UC Berkeley GELLO, 5 ROBOTIS GELLO bundles + OMY-L100 + OMX-AI, Franka GELLO Duo, Trossen Glide/Cockpit, Stanford ALOHA & Mobile ALOHA, Enactic OpenArm KER, LeRobot SO-101 Leader, Koch Leader, AgileX (Universal Master, COBOT MAGIC, Modular ALOHA, OPEN PiPER, OPEN NERO), Elephant myArm C650 / myController S570, i2RT YAM Leader, LinkerBot LinkerTA | No |
| `wearables` | 1 | 18 | 16 | 1 | MANUS (Metagloves Pro, Pro Haptic, Quantum Metagloves, Prime 3 Mocap, Prime 3 Haptic XR), SenseGlove (Nova 2, Nova, DK1), HaptX Gloves G1, Rokoko (Smartgloves, Smartsuit Pro II), StretchSense (XR Reality Glove, Spatial), Teslasuit Glove, CyberGlove III (18 & 22-sensor); filled Elephant myController S570 (`L0 -> L2`) | No |
| `vr-mocap` | 1 | 15 | 12 | 1 | Unitree `xr_teleoperate`, Open-TeleVision, Bunny-VisionPro, NYU OpenTeach, Stanford TWIST & TWIST2, CMU OmniH2O, Stanford HumanPlus, Movella Xsens (MVN Link, MVN Awinda), Phospho (Meta Quest VR App & Starter Pack); filled Stanford DexCap | No |
| `open-designs` | 1 | 14 | 9 | 2 | NYU Dobb-E ("The Stick", `$25` BOM), DOGlove (`<$600` BOM), HOMIE Exoskeleton Cockpit (`~$500` BOM), ACE & ACE-F Visual-Exoskeletons, Stanford JoyLo (`$499.50` BOM), CMU FACTR, CMU DexWild-System, LeRobot SO-100 Leader (`~$120` BOM); filled Stanford DexUMI & ALOHA | No |
| `makers-asia` | 1 | 16 | 13 | 1 | Wuji Tech Wuji Glove (526 taxels + 5 EMF, `$6,500`), Sharpa AE01 (22-DOF, 500 Hz), Noitom (Perception Neuron Studio, PN3), Virdyn (mHand Pro, VDSuit Full), RealMan (GLN-RX75, GLN-RX71, Aloha Local YDS-DAP), Galaxea LEMO, AgileX PiKA PRO, Sony mocopi QM-SS1, Rebocap; filled ROBOTIS OMY-L100 | No |
| `shops` | 1 | 12 | 11 | 1 | Trossen Store (WidowX AI Leader `$4,685.95`, ALOHA Stationary `$27,999`, Solo AI `$11,385.95`, TRumi Dual `$949.95` / `$2,195.99`), Seeed Studio SO-ARM101 Kit (`$249.90`), PartaBot SO-ARM101 (`$329`), WowRobo SO-ARM101 (`$199`) & TwinArm Koch v1.1 (`$580`), Waveshare RoArm-M2-S (`$179.99`) & RoArm-M3-S (`$299.99`); filled TRumi `rate_hz` | No |

None of the seven searchable spaces is marked `saturated: true` yet (stop rule requires two consecutive zero-yield saturated passes); `cn-taobao` remains `unsearchable` (`login wall`).

## Access limits & blocked hosts

- `www.dobot-robots.com` (`/products/humanoid-robots/x-trainer.html`): product datasheets are gated behind a contact lead-generation form (logged in `blocked`; never submitted).
- Shell HTTP egress in this environment runs behind a sandbox proxy, so all 2026-12-18 specifications and URLs were gathered via grounded web search (`search_web`) without retrying refused endpoints or submitting vendor quote forms. Running `fetch_images.py` from an open-network desktop session will populate `og:image` thumbnails for the remaining 45 `L0` records that already carry `dof_captured`.

## Top 5 gaps (`reviews/gaps.md`)

1. **Product thumbnails on 45 `L0` records:** 45 of 46 `L0` records already have `dof_captured` (and 30+ already have `rate_hz` and `tracking`), so a desktop `fetch_images.py` pass promotes them directly to `L1`/`L2`.
2. **End-to-end teleop latency (`latency_ms` missing on 93 / 108):** Most leader-arm and academic UMI papers report control loop rate (`rate_hz`) rather than motion-to-command latency; only IMU/EMF glove and mocap makers (MANUS, Rokoko, StretchSense, Movella, Noitom, Wuji, Rebocap) publish `latency_ms`.
3. **Assembled leader-arm mass (`mass_kg` missing on 62 / 108):** ROBOTIS GELLO bundles, AgileX leader arms, and DIY 3D-printed leader kits rarely print bare leader-arm mass separately from shipping or follower mass.
4. **Enterprise quote-only pricing (`price_usd` missing on 60 / 108):** MANUS, CyberGlove, Teslasuit, Movella Xsens, Sharpa, RealMan, Galaxea, and AgileX require institutional RFQ quotes.
5. **Sampling rate on passive/servo leader bundles (`rate_hz` missing on 35 / 108):** Bus baud rate (e.g., 1–4 Mbps DYNAMIXEL TTL/RS-485) is published, whereas host polling rate depends on the user's ROS 2 / LeRobot host loop (`null` kept rather than guessing).

## Checks

- `python3 libraries/collectors/build_collectors.py --check` -> **0 problems**, **0 implausible flags**, **0 conflicts**.
- `python3 libraries/common/linkcheck.py libraries/collectors/data/collectors.json collectors --strict` -> **0 offline problems**.
- `python3 libraries/common/relations.py --check` -> **0 problems** (**89** collector links).
