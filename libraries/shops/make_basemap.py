"""Build data/basemap.json (Greater Boston town lines + state outlines) from US Census
cartographic boundary shapefiles (cb_2023 *_cousub_500k for MA 25, NH 33, RI 44; us_state_500k).
Public domain. Usage: python3 make_basemap.py <dir with unzipped shapefiles>
Projection: local equirectangular in km about Boston (42.3601, -71.0589); x east, y south."""
import json, math, struct, sys, glob, os
LAT0, LON0 = 42.3601, -71.0589
KX, KY = 111.32 * math.cos(math.radians(LAT0)), 110.57
BOX = (-72.6, 41.25, -69.85, 43.45)   # lon/lat window drawn
def proj(lon, lat): return ((lon - LON0) * KX, (LAT0 - lat) * KY)

def read_dbf(p):
    b = open(p, 'rb').read(); n, hl, rl = struct.unpack('<xxxxIHH', b[:12])
    f = []; o = 32
    while b[o] != 0x0D:
        name = b[o:o+11].split(b'\0')[0].decode(); ln = b[o+16]; f.append((name, ln)); o += 32
    rows = []; o = hl
    for _ in range(n):
        r = {}; q = o + 1
        for name, ln in f: r[name] = b[q:q+ln].decode('latin1').strip(); q += ln
        rows.append(r); o += rl
    return rows

def read_shp(p):
    b = open(p, 'rb').read(); o = 100; out = []
    while o < len(b):
        _, ln = struct.unpack('>ii', b[o:o+8]); c = b[o+8:o+8+ln*2]; o += 8 + ln*2
        st = struct.unpack('<i', c[:4])[0]
        if st != 5: out.append([]); continue
        np_, npt = struct.unpack('<ii', c[36:44]); parts = struct.unpack(f'<{np_}i', c[44:44+4*np_])
        pts = struct.unpack(f'<{2*npt}d', c[44+4*np_:44+4*np_+16*npt])
        xy = [(pts[2*i], pts[2*i+1]) for i in range(npt)]
        rings = [xy[parts[i]:(parts[i+1] if i+1 < np_ else npt)] for i in range(np_)]
        out.append(rings)
    return out

def dp(pts, eps):
    if len(pts) < 3: return pts
    keep = [0, len(pts)-1]; st = [(0, len(pts)-1)]
    while st:
        a, z = st.pop(); ax, ay = pts[a]; zx, zy = pts[z]; dx, dy = zx-ax, zy-ay; L = math.hypot(dx, dy) or 1e-9
        best, bi = 0, None
        for i in range(a+1, z):
            d = abs(dy*(pts[i][0]-ax) - dx*(pts[i][1]-ay)) / L
            if d > best: best, bi = d, i
        if best > eps: keep.append(bi); st += [(a, bi), (bi, z)]
    return [pts[i] for i in sorted(keep)]

def path(rings, eps):
    s = []
    for r in rings:
        if not any(BOX[0] <= x <= BOX[2] and BOX[1] <= y <= BOX[3] for x, y in r): continue
        q = [proj(x, y) for x, y in r]
        if len(q) > 3 and q[0] == q[-1]: q = q[:-1]
        h = len(q) // 2
        p = dp(q[:h+1], eps)[:-1] + dp(q[h:] + q[:1], eps)[:-1]
        if len(p) < 3: continue
        s.append('M' + 'L'.join(f'{x:.1f},{y:.1f}' for x, y in p) + 'Z')
    return ''.join(s)

def centroid(rings):
    r = max(rings, key=len); a = cx = cy = 0
    for (x1, y1), (x2, y2) in zip(r, r[1:] + r[:1]):
        c = x1*y2 - x2*y1; a += c; cx += (x1+x2)*c; cy += (y1+y2)*c
    if not a: return r[0]
    return cx/(3*a), cy/(3*a)

def main(d):
    towns = []
    for st, ab in (('25', 'MA'), ('33', 'NH'), ('44', 'RI')):
        base = glob.glob(os.path.join(d, f'**/cb_2023_{st}_cousub_500k'), recursive=True)
        base = glob.glob(os.path.join(d, f'**/cb_2023_{st}_cousub_500k.shp'), recursive=True)[0][:-4]
        for rec, rings in zip(read_dbf(base + '.dbf'), read_shp(base + '.shp')):
            if not rings: continue
            lon, lat = centroid(rings)
            if not (BOX[0] <= lon <= BOX[2] and BOX[1] <= lat <= BOX[3]): continue
            pth = path(rings, 0.12)
            if not pth: continue
            x, y = proj(lon, lat)
            towns.append({'n': rec['NAME'], 's': ab, 'lat': round(lat, 4), 'lon': round(lon, 4),
                          'x': round(x, 1), 'y': round(y, 1), 'pop': None, 'd': pth})
    base = glob.glob(os.path.join(d, '**/cb_2023_us_state_500k.shp'), recursive=True)[0][:-4]
    states = []
    for rec, rings in zip(read_dbf(base + '.dbf'), read_shp(base + '.shp')):
        if rec['STUSPS'] not in ('MA', 'NH', 'RI', 'CT', 'ME', 'VT', 'NY'): continue
        pth = path(rings, 0.08)
        if pth: states.append({'s': rec['STUSPS'], 'd': pth})
    x0, y0 = proj(BOX[0], BOX[3]); x1, y1 = proj(BOX[2], BOX[1])
    out = {'source': 'US Census Bureau cartographic boundary files 2023, 1:500k (county subdivisions MA/NH/RI, states); public domain',
           'projection': {'kind': 'local equirectangular, km', 'lat0': LAT0, 'lon0': LON0, 'kx': round(KX, 4), 'ky': KY,
                          'note': 'x = (lon - lon0) * kx, y = (lat0 - lat) * ky'},
           'view': [round(x0, 1), round(y0, 1), round(x1 - x0, 1), round(y1 - y0, 1)],
           'states': states, 'towns': towns}
    p = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'data', 'basemap.json')
    json.dump(out, open(p, 'w'), separators=(',', ':'))
    print(len(towns), 'towns', len(states), 'states', os.path.getsize(p), 'bytes')

if __name__ == '__main__': main(sys.argv[1])
