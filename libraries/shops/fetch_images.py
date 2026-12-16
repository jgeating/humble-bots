"""Machine pictures for the Manufacturing page: one small WebP per unique maker photo, served from the site itself.

    <cad venv>/bin/python3 shops/fetch_images.py --raw <scratch dir>   # writes img/<sha16>.webp and data/thumbs.json

Pictures come only from the catalog (data/models.json `image`: the maker's own product photo, named by a research
drop and seen to load by check_images.py). Each is downloaded once into --raw (scratch, untrusted data), shrunk to
160 x 140 px on white and saved as img/<sha16>.webp, named by the hash of its content, so a picture shared by several
models is one file. data/thumbs.json = {"by_key": {"<maker> <model>": sha16}}. The page never loads a picture from
another host.

Network: one request per second per host, robots.txt respected, a host stops at its first 403 or 429.
Needs requests + Pillow (the shared CAD venv).
"""
import argparse
import hashlib
import io
import json
import time
from pathlib import Path
from urllib.parse import urlparse
from urllib.robotparser import RobotFileParser

import requests
from PIL import Image

HERE = Path(__file__).resolve().parent
UA = {'User-Agent': 'Mozilla/5.0 (compatible; humble-hustle-library)'}
W, H, Q, GAP = 160, 140, 70, 1.05


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--raw', required=True)
    a = ap.parse_args()
    raw = Path(a.raw)
    raw.mkdir(parents=True, exist_ok=True)
    (HERE / 'img').mkdir(exist_ok=True)
    models = json.loads((HERE / 'data' / 'models.json').read_text())['models']
    url_keys = {}
    for m in models:
        if m.get('image'):
            url_keys.setdefault(m['image'], []).append(m['key'])
    robots, last, blocked, by_key, done = {}, {}, {}, {}, 0
    for url, keys in sorted(url_keys.items()):
        host = urlparse(url).netloc
        if host in blocked:
            continue
        if host not in robots:
            rp = RobotFileParser()
            try:
                r = requests.get(f'{urlparse(url).scheme}://{host}/robots.txt', headers=UA, timeout=12)
                rp.parse(r.text.splitlines() if r.status_code == 200 else [])
            except requests.RequestException:
                rp.parse([])
            robots[host] = rp
        if not robots[host].can_fetch(UA['User-Agent'], url):
            continue
        cache = raw / hashlib.sha256(url.encode()).hexdigest()[:24]
        if not cache.exists():
            dt = time.monotonic() - last.get(host, 0)
            if dt < GAP:
                time.sleep(GAP - dt)
            last[host] = time.monotonic()
            try:
                r = requests.get(url, headers=UA, timeout=25)
            except requests.RequestException:
                continue
            if r.status_code in (403, 429):
                blocked[host] = r.status_code
                continue
            if r.status_code != 200 or not r.headers.get('Content-Type', '').startswith('image/'):
                continue
            cache.write_bytes(r.content)
        try:
            im = Image.open(io.BytesIO(cache.read_bytes()))
            im.load()
            if min(im.size) < 80:
                continue
            im = im.convert('RGBA')
            im.thumbnail((W, H), Image.LANCZOS)
            bg = Image.new('RGBA', im.size, (255, 255, 255, 255))
            bg.alpha_composite(im)
            buf = io.BytesIO()
            bg.convert('RGB').save(buf, 'WEBP', quality=Q, method=6)
        except Exception:
            continue
        sha = hashlib.sha256(buf.getvalue()).hexdigest()[:16]
        dest = HERE / 'img' / f'{sha}.webp'
        if not dest.exists():
            dest.write_bytes(buf.getvalue())
        for k in keys:
            by_key[k] = sha
        done += 1
    (HERE / 'data' / 'thumbs.json').write_text(json.dumps({'by_key': dict(sorted(by_key.items()))}, separators=(',', ':')) + '\n')
    print(f'{done} pictures for {len(by_key)} models; hosts stopped: {blocked or "none"}')


if __name__ == '__main__':
    main()
