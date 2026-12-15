"""Exact outline (vertices + DXF bulges) of a mickey-mouse barrel from its published dimensions.
Tube OD D, bore N, 4 ears of width C on the diagonals, each ending in a semicircle of diameter C centred on the corner
hole (pitch B, hole d). Valid only where the maker's envelope A equals B + C (that is what fixes the ear shape)."""
import math


def mm_outline(N, D, B, C, dh, A=None):
    """A: published envelope (ears on the diagonals); when A > B + C the cap centre sits e = (A - B - C)/sqrt2 beyond the hole."""
    R, h, r = D / 2, C / 2, B / 2 * math.sqrt(2)
    e = max(0.0, (A - B - C) / math.sqrt(2)) if A else 0.0
    t = math.sqrt(R * R - h * h)          # where the ear sides meet the tube
    phi = math.asin(h / R)
    sweep = math.pi / 2 - 2 * phi           # tube arc between two ears
    outer = []
    for k in range(4):
        a = math.pi / 4 + k * math.pi / 2
        u, n = (math.cos(a), math.sin(a)), (-math.sin(a), math.cos(a))
        P = lambda s, o: [round(s * u[0] + o * n[0], 6), round(s * u[1] + o * n[1], 6)]
        outer.append(P(t, -h))                        # line out along the ear
        outer.append(P(r + e, -h) + [1.0])                # semicircle cap, CCW
        outer.append(P(r + e, h))                         # line back to the tube
        outer.append(P(t, h) + [round(math.tan(sweep / 4), 9)])   # tube arc to the next ear
    holes = [{"circle": [0, 0, N]}] + [{"circle": [round(r * math.cos(math.pi / 4 + k * math.pi / 2), 6),
                                                   round(r * math.sin(math.pi / 4 + k * math.pi / 2), 6), dh]} for k in range(4)]
    return outer, holes
