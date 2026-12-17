"""Rank every axial fan in the library by how loud it is while doing a given job.

  python3 knowledge/thermal/pick_fan.py --flow 6 --pa 25 --frame 60 --depth 25 --series 1 --volts 48

Each fan is slowed until it just gives the flow and pressure (fan laws on the maker's curve, or on a typical curve shape when only
free air and shut-off are printed), then its noise is scaled with fan_series.NOISE_SLOPE. Fans that would need more than rated
speed are dropped. Makers measure noise in open air with nothing near the inlet: compare fans with it, do not promise it.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2]))
from knowledge.thermal import fan_series as fs  # noqa: E402

LIB = Path(__file__).resolve().parents[3] / "humble-hustle/libraries/fans/data/fans.json"
# typical 60 x 25 mm axial curve, as fractions of free air and shut-off (San Ace 9S0612, maker's chart): note the flat stall shelf
SHAPE = ((0, 1), (.125, .84), (.25, .695), (.374, .53), (.5, .4), (.625, .365), (.75, .32), (.875, .2), (1, 0))


def to_fan(r: dict) -> fs.Fan | None:
    q, p, n, s = (r.get(k) for k in ("airflow_max_m3h", "pressure_max_Pa", "noise_dBA", "speed_rpm"))
    if n is None or not s:
        return None
    if r.get("pq_curve"):
        pq = tuple(map(tuple, sorted(r["pq_curve"])))
    elif q and p:
        pq = tuple((a * q, b * p) for a, b in SHAPE)
    else:
        return None
    if len(pq) < 3 or any(b[0] <= a[0] for a, b in zip(pq, pq[1:])):
        return None
    return fs.Fan(r["id"], pq, n, s, r.get("depth_mm") or 0)


def rank(records: list[dict], flow: float, pa: float, frame: tuple[float, float], depth: float, series: int = 1, gain: float = 0.75,
         volts: float | None = None) -> list[dict]:
    out = []
    for r in records:
        if r.get("category") != "axial" or not r.get("size_mm") or not frame[0] <= r["size_mm"] <= frame[1]:
            continue
        if not r.get("depth_mm") or r["depth_mm"] > depth or (volts and r.get("voltage_V") != volts):
            continue
        f = to_fan(r)
        s = f and fs.speed_for(f, series, flow, pa, gain, s_max=1.0)
        if s:
            out.append(dict(noise=fs.noise(f, series, s), speed=s, rpm=s * f.rpm, id=r["id"], volts=r.get("voltage_V"), depth=r["depth_mm"],
                            control=r.get("control"), bearing=r.get("bearing"), curve="maker" if r.get("pq_curve") else "shape"))
    return sorted(out, key=lambda d: d["noise"])


def main() -> None:
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("--flow", type=float, required=True, help="m3/h through the stack"); a.add_argument("--pa", type=float, required=True, help="Pa across the stack")
    a.add_argument("--frame", type=float, required=True, help="frame size, mm"); a.add_argument("--depth", type=float, default=40)
    a.add_argument("--series", type=int, default=1); a.add_argument("--gain", type=float, default=0.75, help="what each extra fan adds, 1 = ideal")
    a.add_argument("--volts", type=float); a.add_argument("--top", type=int, default=15)
    v = a.parse_args()
    rows = rank(json.loads(LIB.read_text())["fans"], v.flow, v.pa, (v.frame - 1, v.frame + 1), v.depth, v.series, v.gain, v.volts)
    print(f"{len(rows)} fans can do {v.flow:g} m3/h at {v.pa:g} Pa, {v.series} in series")
    for r in rows[: v.top]:
        print(f"{r['noise']:5.1f} dBA  {r['rpm']:6.0f} rpm ({r['speed']:.0%})  {r['id']}  {r['volts']:g} V  {r['depth']:g} mm  {r['control'] or '-'}  {r['bearing'] or '-'}  curve: {r['curve']}")


if __name__ == "__main__":
    main()
