"""How fan noise, flow and pressure really change with speed, fitted over the fan library's own families.

A family = one maker, one series, one frame and depth, 3 or more speeds spanning 1.5x. Rerun after the library grows:
  <venv python> knowledge/thermal/noise_law_fit.py
2026-12-16, 605 families with a clean fit (r > 0.95): noise 60 dB per decade median, 10-90 % range 48 to 69; flow ~ speed^1.02;
pressure ~ speed^1.91.
"""
import collections
import json
from pathlib import Path

import numpy as np

LIB = Path(__file__).resolve().parents[3] / "humble-hustle/libraries/fans/data/fans.json"


def families(records):
    g = collections.defaultdict(set)
    for f in records:
        v = [f.get(k) for k in ("speed_rpm", "noise_dBA", "airflow_max_m3h", "pressure_max_Pa")]
        if f["category"] == "axial" and all(v) and f.get("size_mm") and f.get("depth_mm") and not any("upper_bound" in x for x in f["flags"]):
            g[(f["vendor"], f["family"], f["size_mm"], f["depth_mm"])].add(tuple(v))
    for k, v in g.items():
        a = np.array(sorted(v), float)
        if len(a) >= 3 and a[-1, 0] / a[0, 0] >= 1.5:
            x = np.log10(a[:, 0])
            if np.corrcoef(x, a[:, 1])[0, 1] > 0.95:
                yield k, np.polyfit(x, a[:, 1], 1)[0], np.polyfit(x, np.log10(a[:, 2]), 1)[0], np.polyfit(x, np.log10(a[:, 3]), 1)[0]


if __name__ == "__main__":
    rows = list(families(json.loads(LIB.read_text())["fans"]))
    for name, sel in (("all sizes", rows), ("38 to 70 mm", [r for r in rows if 38 <= r[0][2] <= 70])):
        n, q, p = (np.array([r[i] for r in sel]) for i in (1, 2, 3))
        print(f"{name}: {len(sel)} families, noise {np.median(n):.0f} dB/decade ({np.percentile(n, 10):.0f} to {np.percentile(n, 90):.0f}), "
              f"flow ~ speed^{np.median(q):.2f}, pressure ~ speed^{np.median(p):.2f}")
