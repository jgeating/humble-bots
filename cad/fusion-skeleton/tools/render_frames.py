"""To-scale picture of a skeleton at the zero pose: joint triads (x red, y green, z blue = joint axis), links as
grey lines between joint origins, actuators as cylinders between their mount and output faces (dark = housing link
counts the mass). Two orthographic views (front: x-z, top: x-y), equal axes, mm.

python3 tools/render_frames.py examples/arm3.yaml docs/frames_arm3.png
"""
from __future__ import annotations

import sys
from pathlib import Path

import matplotlib

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402
import numpy as np  # noqa: E402

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from skeleton import frames as F  # noqa: E402
from skeleton import load  # noqa: E402

RGB = ("#d62728", "#2ca02c", "#1f77b4")
ACT_R = {"ACT50": 29.5, "ACT40": 22.5}   # mm, housing radius for the picture only (illustrative)


def draw(ax, sk, i, j, title):
    g = F.global_frames(sk)
    ax.set_title(title, fontsize=10)
    for jid in sk.chain_order():
        jt = sk.joints[jid]
        p0, p1 = g[jt.parent][:3, 3], g[jid][:3, 3]
        ax.plot([p0[i], p1[i]], [p0[j], p1[j]], color="#999", lw=3, zorder=1)
        if jt.actuator:
            at = sk.actuators[jt.actuator.type]
            TA = g[jt.parent] @ F.actuator_frame_in_link(sk, jid, jt.parent)
            a, b = (TA @ at.frames["mount"].T)[:3, 3], (TA @ at.frames["output"].T)[:3, 3]
            r, z = ACT_R.get(at.id, 20.0), TA[:3, 2]
            n = np.cross(z, [0, 0, 1] if (i, j) == (0, 1) else [0, 1, 0])
            n = n / np.linalg.norm(n) * r if np.linalg.norm(n) > 1e-9 else np.zeros(3)
            poly = np.array([a + n, b + n, b - n, a - n])
            if np.linalg.norm(n) < 1e-9:   # axis normal to the view: a circle
                ax.add_patch(plt.Circle((a[i], a[j]), r, color="#444", alpha=0.35, zorder=2))
            else:
                ax.fill(poly[:, i], poly[:, j], color="#444", alpha=0.35, zorder=2)
            ax.annotate(f"{at.id}\nz {jt.actuator.offset.z:+g}", (b[i], b[j]), fontsize=7, color="#333",
                        xytext=(4, -16), textcoords="offset points")
    for jid in sk.chain_order():
        T = g[jid]
        o = T[:3, 3]
        for k in range(3):
            d = T[:3, k] * (40 if k == 2 else 25)
            ax.annotate("", (o[i] + d[i], o[j] + d[j]), (o[i], o[j]),
                        arrowprops=dict(arrowstyle="-|>", color=RGB[k], lw=1.6), zorder=3)
        ax.annotate(jid, (o[i], o[j]), fontsize=9, weight="bold", xytext=(-14, 6), textcoords="offset points")
    ax.set_aspect("equal")
    ax.grid(alpha=0.3)
    ax.set_xlabel("xyz"[i] + " [mm]")
    ax.set_ylabel("xyz"[j] + " [mm]")
    ax.margins(0.15)


def main(src: str, out: str):
    sk = load(src)
    fig, axs = plt.subplots(2, 1, figsize=(9, 7.2), dpi=150)
    draw(axs[0], sk, 0, 2, "front (x-z), zero pose")
    draw(axs[1], sk, 0, 1, "top (x-y)")
    fig.suptitle(f"{sk.name} skeleton, {sk.status}: joint frames (x red, y green, z blue = axis), actuators grey",
                 fontsize=10)
    fig.tight_layout()
    Path(out).parent.mkdir(parents=True, exist_ok=True)
    fig.savefig(out)
    print(out)


if __name__ == "__main__":
    main(*sys.argv[1:3])
