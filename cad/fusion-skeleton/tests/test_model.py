import pytest

from conftest import EXAMPLE
from skeleton import load, loads
from skeleton.model import SkeletonError

BASE = EXAMPLE.read_text()


def test_example_loads():
    sk = load(EXAMPLE)
    assert sk.root == "L0"
    assert sk.chain_order() == ["J1", "J2", "J3", "J4"]
    assert sk.joints["J3"].actuator.offset.flip is True
    assert sk.joints["J2"].housing_link == "L1"


@pytest.mark.parametrize("old,new,msg", [
    ("length: mm", "length: m", "units are fixed"),
    ("  L4: {name: tool_flange}", "  Link4: {name: tool_flange}", "link id"),
    ("offset: {z: 30, clock: 0}", "offset: {z: 30, x: 5}", "keep the output on the joint axis"),
    ("type: ACT40, offset", "type: RP99, offset", "not in actuators"),
    ("    child: L4\n", "    child: L3\n", "child of two joints"),
    ("origin: {xyz: [300, 0, 0]}", "origin: {xyz: [300, 0]}", "three numbers"),
    ("    limits: {lower: -150, upper: 150, effort: 2, velocity: 180}\n", "", "need lower and upper"),
])
def test_rejects(old, new, msg):
    assert old in BASE
    with pytest.raises(SkeletonError, match=msg):
        loads(BASE.replace(old, new, 1))


def test_all_errors_reported_together():
    bad = BASE.replace("length: mm", "length: in").replace("type: ACT40, offset", "type: NOPE, offset")
    with pytest.raises(SkeletonError) as e:
        loads(bad)
    assert "units" in str(e.value) and "NOPE" in str(e.value)


def test_disconnected_link():
    with pytest.raises(SkeletonError, match="root"):
        loads(BASE.replace("  L4: {name: tool_flange}", "  L4: {name: tool_flange}\n  L9: {name: stray}"))
