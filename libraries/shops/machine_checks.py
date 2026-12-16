"""One maker + model, one kind and one price; and every price agrees with its own reason. Used by build_shops.py.

harmonise(ms) -> sets one kind and one price per maker + model (spelling normalised) across all shops, in place
checks(ms)    -> {'hard': [...], 'soft': [...]}: hard faults stop the build, soft ones (a price range that misses every figure in its reason) are listed"""
import re
from collections import Counter, defaultdict

import machines as M

OPTION = re.compile(r'4th|5th|\b[45][- ]?ax|trunnion|rotary|tilting|five[- ]?ax|four[- ]?ax', re.I)
TIER = {'model': 0, 'maker': 1, 'kind': 2, None: 3}
NOTE = ' Shop lists an added 4th/5th axis; price is for the base machine.'


STRIP = re.compile(r'\s(w/|with\b|\+).*$|[\s,-]+(full\s)?([45](th)?[- ]?ax(is)?|five[- ]?ax(is)?|4th)\b.*$', re.I)


def key(m):
    """maker + model spelling for grouping; an option the shop wrote into the model (w/ 4th axis, 5-axis) is dropped."""
    k = M.norm_model(STRIP.sub('', str(m.get('model') or '')))
    return (m['maker'], k) if m.get('maker') and len(k) >= 2 and m.get('kind') != 'accessory' else None


def harmonise(ms):
    groups = defaultdict(list)
    for m in ms:
        if key(m):
            groups[key(m)].append(m)
    changed = 0
    for (mk, _), g in groups.items():
        own = M.kind_of(mk, STRIP.sub('', g[0]['model']), None, None, None, rule_only=True)   # the model name alone
        k = own or Counter(m['kind'] for m in g).most_common(1)[0][0]
        priced = [M.set_price(dict(m), k) for m in g]
        best = min(priced, key=lambda p: TIER[p['price_tier']])
        for m in g:
            before = (m['kind'], m['price_usd_low'], m['price_usd_high'])
            m['kind'] = k
            for f in ('price_usd_low', 'price_usd_high', 'price_basis', 'price_tier', 'price_quality', 'price_why',
                      'price_src', 'price_rule'):
                m[f] = best[f]
            if m['price_why'] and OPTION.search(f"{m.get('model')} {m.get('stated') or ''}") and k in ('vmc', 'hmc', 'drill_tap', 'knee_mill'):
                m['price_why'] += NOTE
            changed += before != (m['kind'], m['price_usd_low'], m['price_usd_high'])
    return changed


def checks(ms):
    hard, soft = [], []
    seen = defaultdict(set)
    for m in ms:
        if key(m):
            seen[key(m)].add((m['kind'], m['price_usd_low'], m['price_usd_high']))
        lo, hi, why = m.get('price_usd_low'), m.get('price_usd_high'), m.get('price_why') or ''
        if lo is None:
            continue
        nr = M.named_range(m.get('model'), why)
        if nr and not (abs(nr[0] - lo) <= 0.02 * nr[0] and abs(nr[1] - hi) <= 0.02 * nr[1]):
            hard.append(f"{m['maker']} {m['model']}: ${lo:,.0f}-{hi:,.0f} but the reason gives this model ${nr[0]:,.0f}-{nr[1]:,.0f}")
        nums = [float(a.replace(',', '')) * {'k': 1e3, 'm': 1e6}.get(u.lower(), 1)
                for a, u in re.findall(r'\$\s?(\d[\d,]*(?:\.\d+)?)\s?([KkMm]?)', why)]
        nums += [x for r in M.why_ranges(why) for x in r]
        if nums and (hi < min(nums) or lo > max(nums)):
            soft.append(f"{m['maker']} {m['model']} ({m['kind']}): ${lo:,.0f}-{hi:,.0f} vs reason figures "
                        f"${min(nums):,.0f}-{max(nums):,.0f}")
        if re.search(r'reasoned|placeholder', why, re.I):
            hard.append(f"{m['maker']} {m['model']}: reason says reasoned or placeholder")
    for k, v in seen.items():
        if len(v) > 1:
            hard.append(f'{k[0]} {k[1]}: {len(v)} kinds or prices {sorted(v, key=str)}')
    return {'hard': hard, 'soft': sorted(set(soft))}
