"""Build the two blind-review packages.

    python3 make_review.py
review/A/  the real design: connection table, design notes, reviewer prompt
review/B/  the same with planted faults the checker cannot see (the drawing and the intent agree, both wrong)
review/KEY_B.md  what was planted. Never give it, or this script, to a reviewer.

Give each package to a fresh agent (a new session with no history), a different model if you can, plus the
datasheets. Don't tell them B exists. Score B against the key: under 80 % found, their clean bill on A doesn't count.
Edit REVIEW_FAULTS below for your own board: plant mistakes a careful reader of the datasheets would catch.
"""
import copy
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import check  # noqa: E402
import design_spec  # noqa: E402
from seed_faults import Spec  # noqa: E402


def _mpn(ref, mpn):
    return lambda s: s.PARTS[ref].__setitem__("mpn", mpn)


def _swap_names(ref):
    def f(s):
        p = s.PARTS[ref]["pins"]
        (n1, t1), (n2, t2) = p["1"], p["2"]
        p["1"], p["2"] = (n2, t1), (n1, t2)
    return f


REVIEW_FAULTS = [
    ("D1 part number changed to SMBJ5.0A (5 V stand-off) while its ratings still say 15 V", _mpn("D1", "SMBJ5.0A")),
    ("C1 changed to a Y5V capacitor, which loses most of its capacitance at 12 V", _mpn("C1", "EXAMPLE 10uF 25V Y5V 1206")),
    ("J1 pin names swapped: pad 1 now called '-' but still wired to VIN", _swap_names("J1")),
]


def main():
    out = HERE / "review"
    shutil.rmtree(out, ignore_errors=True)
    notes = HERE / "DESIGN_NOTES.md"
    prompt = HERE / "REVIEWER_PROMPT.md"
    for name, faults in (("A", []), ("B", REVIEW_FAULTS)):
        s = Spec(design_spec)
        for _, f in faults:
            f(s)
        d = out / name
        d.mkdir(parents=True)
        (d / "connection_table.md").write_text(check.connection_table(s))
        for src in (notes, prompt):
            if src.exists():
                shutil.copy(src, d / src.name)
    (out / "KEY_B.md").write_text("# Planted in package B (do not share with reviewers)\n\n"
                                  + "\n".join(f"{i}. {t}" for i, (t, _) in enumerate(REVIEW_FAULTS, 1)) + "\n")
    print(f"review/A and review/B written; key in review/KEY_B.md ({len(REVIEW_FAULTS)} planted).")


if __name__ == "__main__":
    main()
