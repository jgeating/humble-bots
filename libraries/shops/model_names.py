"""One spelling per maker + model, so a search finds every shop that has it. Used by build_shops.py.

spell_key(model)   -> the model reduced to what identifies it: no brackets, no option words (pallet, twin, w/ ...),
                      upper case letters and digits, '-I' as '-1', Roman numerals after the model number as digits,
                      noise words (Type, Cincom, CNC, Model) dropped
unify(ms)          -> sets one display spelling per (maker, key) across all shops; the shop's own spelling stays in
                      model_stated. Display spellings and series aliases the maker uses are in model_names.json."""
import json, os, re
from collections import Counter, defaultdict

HERE = os.path.dirname(os.path.abspath(__file__))
NAMES = json.load(open(os.path.join(HERE, 'model_names.json')))
ROM = {'I': 1, 'II': 2, 'III': 3, 'IV': 4, 'V': 5, 'VI': 6, 'VII': 7, 'VIII': 8, 'IX': 9, 'X': 10, 'XI': 11, 'XII': 12}
NOISE = {'TYPE', 'CINCOM', 'MODEL', 'CNC', 'SERIES', 'VERTICAL', 'HORIZONTAL'}
OPTION = re.compile(r'\s(w/|with\b|\+).*$|\b(twin|dual|single|triple)\s(pallet|spindle)s?\b|\bpallets?\b', re.I)


ALPHA = re.compile(r'(?:α|\b(?i:alpha)\b|(?<![A-Za-z0-9])a|(?<![A-Za-z0-9])A(?=-))[\s\-.]*(?=[TD][\s\-.]?\d)')


def bare(model):
    """The model as written, without brackets or option words."""
    return re.sub(r'\s+', ' ', OPTION.sub(' ', re.sub(r'\(.*?\)', ' ', str(model or '')))).strip(' ,;-')


def spell_key(model):
    t = ALPHA.sub(' ', bare(model)).replace('α', 'A').upper()
    t = re.sub(r'(?<=-)I(?=[A-Z]?\b)', '1', t)
    out = []
    for w in re.findall(r'[A-Z0-9]+', t):
        if w in NOISE:
            continue
        out.append(str(ROM[w]) if w in ROM and re.search(r'\d', ''.join(out)) else w)
    return ''.join(out)


def plain(model):
    return re.sub(r'[^A-Z0-9()]', '', str(model or '').upper())


def house(mk, model):
    """One style for a whole series: Citizen without the word Cincom and with "Type" before the numeral; Robodrill α-."""
    t = model
    if mk == 'Citizen':
        t = re.sub(r'^Cincom\s+', '', t)
        t = re.sub(r'^([A-Z]\d*-?\d+[A-HJ-UWYZ]?)\s*(?:Type\s*)?(XII|XI|IX|X|VIII|VII|VI|IV|III)$', r'\1 Type \2', t)
    if mk == 'Fanuc':
        t = re.sub(r'(Robodrill )(?:α|[Aa]lpha|a)[\s-]*(?=[TD]\d)', r'\1α-', t)
    return t


def unify(ms):
    """Returns the number of rows whose model spelling changed."""
    groups = defaultdict(list)
    for m in ms:
        if not m.get('maker') or not m.get('model'):
            continue
        k = spell_key(m['model'])
        k = NAMES.get('aliases', {}).get(m['maker'], {}).get(k, k)
        if not re.search(r'\d', k):
            k = 'plain:' + plain(m['model'])      # a name with no model number merges only on spacing and case
        groups[(m['maker'], k)].append(m)
    changed = 0
    for (mk, k), g in groups.items():
        if len({m['model'] for m in g}) == 1:
            continue
        shown = Counter((bare(m['model']) if not k.startswith('plain:') else m['model']) for m in g)
        best = NAMES.get('display', {}).get(mk, {}).get(k) or max(shown, key=lambda s: (shown[s], '-' in s, len(s)))
        if not best:
            continue
        for m in g:
            if m['model'] != best:
                m['model_stated'] = m['model']
                m['model'] = best
                changed += 1
    for m in ms:
        t = house(m.get('maker'), m['model']) if m.get('model') else None
        if t and t != m['model']:
            m['model_stated'] = m.get('model_stated') or m['model']
            m['model'] = t
            changed += 1
    return changed
