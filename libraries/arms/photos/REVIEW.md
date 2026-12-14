# Arm photo review

Pictures come only from `fetch_images.py`: the og:image the arm's own source page declares. Nothing is guessed.

After every fetch:
1. Render a contact sheet of new thumbnails (`python3 photos/contact_sheet.py` writes `photos/contact_sheet.html`
   from `explorer/thumbs.json`; open it locally, it is not committed).
2. Reject by eye anything that is not the arm named in the record: a maker logo, a site banner, a different model,
   a person, a gripper alone. Add the image URL (from the sheet's caption) to `rejects.txt` and rerun the fetch.
3. Log the pass below: date, who, shown, rejected.

| Date | Reviewer | Thumbnails | Rejected | Notes |
|---|---|---|---|---|
| 2026-12-13 | claude (claude-opus-5-5), by eye on the contact sheet | 111 | 32 rows (14 image URLs): Scan logo, Delta and Comau banners, an ARX demo photo with a person, the AUBO and KUKA AGILUS family shots, Doosan workspace drawings, a FANUC factory banner, Kawasaki and Kinova default og images, Rainbow logos, a robotscenter banner, the SO-ARM101 parts-kit photo | igus ReBeL KID shows the 6-DOF ReBeL picture (same URL as the 6-DOF row, kept for that row; the KID row's picture is the wrong product). Unitree D1 picture (scan.co.uk) not confirmed as the D1. |
| 2026-12-13 (second pass) | claude (claude-opus-5-5), by eye | 21 new or changed (fetch now tries up to 8 own pages per arm: shop, maker, then every source) | 7 image URLs: OpenELAB logo, WLKATA family scene (Mirobot, MT4), Galaxea R1 Lite torso for the A1X, two shared PiPER X/L images, the 7-DOF WAM with hand for both WAMs, ROBOTIS two-arm OMY kit shot | 85 of 310 arms pictured (was 79). Unitree Z1 Air and Pro share one picture: the two look identical, kept. Realman ECO65-B and -6F have their own pictures |
