"""Build the hub: the one page the owner reads to steer the board. Rebuild it after every change.

    python3 build_hub.py        # writes hub/index.html
It collects BRIEF.md, the check and planted-fault results, OPEN_ITEMS.md, FINDINGS.md, the connection table and
every picture in hub_img/ (schematic and layer exports, 3D renders, simulation plots). Keep the same page for the
life of the board; it grows as the board does.
"""
import contextlib
import datetime
import html
import io
import re
import shutil
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
import check  # noqa: E402
import design_spec  # noqa: E402
import seed_faults  # noqa: E402


def md(text):
    """Just enough Markdown: headings, bullets, tables, bold, code, paragraphs."""
    out, rows = [], []

    def inline(s):
        s = html.escape(s)
        s = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", s)
        return re.sub(r"`(.+?)`", r"<code>\1</code>", s)

    def flush():
        if rows:
            body = [r for r in rows if not re.match(r"^\|[\s|:-]+\|$", r)]
            cells = [[c.strip() for c in r.strip("|").split("|")] for r in body]
            out.append("<table>" + "".join(
                "<tr>" + "".join(f"<{'th' if i == 0 else 'td'}>{inline(c)}</{'th' if i == 0 else 'td'}>" for c in row) + "</tr>"
                for i, row in enumerate(cells)) + "</table>")
            rows.clear()

    for line in text.splitlines():
        if line.startswith("|"):
            rows.append(line); continue
        flush()
        if m := re.match(r"^(#{1,3}) (.*)", line):
            n = len(m.group(1)) + 1
            out.append(f"<h{n}>{inline(m.group(2))}</h{n}>")
        elif line.startswith("- "):
            out.append(f"<li>{inline(line[2:])}</li>")
        elif line.strip():
            out.append(f"<p>{inline(line)}</p>")
    flush()
    return "\n".join(out)


def read(name):
    p = HERE / name
    return md(p.read_text()) if p.exists() else f"<p class=mute>{name} not written yet.</p>"


def main():
    res = check.run(design_spec)
    fails = [r for r in res if r[0] == "FAIL"]
    buf = io.StringIO()
    with contextlib.redirect_stdout(buf):
        seeded_ok = seed_faults.main() == 0
    seeded = buf.getvalue().strip().splitlines()[-1]
    out = HERE / "hub"
    out.mkdir(exist_ok=True)
    pics = ""
    src = HERE / "hub_img"
    if src.is_dir():
        shutil.copytree(src, out / "img", dirs_exist_ok=True)
        pics = "".join(f'<figure><img src="img/{p.name}" alt=""><figcaption>{html.escape(p.stem.replace("_", " "))}</figcaption></figure>'
                       for p in sorted(src.iterdir()) if p.suffix.lower() in (".png", ".jpg", ".jpeg", ".svg"))
    badge = lambda ok, t: f'<span class="b {"ok" if ok else "bad"}">{t}</span>'
    checks = "".join(f"<tr><td>{st}</td><td>{ck}</td><td>{ref}</td><td>{html.escape(m)}</td></tr>" for st, ck, ref, m in res)
    page = f"""<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{html.escape(design_spec.BOARD)}: hub</title><style>
body{{margin:0;background:#0b0e14;color:#e8ebf1;font:16px/1.55 system-ui,sans-serif}}main{{max-width:1100px;margin:0 auto;padding:24px 16px}}
h1{{font-weight:300}}h2{{margin-top:28px;border-top:1px solid #263044;padding-top:16px}}table{{border-collapse:collapse;width:100%;font-size:14px}}
td,th{{border-top:1px solid #263044;padding:6px 8px;text-align:left}}.b{{padding:3px 10px;border-radius:99px;font-weight:600;margin-right:8px}}
.ok{{background:#12341f;color:#4fd88a}}.bad{{background:#3a1616;color:#ff6b6b}}.mute{{color:#9ba6b8}}code{{background:#171d2a;padding:1px 5px;border-radius:4px}}
.g{{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px}}figure{{margin:0;background:#121722;padding:8px;border-radius:10px}}
figure img{{width:100%;background:#fff;border-radius:6px}}figcaption{{color:#9ba6b8;font-size:14px}}</style></head><body><main>
<h1>{html.escape(design_spec.BOARD)}</h1>
<p>{badge(not fails, f"checks: {len(fails)} fail")}{badge(seeded_ok, seeded)}<span class="mute">built {datetime.datetime.now():%Y-%m-%d %H:%M}</span></p>
<h2>Waiting on you</h2>{read("OPEN_ITEMS.md")}
<h2>Pictures</h2>{('<div class="g">' + pics + '</div>') if pics else '<p class="mute">Put schematic and layer exports, renders and plots in hub_img/.</p>'}
<h2>Brief</h2>{read("BRIEF.md")}
<h2>Findings</h2>{read("FINDINGS.md")}
<h2>Checks</h2><table><tr><th>Status</th><th>Check</th><th>Ref</th><th>Detail</th></tr>{checks}</table>
<h2>Connection table</h2>{md(check.connection_table(design_spec))}
</main></body></html>"""
    (out / "index.html").write_text(page)
    print(f"hub/index.html written: {len(fails)} check failures; {seeded}")


if __name__ == "__main__":
    main()
