"""Closed-form checks of section.py (run: python3 -m pytest libraries/extrusions/test_section.py, or plain python3)."""
import math
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import section  # noqa: E402

SRC = {"url": "https://maker.example/profile.dxf"}


def close(a, b, tol=1e-5):
    return abs(a - b) <= tol * max(abs(a), abs(b), 1)


def rounded_square(w, rf):
    """CCW square of side w with fillet radius rf at each corner: bulge tan(90deg / 4) on each corner arc."""
    b, h = math.tan(math.pi / 8), w / 2
    return [[h, -h + rf], [h, h - rf, b], [h - rf, h], [-h + rf, h, b], [-h, h - rf], [-h, -h + rf, b],
            [-h + rf, -h], [h - rf, -h, b]]


def test_hollow_square_with_round_bore_and_corner_holes():
    sq = [[-22.5, -22.5], [22.5, -22.5], [22.5, 22.5], [-22.5, 22.5]]
    s = {"outer": sq, "holes": [{"circle": [0, 0, 32]}] + [{"circle": [x, y, 5.1]} for x in (-16.25, 16.25) for y in (-16.25, 16.25)]}
    p = section.props(s)
    area = 45 ** 2 - math.pi * 32 ** 2 / 4 - 4 * math.pi * 5.1 ** 2 / 4
    ix = 45 ** 4 / 12 - math.pi * 32 ** 4 / 64 - 4 * (math.pi * 5.1 ** 4 / 64 + math.pi * 5.1 ** 2 / 4 * 16.25 ** 2)
    assert close(p["area_mm2"], area) and close(p["Ix_mm4"], ix, 1e-6) and close(p["Wx_mm3"], ix / 22.5, 1e-4)


def test_fillets_are_true_arcs():
    w, rf = 40.0, 4.0
    p = section.props({"outer": rounded_square(w, rf)})
    assert close(p["area_mm2"], w * w - (4 - math.pi) * rf ** 2)
    c = w / 2 - rf
    # strips: central w x (w-2rf), two side strips (w-2rf) x rf at y = +-(c + rf/2), four quarter discs centred at (+-c, +-c)
    ix = w * (w - 2 * rf) ** 3 / 12 + 2 * ((w - 2 * rf) * rf ** 3 / 12 + (w - 2 * rf) * rf * (c + rf / 2) ** 2)
    ybar = 4 * rf / (3 * math.pi)
    iq = math.pi * rf ** 4 / 16 - math.pi * rf ** 2 / 4 * ybar ** 2  # quarter disc about its own centroid
    ix += 4 * (iq + math.pi * rf ** 2 / 4 * (c + ybar) ** 2)
    assert close(p["Ix_mm4"], ix)


def test_svg_draws_arcs_not_chords():
    s = {"outer": rounded_square(40, 4), "basis": "maker_cad", "source": SRC, "by": "gemini", "checked_by": "chatgpt"}
    out = section.svg({}, s)
    assert out.count(" A") == 4 and "maker CAD" in out  # caption: "<w>×<h> mm · maker CAD"


def test_checked_by_second_agent_or_mass():
    s = {"by": "claude", "checked_by": None}
    assert not section.checked(s, 1.00, None)
    assert section.checked(s, 1.00, 1.02) and not section.checked(s, 1.00, 1.05)
    assert section.checked(dict(s, checked_by="gemini"), 1.0, None)
    assert section.gate({"outer_w_mm": 40, "section": {"outer": rounded_square(40, 4), "basis": "traced_drawing",
                                                         "source": SRC, "by": "claude"}})[0] is not None


def test_gate_refuses_anything_not_sourced():
    base = {"outer": rounded_square(40, 4), "basis": "maker_cad", "source": SRC, "by": "gemini", "checked_by": "chatgpt"}
    r = {"outer_w_mm": 40, "section": base}
    assert section.gate(r)[0] is base
    for bad in ({"basis": "idealised"}, {"basis": "traced_image"}, {"source": {}}, {"by": None}):
        assert section.gate({"outer_w_mm": 40, "section": dict(base, **bad)})[0] is None, bad
    assert section.gate({"outer_w_mm": 40.2, "section": base})[0] is None  # extent must match the record
    assert section.gate({"outer_w_mm": 40})[0] is None


if __name__ == "__main__":
    for k, f in list(globals().items()):
        if k.startswith("test_"):
            f()
    print("section tests pass")
