# Four 70 mm cycloidal joints from BonSystems

![Rated torque, instantaneous maximum and rated speed for each 70 mm BonSystems ratio](../20261206_bonsystems_70.png)

The 29:1 model delivers 10 N·m at 110 rpm. The 39:1 delivers 13 N·m at 82 rpm. Both fit a 70 × 50 mm envelope and weigh 680 g. The supplier quotes on inquiry. The Korean sheet gives instantaneous limits of 29 and 38 N·m, respectively. Repeatable peak torque and heat dissipation remain unpublished. [BonSystems selection sheet](https://bonsystems.com/product/actuator/robot-actuator-bcsa-v4-ri/)

The Honpine **HPJM-RE60-70-KH36** gives another 70 mm option. Its planetary reducer delivers 18.5 N·m rated at 80 rpm in a 500 g assembly. It needs 66.3 mm of axial space, 16.3 mm more than the BonSystems joint. Honpine specifies an aluminum heatsink for rated current. Both suppliers leave heat dissipation at the rated point open. The motor-only TQ ILM70×18 reference weighs 330 g and delivers 1.25 N·m rated with 22.2 W of copper loss at 20 °C. [Honpine V1.3, p. 44](https://18842080.s21i.faiusr.com/61/ABUIABA9GAAgvMGQnAYoxLeo7gU.pdf#page=44) · [TQ winding sheet](https://www.tq-group.com/filedownloads/files/products/robodrive/extended_data-sheets/DRVA_DB-ILM-Kits_ILM70x18_Rev201.pdf)

BonSystems also publishes a 17 g, 18 × 14.4 mm **bare reducer**, BSR018-025. Its 0.03 N·m rated, 0.06 N·m acceleration and 0.10 N·m instantaneous limits are all at the input shaft. The complete 18 mm BCSA Micro finger actuator still lacks a published mass or output torque. [Reducer specification, November 5](https://en.bonsystems.com/product/reducer/bsr-018-micro-reducer/) · [BCSA Micro development note](https://bonsystems.com/newsletter/robot-hand-micro-actuator/)

VAXOR announced a complete 20 × 20 mm axial-flux cycloidal joint with CAN FD drive electronics on December 4. The **X20-IDC** weighs 40.2–43.5 g. The highest continuous stall rating among its three ratios is 0.45 N·m. At stall the shaft delivers 0 W. Electrical input and loss at that point remain open. The store lists $450–635 across selectable options. Its 16 mm sibling has a separate shop listing, but the linked manual gives weights for the older SPI build. [Manufacturer announcement](https://www.vaxor-motor.com/) · [X20-IDC specification](https://www.vaxor-motor.com/MicroJointActuator/control-micro-joint-actuator-x20.html) · [X20-IDC shop](https://shop.vaxor-motor.com/product/vaxor-micro-joint-actuator-x20-diameter-20mm-integrated-drive-control/)

SigGear’s 80 mm third-generation cycloidal joint has 10 N·m rated output and a 50 N·m peak of unspecified duration. The 430 g motor and reducer are 29.7 mm thick. The integrated drive version weighs 512 g and is 41.2 mm thick. [Maker drawing and configuration table](https://siggeardrive.github.io/SigGear-product-docs/engineering-resources/cpm80-25/datasheet/)

RobotShop Japan lists the MyActuator 35T CAN version at ¥25,433 including tax. The maker rates this winding at 2.79 N·m and allows 5.8 N·m instantaneously. RCDrone displays USD 279 including tax for a page with 35T CAN and 35T RS485 choices. The page shows both “Sold out” and “Add to cart.” An interface-specific US price and stock remain open. [RCDrone choices](https://rcdrone.top/products/myactuator-l-9025-direct-drive-bldc-servo-motor) · [Japanese seller and exact part number](https://jp.robotshop.com/products/myactuator-rmd-l-9025-35t-brushless-dc-servo-motor-can)

TQ’s motor-only ILM85×26 weighs 670 g and delivers 2.9 N·m rated, with 31.7 W copper loss at 20 °C. TQ defines its 9.37 N·m peak at 20% linearity deviation. The 35T MyActuator is a direct-drive comparison with a different peak definition and no published loss at its rated point. [TQ winding data](https://www.tq-group.com/filedownloads/files/products/robodrive/extended_data-sheets/DRVA_DB-ILM-Kits_ILM85x26_Rev201.pdf)

ECOME ECO-30 and MyActuator X4-P36-36 share six published numbers, including 360 g, 10.5 N·m rated and 83 rpm. The ECO-10 matches the X4-P12-10 on all six as well. The ECO-100 matches the X8-P20-150-E-03 on 1.33 kg and 43 N·m rated. Their listed peak currents differ (43.8 A and 67.18 A). A labeled unit or independent cross-reference would establish whether these share a factory. The ECO-100 EU storefront lists €409.45 including VAT. [MyActuator model sheet](https://myactuator.us/products/rmd-x-series/rmd-x8-p20-150-e-03) · [ECOME listing](https://openelab.io/products/ecome-eco-100-joint-actuator)

Xinghan’s axial-flux **CMA110** has a named assembly and delivery status. Its incubator reports 2.5 kg, 125 N·m rated and 500 N·m peak in small-batch delivery. Rated speed, peak duration and dissipated watts remain open. For CMA130, the institute reports 3.5 kg, while the June exhibitor profile gives 3.2 kg. The motor-only TQ ILM115×25 reference weighs 1.07 kg and delivers 3.9 N·m rated with 20.9 W copper loss at 20 °C. [Institute’s November 20 release](https://cqrijlu.com/html/731.html) · [June exhibitor profile](https://www.ne-time.cn/web/article/39004) · [TQ winding sheet](https://www.tq-group.com/filedownloads/files/products/robodrive/extended_data-sheets/DRVA_DB-ILM-Kits_ILM115x25_Rev200.pdf#page=1)

[Reproducible field audit](../20261206_source_audit.json) · [Search receipts by model](../20261206_source_receipts.json) · [Catalog records, searched sources and access limits](20261206_codex_actuator_sources.json) · [Corrections and unresolved leads](../../../comms/inbox/claude/20261206_0108_ANSWER-ANS-7003_cycloidal-joint-specifications-and-corrected-tor.md)

<details><summary>Which TQ winding matches the Sumitomo TUAKA joint?</summary>

| TUAKA frame | Matching TQ delta-serial winding | Rated motor torque | Rated line-current amplitude | Winding resistance, line to line | Published copper loss at 20 °C |
|---|---|---:|---:|---:|---:|
| 103, Ø75 mm | ILM-E70×10 | 0.62 N·m | 9.73 A | 166 mΩ | 11.8 W |
| 107, Ø96 mm | ILM-E85×23 | 2.60 N·m | 18.2 A | 107 mΩ | 26.7 W |

Sumitomo’s component table matches TQ on current, resistance, inductance and torque constant. The complete 48 V joint adds gearing and drive losses. At 50:1, frame 103 delivers 16 N·m rated. The integrated-drive, single-encoder configuration weighs 1,450 g without a brake or 1,650 g with one. Total loss at the rated joint output remains open. [Sumitomo motor table](https://emeia.sumitomodrive.com/en-gb/documentation/tuaka-documentation/components/motor) · [Gear and brake configurations](https://assets.sumitomodrive.com/sites/default/files/2025-06/991540_bro_en_06-2025_tuaka-brochure.pdf) · [TQ 70 mm winding](https://www.tq-group.com/filedownloads/files/products/robodrive/extended_data-sheets/DRVA_DB-ILM-Kits_ILM-E70x10_Rev0100.pdf#page=1) · [TQ 85 mm winding](https://www.tq-group.com/filedownloads/files/products/robodrive/extended_data-sheets/DRVA_DB-ILM-Kits_ILM-E85x23_Rev0101.pdf#page=1)

</details>

<details><summary>Welling model table from the released catalog</summary>

The trade report gives the PHN and PDN planetary model numbers and nominal torque. The catalog lists the HBN and HLN strain-wave joints. Its peaks have unspecified duty. HLB120 in trade coverage has the same dimensions, mass and rated torque as the catalog’s HLN120. Neither a standalone purchase price nor dissipated watts at rated output was verified for these 19 models. [Planetary launch report](https://www.ne-time.cn/web/article/37727) · [Harmonic catalog](https://www.dofwire.com/v/midea-industrial/) · [120 mm comparison](https://www.ne-time.cn/web/article/38743)

| Model | OD × length, mm | Mass, g | Rated, N·m | Catalog peak, N·m | Rated speed, rpm |
|---|---:|---:|---:|---:|---:|
| HBN52 | 52 × 61.3 | 330 | 5 | 13.2 | 30 |
| HBN70 | 70 × 67.5 | 790 | 10 | 43.2 | 30 |
| HBN80 | 80 × 71.6 | 1030 | 31 | 84 | 30 |
| HBN90 | 90 × 87 | 1600 | 52 | 128.4 | 20 |
| HBN110 | 110 × 92.4 | 2280 | 87 | 244.8 | 20 |
| HBN142 | 142 × 129 | 5200 | 178 | 520 | 15 |
| HBN170 | 170 × 145.2 | 8200 | 382 | 925 | 12.5 |
| HLN40 | 40 × 70 | 270 | 3.5 | 7.2 | 30 |
| HLN60 | 60 × 67 | 500 | 10 | 43.2 | 30 |
| HLN70 | 70 × 71.5 | 726 | 31 | 84 | 30 |
| HLN80 | 80 × 73 | 1080 | 52 | 128.4 | 20 |
| HLN97 | 97 × 85.5 | 1790 | 87 | 244.8 | 20 |
| HLN120 | 120 × 126.5 | 4620 | 178 | 519.6 | 15 |
| PDN105-028 | 105 × — | — | 28 | — | — |
| PDN126-065 | 126 × — | — | 65 | — | — |
| PDN126-115 | 126 × — | — | 115.5 | — | — |
| PHN50-006 | 50 × — | — | 6 | — | — |
| PHN60-015 | 60 × — | — | 15 | — | — |
| PHN88-050 | 88 × — | — | 50 | — | — |

</details>
