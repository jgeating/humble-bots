"""Value score: how likely a shop is to quote competitively with decent lead time and quality (owner 2026-12-16).

A first pass with untested weights (VALUE.md). It puts small machining job shops that should quote low near the
top; online networks and platforms get no value score. Every point carries a reason in value_why.

Signals (points):
  base                                   50
  certifications   AS9100 / ITAR / ISO 13485 / NADCAP / CMMC: quality overhead on every quote, -6 each, at most -18;
                   ISO 9001 only, or none, with a solid machine list (8+ machines): +8
  machine mix      share of machines from workhorse makers (Haas, Fadal, Hurco, Doosan, Brother, Robodrill...)
                   vs premium (DMG Mori, Makino, Hermle, Matsuura, Swiss lathes...): +12 all workhorse ... -12 all premium; a workhorse
                   maker's 5-axis or mill-turn counts as mid-range;
                   median list price per machine (machines.py prices) under $120k +4, over $400k -6
  automation       pallet pools, robot or bar loaders, FMS, lights-out running stated: +8 (+4 for one weak hint)
  industries       each of aerospace, defense, space, semiconductor, medical marketed: -4, at most -14;
                   automotive or consumer marketed by a shop that machines (not only moulds): +3
  size             10-100 staff +4; over 250 staff -4 (bigger overhead per quote)
  machining focus  no CNC milling or turning: -5 (value here means machined parts)
"""
import re
import statistics

WORKHORSE = {'haas', 'fadal', 'hurco', 'doosan', 'dn solutions', 'hyundai wia', 'brother', 'fanuc', 'yama seiki',
             'milltronics', 'fryer', 'kent', 'johnford', 'ycm', 'tormach', 'bridgeport', 'prototrak', 'southwestern industries',
             'femco', 'leadwell', 'mighty viper', 'feeler', 'victor', 'hwacheon', 'smart', 'sharp', 'acer', 'clausing',
             'hardinge', 'mori seiki', 'okuma', 'mazak', 'kitamura', 'romi', 'samsung', 'hanwha'}
PREMIUM = {'dmg mori', 'dmg', 'dmu', 'deckel maho', 'makino', 'hermle', 'gf machining solutions', 'mikron',
           'gf agiecharmilles', 'matsuura', 'yasda', 'kern', 'chiron', 'grob', 'willemin-macodel', 'tornos', 'index',
           'traub', 'citizen', 'star', 'tsugami', 'nomura', 'escomatic', 'studer', 'kellenberger', 'mitsui seiki',
           'heller', 'niigata', 'toshiba machine', 'sodick', 'nakamura-tome', 'integrex', 'variaxis'}
# middle makers (Mazak, Okuma, Kitamura, Mori Seiki, Hardinge) sit in WORKHORSE only for their standard VMCs/lathes:
MID = {'mazak', 'okuma', 'kitamura', 'mori seiki', 'hardinge'}
PREMIUM_MODEL = re.compile(r'integrex|variaxis|multus|mu-\d|nmv|dmu|dmc|nt\d{4}|palletech|mpp|umc-1250|a\d{2}nx', re.I)
AUTO = re.compile(r'pallet ?(pool|changer|system|tech)|palletech|\bapc\b|\bmpp\b|\bfms\b|robot(ic)? (load|cell|tend)|'
                  r'cobot|bar ?(feed|load)|lights?[- ]out|unattended|24/7|automation cell|erowa|system 3r', re.I)
HIGH_IND = {'aerospace', 'defense', 'space', 'semiconductor', 'medical'}
HEAVY_CERT = ('AS9100', 'ITAR', 'ISO 13485', 'NADCAP', 'CMMC', 'AS9120')
MACHINING = {'cnc_mill_3ax', 'cnc_mill_4ax', 'cnc_mill_5ax', 'cnc_turn', 'mill_turn', 'swiss', 'cnc_router'}


