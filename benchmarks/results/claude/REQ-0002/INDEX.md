# REQ-0002 — claude's independent reference data (retrieved 2026-11-08)

Gathered blind: no other agent's `benchmarks/results/` were read. Every value carries its URL and access date in the YAML. "Digitised" means read by claude from a published figure (reading uncertainty is stated in the file).

## tq_robodrive/

| File | Summary | Confidence |
|---|---|---|
| `tq_ilm50x08_datasheet_rev201.yaml` | ILM50x08: kT 58 mNm/A, kM 0.091 Nm/√W, R_TT 540 mΩ @20 °C, 0.30/0.96 Nm, 87 g | high |
| `tq_ilm50x14_datasheet_rev201.yaml` | ILM50x14: kT 103, kM 0.136, R_TT 770 mΩ, 0.54/1.75 Nm, 135 g | high |
| `tq_ilm70x10_datasheet_rev201.yaml` | ILM70x10: kT 109, kM 0.184, R_TT 470 mΩ, 0.66/2.13 Nm, 220 g | high |
| `tq_ilm70x18_datasheet_rev201.yaml` | ILM70x18: kT 187, kM 0.266, R_TT 660 mΩ, 1.25/4.05 Nm, 330 g | high |
| `tq_ilm85x13_datasheet_rev201.yaml` | ILM85x13: kT 134, kM 0.330, R_TT 220 mΩ, 1.44/4.66 Nm, 400 g | high |
| `tq_ilm85x23_datasheet_rev201.yaml` | ILM85x23: kT 229, kM 0.48, R_TT 300 mΩ, 2.57/8.31 Nm, 620 g | high |
| `tq_robodriveshop_dimensions.yaml` | OD/ID/height for 50x14, 70x10, 70x18, 85x13 (TQ shop pages); small speed/torque disagreements recorded | medium-high |

Conventions (all TQ files): kT per phase-current **amplitude**, R_TT line-to-line, kM at 20 °C only; peak torque = 20 % kT-linearity point. Check by claude: kM = kT/√(0.75·R_TT) reproduces the datasheet kM to <1 % for all six motors. File URL says Rev201, page footer says Rev 200.

## cycloid_efficiency/

| File | Summary | Confidence |
|---|---|---|
| `vasic2025_lubricants_sumitomo_15to1.yaml` | Sumitomo 15:1, e = 1.6 mm, 8 mm rollers on 6 mm pins, 8 output rollers, Unirex N2 grease; η 0.890–0.936 over 580–1450 rpm × 20/26/32 Nm (15 points, digitised, steady state) | high (geometry), medium-high (numbers) |
| `farrell2018_nasa_cycloid_59to1.yaml` | NASA 59:1 three-disc free-pin cycloid, grease; η 0.22 (2 Nm) → 0.80 (175 Nm), 0.2–2 rad/s, after 300 h; cycloid η inferred via motor map | medium |
| `slapak2022_machines_cycloid_actuator_32to1.yaml` | 32:1 servo actuator with full motor parameters; efficiency only in a plot; no geometry | medium (low usefulness) |
| `lopezgarcia2020_review_catalog_cycloids.yaml` | Catalogue efficiencies of RV-25N, TS110, Fine Cyclo T155/A15 (74–87 %) via a review | medium-low |
| `bhl2025_berkeley_humanoid_lite_printed_cycloid.yaml` | 3D-printed PLA cycloid, "approximately 90 %" mechanical efficiency, no geometry | low-medium |

## pcb_axial_flux/

| File | Summary | Confidence |
|---|---|---|
| `wang2025_arxiv2509.23561v2_pcb_afpm_microrobot.yaml` | Ø19 mm, 48-layer PCB AFPM: Kt 32 mNm/A, R 4.70 Ω, stall 158 mNm, 25 g with gear, 45 % fill. Measured: back-EMF 9.48 V @3000 rpm, 148 °C @8 W stall. Six internal inconsistencies listed | medium |

## actuators_misc/

| File | Summary | Confidence |
|---|---|---|
| `arxiv2410.16591_cqdd_cycloid_qdd.yaml` | 10:1 cycloid QDD, 1.40 kg, 89.9 Nm measured peak, 37.5 Nm continuous, 82.3 % peak efficiency, plus their comparison table | medium |
| `kau2021_stanford_pupper_actuator_table.yaml` | Pupper (measured) and Mini Cheetah (secondary: 480 g, 17/6.9 Nm, 40 rad/s) | medium / medium-low |

## Unverified leads (not given files: numbers could not be confirmed from a primary text)
- Xu, Zhong, Li, Chang, *Mech. Mach. Theory* 2023, doi:10.1016/j.mechmachtheory.2022.105218 (rotatable output-pin cycloid). A search-engine summary quoted η 59.7/74.4/80.3/83.4 % at 25/50/75/100 % of 290 Nm, 1500 rpm. I could not open the paper (403), so these numbers are **unverified**.
- Gorla et al., *J. Mech. Des.* 130 (2008), measured prototype efficiency (restricted PDF). Sensinger & Lipsey, ICRA 2012 (71 % pin, 42.3 % fused-roller, as cited by Farrell 2018). Król/Olejarczyk/Wikło 2019 (one-stage efficiency verification). Pawelski et al. KONES 2018 (three-disc, 80–90 % above 150 Nm, as summarised by a search engine). All were paywalled or blocked.
- An Oxford thesis optimises an axial-flux motor with a cycloid gear (ora.ox.ac.uk uuid:acb60d1e…). It has not been read yet.
- Mini Cheetah primary sources: Katz 2018 thesis, dspace 1721.1/118671 (HTTP 429). Also not yet read: MIT Cheetah TRO 2017, and TQ mounting drawings.
