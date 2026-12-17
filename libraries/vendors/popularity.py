"""Write data/popularity.json: the Tranco rank of each vendor's website (only the vendors' own domains are kept).

Tranco (https://tranco-list.eu) is a public research ranking of the top 1M sites, averaged over 30 days from several
providers. Usage: python3 popularity.py <top-1m.csv> <list id>. Shared hosts (github.io, wixsite...) never count:
a vendor page on them is not the vendor's own popularity.
"""
import csv
import datetime
import json
import sys
from pathlib import Path

import rank

HERE = Path(__file__).resolve().parent
SHARED = {'github.io', 'github.com', 'gitlab.io', 'wixsite.com', 'wordpress.com', 'blogspot.com', 'sites.google.com',
          'google.com', 'notion.site', 'weebly.com', 'squarespace.com', 'shopify.com', 'myshopify.com', 'tindie.com',
          'etsy.com', 'facebook.com', 'linkedin.com', 'youtube.com', 'medium.com', 'amazonaws.com', 'mit.edu',
          'stanford.edu', 'berkeley.edu', 'gitbook.io', 'readthedocs.io', 'netlify.app', 'vercel.app'}
MARKET_OK = {'amazon.com', 'ebay.com', 'aliexpress.com', 'alibaba.com', 'temu.com', 'taobao.com', 'jd.com', '1688.com',
             'tmall.com', 'indiamart.com', 'made-in-china.com', 'newegg.com', 'lazada.com', 'banggood.com'}


def main(path, list_id):
    tr = {}
    for row in csv.reader(open(path)):
        tr[row[1]] = int(row[0])
    V = json.loads((HERE / 'data' / 'vendors.json').read_text())['vendors']
    out = {}
    for v in V:
        d = rank.domain(v.get('website'))
        if not d:
            continue
        labels = d.split('.')
        # the vendor's own registrable domain: walk up from the full host, never onto a shared host
        for i in range(len(labels) - 1):
            c = '.'.join(labels[i:])
            if c in SHARED or any(c.endswith('.' + s) for s in SHARED):
                break
            if c in tr:
                out[d] = tr[c]
                break
    data = {'source': f'Tranco top-1M list {list_id} (https://tranco-list.eu/list/{list_id}/1000000)',
            'built': datetime.date.today().isoformat(), 'note': 'rank of the vendor\'s own domain; lower = more visited',
            'ranks': dict(sorted(out.items(), key=lambda x: x[1]))}
    (HERE / 'data' / 'popularity.json').write_text(json.dumps(data, indent=0) + '\n')
    print(len(out), 'of', len(V), 'vendor sites ranked')


if __name__ == '__main__':
    main(sys.argv[1], sys.argv[2])
