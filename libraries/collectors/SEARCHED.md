# What has been searched for robot data collection devices

Built by the library's builder from every drop's `coverage`, `blocked` and `leads`; do not edit by hand. Read this before any new search: pick a space marked *not searched* or *searched* with few pages, and do not repeat a query listed below. Strategy, spaces and the stop rule: [COVERAGE.md](COVERAGE.md).

7 drops · 7 searchable spaces, 0 exhausted · stop rule: stop when every searchable space is exhausted (2 saturated zero-yield nights), no new record for 3 nights, no open lead (COVERAGE.md).

## Spaces

| space | status | drops | by | last | pages read | queries | new records | saturated last time |
|---|---|---|---|---|---|---|---|---|
| handheld | searched | 1 | gemini (antigravity) | 2026-12-17 | 21 | 3 | 20 | no |
| leader-arms | searched | 1 | gemini (antigravity) | 2026-12-17 | 29 | 3 | 27 | no |
| wearables | searched | 1 | gemini | 2026-12-18 | 18 | 6 | 16 | no |
| vr-mocap | searched | 1 | gemini | 2026-12-18 | 15 | 3 | 12 | no |
| open-designs | searched | 1 | gemini | 2026-12-18 | 14 | 3 | 9 | no |
| makers-asia | searched | 1 | gemini | 2026-12-18 | 16 | 3 | 13 | no |
| shops | searched | 1 | gemini | 2026-12-18 | 12 | 3 | 11 | no |
| cn-taobao | unsearchable | 0 | – | – | 0 | 0 | 0 | – |

## Not searched yet

Every listed space has at least one search.

## Makers found via AliExpress (two-stage: find on AliExpress, then go direct)

Stage 1 reads AliExpress search results and lists the maker behind each listing; stage 2 looks the maker up on its own site, Alibaba, Made-in-China or 1688 for datasheets, drawings and CAD ([brief](../common/prompts/aliexpress_two_stage.md)). Chase the *not chased* rows next; do not redo *done* ones.

| maker | first seen | AliExpress listings | stage 2 | sites read | got | by |
|---|---|---|---|---|---|---|
| – | | | | | | |

0 makers seen on AliExpress; 0 not yet chased directly.

## Blocked by the site (recorded, never retried another way)

| host | why (latest) | when | drops |
|---|---|---|---|
| dobot-robots.com | Product datasheets gated behind contact lead-generation form | 2026-12-17 | 1 |

## Blocked by our own network or tools (may be retried from a session with open network)

| host | why (latest) | when | drops |
|---|---|---|---|
| – | | | |

## How far each space went

### handheld (searched)

- **2026-12-17 · gemini (antigravity) · gemini_1_handheld_20261217**: 21 pages, 20 new records, saturated no. First-pass handheld UMI, tactile-UMI, wearable DexUMI, and ego-capture rig sweep across academic & commercial devices.
  Queries (3): UMI FastUMI FastUMI Pro TRumi PiKA Sense I2RT Yumi YES Cap · UMI-FT ForceMimic FreeTacMan Touch in the Wild ViTaMIn ViTaMIn-B MagiClaw · DexUMI RealDexUMI ActiveUMI DexCap arXiv hardware specs

### leader-arms (searched)

- **2026-12-17 · gemini (antigravity) · gemini_2_leader-arms_20261217**: 29 pages, 27 new records, saturated no. First-pass sweep across 25 kinematic leader arms, ALOHA/NERO rigs, and upper-limb teleop exoskeletons with arm and actuator links.
  Queries (3): GELLO leader arm Franka UR5 xArm7 YAM Lite6 ROBOTIS bundles · ALOHA Mobile ALOHA Trossen Glide Cockpit SO-101 Leader Koch OpenArm KER · AgileX Universal Master Arm COBOT MAGIC OPEN PiPER OPEN NERO I2RT YAM Leader Elephant myArm C650 S570 Linker TA

### wearables (searched)

- **2026-12-18 · gemini · gemini_n_wearables_20261218**: 18 pages, 16 new records, saturated no. Covered MANUS, SenseGlove, HaptX, Rokoko, StretchSense, Teslasuit, and CyberGlove ranges plus filled Elephant myController S570 L0->L2.
  Queries (6): site:manus-meta.com Metagloves Pro Metagloves Pro Haptic Quantum Metagloves Prime 3 specs · site:senseglove.com Nova 2 Nova DK1 specs weight DOF Hz force feedback · site:haptx.com HaptX Gloves G1 specs DOF Hz weight price · site:rokoko.com Smartgloves Smartsuit Pro II specs DOF Hz latency price · site:stretchsense.com Reality Glove spatial tracking specs Hz price · site:teslasuit.io Teslasuit Glove & CyberGlove III 18/22-sensor specs

### vr-mocap (searched)

- **2026-12-18 · gemini · gemini_n_vr-mocap_20261218**: 15 pages, 12 new records, saturated no. Covered VR teleop frameworks, whole-body mocap teleop rigs, Movella Xsens MVN Link/Awinda, Phospho VR kits, and filled Stanford DexCap.
  Queries (3): Unitree xr_teleoperate avp_teleoperate Open-TeleVision Bunny-VisionPro OpenTeach specs · TWIST arXiv:2505.02833 TWIST2 arXiv:2511.02832 OmniH2O arXiv:2406.08858 HumanPlus arXiv:2406.10454 · Movella Xsens MVN Link MVN Awinda & Phospho Meta Quest VR teleop specs price

### open-designs (searched)

- **2026-12-18 · gemini · gemini_n_open-designs_20261218**: 14 pages, 9 new records, saturated no. Covered open-source handhelds, haptic gloves, isomorphic exoskeletons, and low-cost leader arms with published BOMs, plus filled DexUMI and ALOHA.
  Queries (3): Dobb-E The Stick arXiv:2311.16098 BOM DOGlove arXiv:2502.07730 HOMIE arXiv:2502.13013 · ACE arXiv:2408.11805 ACE-F arXiv:2511.20887 JoyLo arXiv:2503.05555 FACTR arXiv:2502.17432 DexWild arXiv:2505.07813 · TheRobotStudio SO-ARM100 leader BOM servos

### makers-asia (searched)

- **2026-12-18 · gemini · gemini_n_makers-asia_20261218**: 16 pages, 13 new records, saturated no. Covered Chinese, Japanese, Korean, and Singaporean data gloves, IMU mocap kits, force-feedback master arms, and handheld collectors, plus filled ROBOTIS OMY-L100.
  Queries (3): Wuji Tech Wuji Glove 526 taxels EMF specs price Sharpa AE01 22-DOF 500 Hz · Noitom Perception Neuron Studio PN3 Virdyn mHand Pro VDSuit Full Sony mocopi Rebocap · RealMan GLN-RX75 GLN-RX71 Aloha Local Teleop Galaxea LEMO AgileX PiKA PRO

### shops (searched)

- **2026-12-18 · gemini · gemini_n_shops_20261218**: 12 pages, 11 new records, saturated no. Covered direct card-checkout teleop arms, dual handheld kits, and LeRobot / Koch retail bundles across Trossen, Seeed, PartaBot, WowRobo, and Waveshare.
  Queries (3): Trossen WidowX AI Leader ALOHA Stationary Solo AI TRumi Dual store prices · Seeed Studio SO-ARM101 PartaBot SO-ARM101 WowRobo SO-ARM101 TwinArm Koch v1.1 prices · Waveshare RoArm-M2-S RoArm-M3-S leader-follower teleop prices

