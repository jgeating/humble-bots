#!/usr/bin/env python3
"""Copy the HA0 arm's picture story from the private repo into this public one, as STORY.md and img/.

The story is written by the arm's project manager in geats (projects/robot-arm/hub/story.json, its hub's
Story tab). The owner released it for the public site on 2026-12-17. Run this from a checkout that has
../geats beside it, then publish with `cd site && npm run release -- pick <commit>`:

    python3 projects/robot-arm/sync_story.py

Public rules applied here: the owner's own words are paraphrased, never quoted (QUOTES below; the run stops
on a quote it has no paraphrase for), and the text is checked for private names before anything is written.
"""
import json, re, shutil, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]
SRC = REPO.parent / 'geats' / 'projects' / 'robot-arm' / 'hub'
# the owner's quoted words in the story -> how the public page says them
QUOTES = {
    'Josh called it "a terrible wart".': 'Josh found it ugly.',
    'Josh: "No extra bearings. We\'re risking it."': 'Josh decided against an extra bearing and accepted the risk.',
    'Josh: "The sharp bend is cringe."': "Josh didn't like the sharp bend.",
    'Josh wants the fans "whisper quiet".': 'Josh wants the fans close to silent.',
}
PRIVATE = re.compile(r'\bA0\b|AFM|ENC0|CYC0|geats|/Users/|P620|lab\.humblehustle|100\.79\.|tailscale', re.I)


def text(p):
    for q, said in QUOTES.items():
        p = p.replace(q, said)
    p = re.sub(r'\{[AJ]:(.*?)\}', r'\1', p)  # who said what is already in each sentence
    if re.search(r'Josh[^.]*"', p):
        sys.exit(f'a quote of the owner with no paraphrase in QUOTES: {p[:120]}')
    return p


def main():
    st = json.loads((SRC / 'story.json').read_text())
    chapters = st['chapters']
    last = max(c['d'] for c in chapters)
    intro = text(st['intro']).replace(', oldest first', '').replace(' New steps are added at the bottom.', '')  # about the hub, not the arm
    out = ['---', f"title: {st['title']}", '---', '',
           f"*{intro} Last step added {last}.*", '']
    img = HERE / 'img'
    if img.exists():
        shutil.rmtree(img)
    img.mkdir()
    n = 0
    for c in chapters:
        if c.get('title'):
            n += 1
            out += [f"## {n}. {c['title']}", '', f"*{c['d']}*", '']
        if c.get('img'):
            name = Path(c['img']).name
            shutil.copy2(SRC / c['img'], img / name)
            cap = text(c.get('cap', ''))
            out += [f"![{cap}](./img/{name})", '', f"*{cap}*" if cap else '', '']
        out += [text(p) + '\n' for p in c.get('text', [])]
    md = '\n'.join(out).replace('\n\n\n', '\n\n')
    if PRIVATE.search(md):
        sys.exit(f'private name in the story: {PRIVATE.search(md).group(0)}')
    (HERE / 'STORY.md').write_text(md)
    print(f'{len(chapters)} steps, {n} chapters, {len(list(img.iterdir()))} pictures, last step {last}')


if __name__ == '__main__':
    main()
