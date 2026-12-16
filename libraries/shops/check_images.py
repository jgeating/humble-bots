"""Check that every machine photo the catalog links still loads (HEAD, then a 1-byte GET when HEAD is refused).

Writes data/image_check.json {url: {"status": int|null, "type": content-type, "checked": date}}; catalog.py keeps an
image only when its check says 200 and an image content type. Nothing is downloaded beyond headers. One request per
host per second. Usage: python3 check_images.py [--all]   (default: only URLs not checked in the last 30 days)
"""
import datetime
import json
import os
import sys
import time
import urllib.error
import urllib.request
from urllib.parse import urlparse

HERE = os.path.dirname(os.path.abspath(__file__))
UA = 'Mozilla/5.0 (compatible; humble-hustle-library-check)'


def probe(url):
    for method, extra in (('HEAD', {}), ('GET', {'Range': 'bytes=0-0'})):
        try:
            req = urllib.request.Request(url, method=method, headers={'User-Agent': UA, **extra})
            with urllib.request.urlopen(req, timeout=20) as r:
                return 200 if r.status in (200, 206) else r.status, r.headers.get('Content-Type', '')
        except urllib.error.HTTPError as e:
            if method == 'GET' or e.code not in (403, 405, 501):
                return e.code, ''
        except Exception:
            if method == 'GET':
                return None, ''
    return None, ''


def main(force):
    import glob
    urls = set()
    for p in glob.glob(os.path.join(HERE, 'drops', '*', '*models-*.json')):
        for m in json.load(open(p)).get('models') or []:
            if m.get('image'):
                urls.add(m['image'])
    path = os.path.join(HERE, 'data', 'image_check.json')
    done = json.load(open(path)) if os.path.exists(path) else {}
    today = datetime.date.today()
    last = {}
    for u in sorted(urls):
        old = done.get(u)
        if old and not force and (today - datetime.date.fromisoformat(old['checked'])).days < 30:
            continue
        h = urlparse(u).netloc
        if time.time() - last.get(h, 0) < 1:
            time.sleep(1)
        st, ty = probe(u)
        last[h] = time.time()
        done[u] = {'status': st, 'type': ty.split(';')[0], 'checked': today.isoformat()}
    json.dump(dict(sorted(done.items())), open(path, 'w'), indent=0)
    ok = sum(1 for u in urls if done[u]['status'] == 200 and done[u]['type'].startswith('image/'))
    print(f'{ok} of {len(urls)} images load')


if __name__ == '__main__':
    main('--all' in sys.argv)