def tier(m):
    mk = (m.get('maker') or m.get('make') or '').lower()
    if m.get('type') == 'swiss' or PREMIUM_MODEL.search(m.get('model') or ''):
        return 'premium'
    if any(mk.startswith(p) for p in PREMIUM):
        return 'premium'
    if m.get('type') in ('cnc_mill_5ax', 'mill_turn'):
        return 'mid'      # 5-axis or mill-turn not from a premium maker, maker named or not: mid-range
    if any(mk.startswith(w) for w in WORKHORSE):
        # a workhorse maker's 5-axis or mill-turn costs more than its 3-axis mills: mid-range, neither side
        return 'mid' if m.get('type') in ('cnc_mill_5ax', 'mill_turn') else 'workhorse'
    return None


def score(r):
    if r['kind'] in ('network', 'digital_factory', 'captive_proto', 'not_shop', 'closed', 'lead', 'finisher'):
        return None, []
    why = []

    def add(n, t):
        if n:
            why.append(f'{round(n):+d} {t}')
        return n
    s = 50
    certs = ' '.join(r.get('certs') or []).upper()
    heavy = [c for c in HEAVY_CERT if c in certs]
    ms = [m for m in r.get('machines') or [] if m.get('type') in MACHINING]
    n_m = sum(m.get('count') or 1 for m in ms)
    if heavy:
        s += add(-min(18, 6 * len(heavy)), f'{", ".join(heavy)}: quality paperwork priced into every quote')
    elif n_m >= 8:
        s += add(8, ('ISO 9001 only' if 'ISO 9001' in certs else 'no heavy certifications') + f' with {n_m} CNC machines')
    tiers = [(tier(m), m.get('count') or 1) for m in ms]
    known = [(t, c) for t, c in tiers if t]
    if sum(c for _, c in known) >= 3:
        tot = sum(c for _, c in known)
        wk = sum(c for t, c in known if t == 'workhorse') / tot
        pr = sum(c for t, c in known if t == 'premium') / tot
        s += add(12 * (wk - pr), f'machines {round(100 * wk)}% workhorse 3-axis mills and lathes (Haas class), {round(100 * pr)}% premium (DMG Mori, Makino, Swiss lathes)')
    prices = [(m.get('price_usd_low') + m.get('price_usd_high')) / 2 for m in ms
              if m.get('price_usd_low') and m.get('price_usd_high')]
    if len(prices) >= 3:
        med = statistics.median(prices)
        if med < 120_000:
            s += add(4, f'median machine about ${med / 1000:.0f}k new: low hourly rate')
        elif med > 400_000:
            s += add(-6, f'median machine about ${med / 1000:.0f}k new: high hourly rate')
    text = ' '.join([r.get('blurb') or '', r.get('notes') or ''] + [f"{m.get('make') or ''} {m.get('model') or ''} {m.get('stated') or ''}"
                                                                    for m in r.get('machines') or []])
    hits = {m.group(0).lower() for m in AUTO.finditer(text)}
    if len(hits) >= 2 or any(h in ('lights out', 'lights-out', 'unattended') for h in hits):
        s += add(8, f'automation: {", ".join(sorted(hits))[:80]}')
    elif hits:
        s += add(4, f'some automation ({next(iter(hits))})')
    ind = set(r.get('industries') or [])
    hi = sorted(ind & HIGH_IND)
    if hi:
        s += add(-min(14, 4 * len(hi)), f'markets to {", ".join(hi)}: priced for those buyers')
    if ind & {'automotive', 'consumer'} and set(r['processes']) & MACHINING:
        s += add(3, 'markets to automotive or consumer work it machines')
    try:
        emp = int(re.sub(r'[^0-9].*', '', str(r.get('employees') or '').replace(',', '')) or 0)
    except ValueError:
        emp = 0
    if 10 <= emp <= 100:
        s += add(4, f'{emp} staff: small shop')
    elif emp > 250:
        s += add(-4, f'{emp} staff: large overhead')
    if not set(r['processes']) & MACHINING:
        s += add(-5, 'no CNC milling or turning: value is judged on machined parts first')
    return max(0, min(100, round(s))), why
