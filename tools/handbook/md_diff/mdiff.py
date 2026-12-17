#!/usr/bin/env python3
"""GitHub-style review page for Markdown changes: every file shown whole, changed lines marked.

usage: mdiff.py <repo> <out.html> <title> <path>...   (diffs the working tree against HEAD)
"""
import difflib, html, json, subprocess, sys

repo, out, title, paths = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4:]


def git(*a):
    return subprocess.run(['git', '-C', repo, *a], capture_output=True, text=True, check=True).stdout


def rows_for(path):
    old = git('show', f'HEAD:{path}').splitlines()
    new = open(f'{repo}/{path}').read().splitlines()
    rows, sm = [], difflib.SequenceMatcher(a=old, b=new, autojunk=False)
    for op, i1, i2, j1, j2 in sm.get_opcodes():
        if op == 'equal':
            rows += [['=', i1 + k + 1, j1 + k + 1, old[i1 + k]] for k in range(i2 - i1)]
            continue
        dels = [['-', i1 + k + 1, None, old[i1 + k]] for k in range(i2 - i1)]
        adds = [['+', None, j1 + k + 1, new[j1 + k]] for k in range(j2 - j1)]
        for d, a in zip(dels, adds):  # word-level marks on paired lines, as GitHub does
            d.append(spans(d[3], a[3], 'a')); a.append(spans(d[3], a[3], 'b'))
        rows += dels + adds
    return {'path': path, 'rows': rows, 'new': '\n'.join(new),
            'add': sum(r[0] == '+' for r in rows), 'del': sum(r[0] == '-' for r in rows)}


def spans(a, b, side):
    """character ranges that differ, on side a (old) or b (new)"""
    sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
    return [[i1, i2] if side == 'a' else [j1, j2] for op, i1, i2, j1, j2 in sm.get_opcodes()
            if op != 'equal' and (i2 > i1 if side == 'a' else j2 > j1)]


files = [rows_for(p) for p in paths]
data = json.dumps(files).replace('</', '<\\/')
page = open(__file__.replace('mdiff.py', 'template.html')).read()
open(out, 'w').write(page.replace('__TITLE__', html.escape(title)).replace('__DATA__', data))
print(out, ' '.join(f"{f['path']} +{f['add']} -{f['del']}" for f in files))
