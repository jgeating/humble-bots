import math
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[3]))
from knowledge.thermal import fan_series as fs  # noqa: E402
from knowledge.thermal import isolator as iso  # noqa: E402

LINEAR = fs.Fan("linear", ((0.0, 40.0), (30.0, 0.0)), noise=24.0, rpm=4000)


def test_fan_laws():
    for s in (0.4, 0.7, 1.0):
        assert math.isclose(LINEAR.pressure(0, s), 40 * s * s)
        assert abs(LINEAR.pressure(30 * s, s)) < 1e-9
        assert math.isclose(LINEAR.pressure(12 * s, s), 24 * s * s)


def test_operating_point_closed_form():
    # 40 - 40/30 q = k q^2  with k chosen so q = 15 exactly
    k = 20 / 15 ** 2
    q, p = fs.operating_point(LINEAR, 1, 1.0, lambda q: k * q * q, gain=1.0)
    assert math.isclose(q, 15, rel_tol=1e-6) and math.isclose(p, 20, rel_tol=1e-6)


def test_speed_for_inverts_operating_point():
    s = fs.speed_for(LINEAR, 2, 12, 18, gain=0.8)
    q, p = fs.operating_point(LINEAR, 2, s, lambda q: 18 * (q / 12) ** 2, gain=0.8)
    assert math.isclose(q, 12, rel_tol=1e-5) and math.isclose(p, 18, rel_tol=1e-5)


def test_two_ideal_fans_at_shut_off_are_4_5_dB_quieter():
    # at zero flow two ideal fans need 1/sqrt(2) of the speed: -7.5 dB for speed, +3 dB for two sources
    one, two = (fs.speed_for(LINEAR, n, 0.0, 10.0, gain=1.0) for n in (1, 2))
    assert math.isclose(fs.noise(LINEAR, 2, two) - fs.noise(LINEAR, 1, one), 10 * math.log10(2) - 25 * math.log10(2), abs_tol=1e-6)


def test_noctua_own_low_speed_figures():
    # Noctua prints two speeds for the same fan: NF-A6x25 3000 rpm 19.3 dBA, 2100 rpm 12.1; NF-A4x20 5000 / 14.9, 4400 / 12.2
    for rpm, db, rpm2, db2 in ((3000, 19.3, 2100, 12.1), (5000, 14.9, 4400, 12.2)):
        f = fs.Fan("noctua", LINEAR.pq, db, rpm)
        assert abs(fs.noise(f, 1, rpm2 / rpm) - db2) < 0.6


def test_isolator():
    for z in (0.02, 0.1, 0.4):
        assert math.isclose(iso.transmissibility(math.sqrt(2) * 12, 12, z), 1.0, rel_tol=1e-9)   # crossover, any damping
        assert math.isclose(iso.transmissibility(1e-9, 12, z), 1.0, rel_tol=1e-9)
    assert math.isclose(iso.travel_mm(15.76, 1), 1.0, rel_tol=0.01)                                 # 15.8 Hz sags 1 mm
    f = iso.softest_for(3.0, 3.0)
    assert math.isclose(iso.travel_mm(f, 3.0), 3.0, rel_tol=1e-9)
    assert math.isclose(iso.stiffness(0.2, f) * 3.0e-3, 0.2 * 3 * iso.G, rel_tol=1e-9)


def test_pick_fan_orders_by_noise_and_drops_weak_fans():
    from knowledge.thermal import pick_fan
    base = dict(category="axial", size_mm=60, depth_mm=25, voltage_V=48, speed_rpm=4000, airflow_max_m3h=30, pressure_max_Pa=40)
    recs = [dict(base, id="loud", noise_dBA=30), dict(base, id="quiet", noise_dBA=24), dict(base, id="weak", noise_dBA=10, pressure_max_Pa=5),
            dict(base, id="other_volts", noise_dBA=1, voltage_V=12)]
    got = pick_fan.rank(recs, 10, 15, (59, 61), 25, volts=48)
    assert [r["id"] for r in got] == ["quiet", "loud"] and all(r["speed"] <= 1 for r in got)


def test_series_fans_at_equal_loudness():
    # duct loss k q^2 far from free air, so fan pressure is nearly flat: q2/q1 = sqrt(stack) * 2^(-10/50)
    flat = fs.Fan("flat", ((0.0, 40.0), (1000.0, 39.9)), 24.0, 4000)
    duct = lambda q: 0.5 * q * q
    one, _ = fs.operating_point(flat, 1, 1.0, duct, 0.75)
    s2 = 10 ** (-10 * math.log10(2) / 50)
    assert math.isclose(fs.noise(flat, 2, s2), fs.noise(flat, 1, 1.0), abs_tol=1e-9)
    two, _ = fs.operating_point(flat, 2, s2, duct, 0.75)
    assert math.isclose(two / one, math.sqrt(1.75) * 2 ** -0.2, rel_tol=1e-3) and 1.14 < two / one < 1.17
