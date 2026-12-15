"""Prove the checker works: plant one realistic mistake at a time and confirm check.py catches every one.

    python3 seed_faults.py          # exit 1 if any planted fault slips through
Add a fault here for every check you add to check.py. Ask a different agent to write some of them:
a checker's author only plants the faults they already thought of.
"""
import copy
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import check  # noqa: E402
import design_spec  # noqa: E402


def swap_pins(ref, a="1", b="2"):
    def f(s):
        p = s.PARTS[ref]["pins"]
        (na, ta), (nb, tb) = p[a], p[b]
        p[a], p[b] = (na, tb), (nb, ta)
    return f


def set_rating(ref, key, val):
    return lambda s: s.PARTS[ref]["ratings"].__setitem__(key, val)


FAULTS = [
    ("TVS fitted backwards", swap_pins("D1"), "polarity"),
    ("LED fitted backwards", swap_pins("D2"), "polarity"),
    ("capacitor rated 16 V, below the TVS clamp", set_rating("C1", "V", 16.0), "voltage"),
    ("fuse rated 12 V on a 16 V rail", set_rating("F1", "V", 12.0), "voltage"),
    ("TVS with a 5 V stand-off on a 12 V rail", set_rating("D1", "VRWM", 5.0), "tvs"),
    ("LED resistor 220 ohm", lambda s: s.PARTS["R1"].__setitem__("ohms", 220.0), "led"),
    ("LED resistor bypassed to the supply", lambda s: s.PARTS["R1"]["pins"].__setitem__("2", ("~", "GND")), "led"),
    ("part with no datasheet source", lambda s: s.PARTS["R1"].__setitem__("source", ""), "complete"),
    ("pin on a net with no voltage", lambda s: s.PARTS["C1"]["pins"].__setitem__("1", ("~", "VIN_TYPO")), "complete"),
]


class Spec:  # a mutable copy of design_spec
    def __init__(self, mod):
        for k in ("BOARD", "NETS", "PARTS", "RULES"):
            setattr(self, k, copy.deepcopy(getattr(mod, k)))


def main():
    base = [r for r in check.run(design_spec) if r[0] == "FAIL"]
    if base:
        print("The real design already fails check.py; fix that first:", *base, sep="\n  ")
        return 1
    missed = 0
    for name, mutate, expect in FAULTS:
        s = Spec(design_spec)
        mutate(s)
        try:
            hits = [r for r in check.run(s) if r[0] == "FAIL"]
        except Exception as e:  # a crash is not a catch
            hits = []
            name += f" (checker crashed: {e!r})"
        ok = any(r[1] == expect for r in hits)
        missed += not ok
        print(f"{'CAUGHT' if ok else 'MISSED':6}  {name}" + ("" if ok else f"  (expected a {expect} failure)"))
    print(f"\n{len(FAULTS) - missed} of {len(FAULTS)} planted faults caught.")
    return 1 if missed else 0


if __name__ == "__main__":
    sys.exit(main())
