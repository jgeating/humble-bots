"""Read footprints from a .kicad_pcb: reference, footprint name, placement, side, pads and outline.

Pad coordinates are kept in the footprint's own frame (KiCad writes them unrotated, Y down),
so a caller can rotate them by the placement angle itself.  No KiCad Python API needed.

    fps = kicad_fp.footprints("X.kicad_pcb")      # {ref: Footprint}
"""
import math
import pathlib
import re
from dataclasses import dataclass, field


@dataclass
class Pad:
    num: str
    x: float          # footprint frame, mm, Y down
    y: float
    w: float
    h: float
    rot: float        # pad angle relative to the footprint, degrees
    smd: bool


@dataclass
class Footprint:
    ref: str
    name: str                     # library item name, e.g. "SOT-23"
    x: float                      # board frame, mm, Y down (as in the .kicad_pcb)
    y: float
    rot: float                    # degrees CCW as seen from the top
    side: str                     # "top" | "bottom"
    attr: str
    pads: list = field(default_factory=list)
    outline: dict = field(default_factory=dict)  # {"Fab"|"CrtYd"|"SilkS": [(x0, y0, x1, y1)]}, footprint frame
    props: dict = field(default_factory=dict)

    def pin1(self):
        """The pad named 1 (or A1), else the first pad."""
        for name in ("1", "A1"):
            for p in self.pads:
                if p.num == name:
                    return p
        return self.pads[0] if self.pads else None


def _sexpr_end(s, i):
    """Index just past the parenthesised expression that starts at s[i] == '('."""
    depth, n, quoted = 0, len(s), False
    while i < n:
        c = s[i]
        if quoted:
            if c == "\\":
                i += 1
            elif c == '"':
                quoted = False
        elif c == '"':
            quoted = True
        elif c == "(":
            depth += 1
        elif c == ")":
            depth -= 1
            if depth == 0:
                return i + 1
        i += 1
    raise ValueError("unbalanced s-expression")


def _children(blk, tag):
    """Top-level-in-blk sub-expressions starting with (tag ...)."""
    out, i = [], 1
    while True:
        j = blk.find("(" + tag + " ", i)
        if j < 0:
            j = blk.find("(" + tag + "\n", i)
        if j < 0:
            return out
        k = _sexpr_end(blk, j)
        out.append(blk[j:k])
        i = k


def _at(blk):
    m = re.search(r"\(at ([-\d.e]+) ([-\d.e]+)(?: ([-\d.e]+))?", blk)
    return float(m.group(1)), float(m.group(2)), float(m.group(3) or 0)


def _parse_fp(blk):
    name = re.match(r'\(footprint "([^"]+)"', blk).group(1).split(":")[-1]
    head = blk.split("(fp_", 1)[0].split("(pad ", 1)[0]
    x, y, rot = _at(head[head.find("(at "):])
    layer = re.search(r'\(layer "([FB])\.Cu"\)', head).group(1)
    props = dict(re.findall(r'\(property "([^"]+)" "([^"]*)"', head))
    attr = re.search(r"\(attr ([^)]*)\)", head)
    fp = Footprint(ref=props.get("Reference", "?"), name=name, x=x, y=y, rot=rot % 360,
                   side="top" if layer == "F" else "bottom", attr=attr.group(1) if attr else "", props=props)
    for p in _children(blk, "pad"):
        m = re.match(r'\(pad "([^"]*)" (\w+) (\w+)', p)
        px, py, prot = _at(p)
        size = re.search(r"\(size ([-\d.e]+) ([-\d.e]+)\)", p)
        fp.pads.append(Pad(num=m.group(1), x=px, y=py, w=float(size.group(1)), h=float(size.group(2)),
                           rot=(prot - rot) % 360, smd=m.group(2) == "smd"))
    for ln in _children(blk, "fp_line") + _children(blk, "fp_rect"):
        kind = re.search(r'\(layer "[FB]\.(Fab|CrtYd|SilkS)"\)', ln)
        if not kind:
            continue
        segs = fp.outline.setdefault(kind.group(1), [])
        a = re.search(r"\(start ([-\d.e]+) ([-\d.e]+)\)", ln)
        b = re.search(r"\(end ([-\d.e]+) ([-\d.e]+)\)", ln)
        x0, y0, x1, y1 = float(a.group(1)), float(a.group(2)), float(b.group(1)), float(b.group(2))
        if ln.startswith("(fp_rect"):
            segs += [(x0, y0, x1, y0), (x1, y0, x1, y1), (x1, y1, x0, y1), (x0, y1, x0, y0)]
        else:
            segs.append((x0, y0, x1, y1))
    for c in _children(blk, "fp_circle"):
        kind = re.search(r'\(layer "[FB]\.(Fab|SilkS)"\)', c)
        if kind:
            a = re.search(r"\(center ([-\d.e]+) ([-\d.e]+)\)", c)
            b = re.search(r"\(end ([-\d.e]+) ([-\d.e]+)\)", c)
            cx, cy = float(a.group(1)), float(a.group(2))
            r = math.hypot(float(b.group(1)) - cx, float(b.group(2)) - cy)
            pts = [(cx + r * math.cos(t / 8 * math.pi), cy + r * math.sin(t / 8 * math.pi)) for t in range(17)]
            fp.outline.setdefault(kind.group(1), []).extend((*pts[i], *pts[i + 1]) for i in range(16))
    return fp


def footprints(path):
    s = pathlib.Path(path).read_text()
    out, i = {}, 0
    while True:
        j = s.find("\n\t(footprint ", i)
        if j < 0:
            return out
        k = _sexpr_end(s, j + 2)
        fp = _parse_fp(s[j + 2:k])
        out[fp.ref] = fp
        i = k


def to_board(fp, px, py):
    """Footprint-frame point -> board frame (Y down), honouring rotation and bottom-side mirroring.

    KiCad stores bottom footprints already flipped: pad coordinates in the file are the mirrored
    ones, so the same rotation formula applies on both sides."""
    t = math.radians(fp.rot)
    return fp.x + px * math.cos(t) + py * math.sin(t), fp.y - px * math.sin(t) + py * math.cos(t)
