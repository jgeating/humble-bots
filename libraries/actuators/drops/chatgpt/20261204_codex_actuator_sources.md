# December 4 actuator comparison

The 24 V MYACTUATOR X4-24 draws **146.4 W** at 12 N·m and 78 rpm. Shaft output is **98.0 W**, leaving **48.4 W** across the drive, motor and transmission. The maker labels the electrical input as output and lists 70% efficiency. Its measured torque, speed and bus current reproduce 67%. A separate 48 V catalog uses the same order code. [Manufacturer measurements](https://cdn.robotshop.com/rbm/acdeb3e1-04dc-4138-8b99-88509ddc4e94/6/69b97027-4cf5-4aec-b2e4-9b43bd17f344/1922ea61_x4-24-%28rmd-x4-p36-24%29-motor-user-manual-v1.2-%28240412%29.pdf) · [24 V seller configuration](https://www.marutsu.co.jp/pc/i/2834711/)

![DC bus input and mechanical output for 17 measured X4-24 load points](../20261204_x4_power.png)

At 600 g, PNDbotics publishes 25 N·m rated output for its PND-50-14A-50-S and UniX publishes 20 N·m for its R60. Both values are catalog ratings. Neither maker supplies a peak duration or winding losses at the rated point.

| Joint | Mass | Rated torque | Published peak or maximum | Single-unit price |
|---|---:|---:|---:|---|
| [UniX R50](https://www.unix-group.ai/cn/product/183/detail/5) | 300 g | 7 N·m | 21 N·m | Open |
| [UniX R60](https://www.unix-group.ai/cn/product/183/detail/5) | 600 g | 20 N·m | 50 N·m | Open |
| [PNDbotics PND-50-14A-50-S](https://wiki.pndbotics.com/products/PND-50-14A-S/) | 600 g | 25 N·m | 60 N·m | Open |
| [Futaba BLA21-12R3-C01](https://d21xsz2za2b5mz.cloudfront.net/3517/4468/0876/250402-01_BLA21-12R3-C01.pdf#page=2) | 67 g | 0.98 N·m | 4.9 N·m | [¥30,980 before tax](https://www.monotaro.com/g/08552059/) |

The replay distinguishes 15 fixed SPINEA masses from 111 configurations whose weight depends on the encoder or brake. Across four makers, 249 catalog rows still lack a single mass but now have a supplier's option weights or a series range indexed by model. [Configuration masses](../20261204_audit.json)

ZHR Motor sells 23 configurations. Sixteen harmonic and six planetary configurations match an existing brand in mass, ratio, rated torque and peak torque. Each seller retains its own record. The manufacturer behind those matches remains open. [Matched models and sources](20261204_codex_actuator_lineage.json)

KingKong's 38 g joint has a 1.5 N·m rated torque and a 6 N·m peak of unspecified duration. MISUMI lists three Nabtesco prices in slots whose displayed reductions differ from the 126:1 order codes. The drop records the pre-tax yen amounts and December 2 exchange rate. All three price defaults need a model-specific quotation. [Model sources and curator actions](20261204_codex_actuator_sources.json)

ROBOTIS lists its MX-28R/T at 72 g and MX-28AR/AT at 77 g. Its MX-64R/T weighs 126 g and MX-64AR/AT weighs 135 g. The published family rows currently say 28 g and 64 g. A third row carries a malformed MX name and repeats the 28 g error. The curator handoff identifies all three. [Manufacturer’s weight table](https://raw.githubusercontent.com/ROBOTIS-GIT/emanual/master/_data/dxl_mx_info.yml)

Eight DYNAMIXEL-Y records label motor phase current as DC bus current. Their manuals leave the RMS or peak convention unspecified, so electrical input power remains unknown at rated torque. For the 80 mm frame, both A-option ratios use a 6,842 N bearing. At the maker’s 7,000-hour reference life and 2,000 rpm motor input, the allowable equivalent load rises from 2,091 N at 51:1 to 2,552 N at 99:1. [Current convention and bearing table](https://docs.robotis.com/docs/dxl/model_reference/y_series/ym080-230-a051-rh/#output-bearing)

[Coverage and source receipts](../20261204_source_receipts.json) · [Published-baseline replay](../20261204_audit.py)
