// Traffic for humblehustle.dev, on Cloudflare's free tier (a Worker and a D1 database). No cookies, no stored IP
// addresses: a visitor is a hash of the day's salt, the IP and the browser string, and each day's salt is deleted
// once the day is over. Readers who send Do Not Track or Global Privacy Control are not counted (traffic.js).
//
//   POST traffic.humblehustle.dev/v   a page opened, or a tab/view inside it changed: {id, path, nav, view, title, ref, w}
//   POST traffic.humblehustle.dev/e   active time and scroll depth so far for a view: {id, a, s, v?}; v names the
//                                     view a framed page opened on, if the view had none
//   POST traffic.humblehustle.dev/o   a click on a link that leaves the site: {path, host}
//   GET  lab.humblehustle.dev/api/traffic?days=30   the summary for the lab's Traffic page. That address is behind
//        Cloudflare Access; the Worker also checks Access's signed token, so it answers no one else.
//
//   POST lab.humblehustle.dev/api/traffic/me   marks the signed-in owner's browser (behind Access, like the summary):
//        sets the cookie hh_owner on .humblehustle.dev, and marks today's views from that browser and network as
//        the owner's. Every lab page calls it once a day. Only the owner ever gets a cookie; readers get none.
// The owner's own views are kept, marked owner = 1, and left out of the summary unless asked for (?me=1).
//
// A daily cron deletes old salts and views older than 400 days.

const SITE = 'https://humblehustle.dev';
const BOT = /bot|crawl|spider|slurp|headless|lighthouse|preview|facebookexternalhit|embedly|monitor|uptime|curl|wget|python|go-http|java\//i;
const KEEP_DAYS = 400;
const day = (t = Date.now()) => new Date(t).toISOString().slice(0, 10);
const clip = (s, n) => (typeof s === 'string' ? s.slice(0, n) : null);

export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    try {
      if (url.hostname.startsWith('lab.') && url.pathname === '/api/traffic/me') return await me(req, env);
      if (url.hostname.startsWith('lab.') && url.pathname.startsWith('/api/traffic')) return await summary(req, url, env);
      if (req.method === 'OPTIONS') return cors(new Response(null, { status: 204 }));
      if (req.method !== 'POST') return new Response('Not found', { status: 404 });
      if (req.headers.get('Origin') !== SITE) return cors(new Response(null, { status: 204 }));
      const ua = req.headers.get('User-Agent') || '';
      if (!ua || BOT.test(ua)) return cors(new Response(null, { status: 204 }));
      const text = await req.text();
      if (text.length > 4000) return cors(new Response(null, { status: 413 }));
      let b; try { b = JSON.parse(text); } catch { return cors(new Response(null, { status: 400 })); }
      if (url.pathname === '/v') await view(b, req, ua, env);
      else if (url.pathname === '/e') await end(b, env);
      else if (url.pathname === '/o') await outbound(b, req, ua, env);
      return cors(new Response(null, { status: 204 }));
    } catch (e) {
      console.error(e);
      return cors(new Response(null, { status: 500 }));
    }
  },
  async scheduled(_ev, env) {
    await env.DB.batch([
      env.DB.prepare('DELETE FROM salts WHERE day < ?').bind(day()),
      env.DB.prepare('DELETE FROM owner_days WHERE day < ?').bind(day()),
      env.DB.prepare('DELETE FROM views WHERE ts < ?').bind(Date.now() - KEEP_DAYS * 864e5),
      env.DB.prepare('DELETE FROM outbound WHERE ts < ?').bind(Date.now() - KEEP_DAYS * 864e5),
    ]);
  },
};

const cors = (r) => { r.headers.set('Access-Control-Allow-Origin', SITE); r.headers.set('Access-Control-Allow-Credentials', 'true'); r.headers.set('Vary', 'Origin'); return r; };

// ── the owner ───────────────────────────────────────────────────────────────
const cookie = (req, k) => ((req.headers.get('Cookie') || '').match(new RegExp(`(?:^|;\\s*)${k}=([a-f0-9]{32})`)) || [])[1];
/** 1 if this request is the owner's: the owner cookie, or a browser and network the owner was seen on today. */
async function owner(req, vis, env) {
  const t = cookie(req, 'hh_owner');
  if (t && (await env.DB.prepare('SELECT 1 FROM owner_tokens WHERE token = ?').bind(t).first())) {
    await env.DB.prepare('INSERT OR IGNORE INTO owner_days (day, visitor) VALUES (?, ?)').bind(day(), vis).run();
    return 1;
  }
  return (await env.DB.prepare('SELECT 1 FROM owner_days WHERE day = ? AND visitor = ?').bind(day(), vis).first()) ? 1 : 0;
}
async function me(req, env) {
  if (req.method !== 'POST' || !(await accessOk(req, env))) return new Response('Forbidden', { status: 403 });
  const vis = await visitor(req, req.headers.get('User-Agent') || '', env), d = day();
  let t = cookie(req, 'hh_owner');
  if (!t || !(await env.DB.prepare('SELECT 1 FROM owner_tokens WHERE token = ?').bind(t).first())) {
    t = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join('');
    await env.DB.prepare('INSERT INTO owner_tokens (token, made) VALUES (?, ?)').bind(t, Date.now()).run();
  }
  await env.DB.batch([
    env.DB.prepare('INSERT OR IGNORE INTO owner_days (day, visitor) VALUES (?, ?)').bind(d, vis),
    env.DB.prepare('UPDATE views SET owner = 1 WHERE day = ? AND visitor = ?').bind(d, vis),
    env.DB.prepare('UPDATE outbound SET owner = 1 WHERE day = ? AND visitor = ?').bind(d, vis),
  ]);
  return new Response(null, { status: 204, headers: { 'Cache-Control': 'no-store',
    'Set-Cookie': `hh_owner=${t}; Domain=humblehustle.dev; Path=/; Max-Age=${400 * 86400}; Secure; HttpOnly; SameSite=Lax` } });
}

async function visitor(req, ua, env) {
  const d = day();
  let row = await env.DB.prepare('SELECT salt FROM salts WHERE day = ?').bind(d).first();
  if (!row) {
    const salt = [...crypto.getRandomValues(new Uint8Array(16))].map((x) => x.toString(16).padStart(2, '0')).join('');
    await env.DB.prepare('INSERT OR IGNORE INTO salts (day, salt) VALUES (?, ?)').bind(d, salt).run();
    row = await env.DB.prepare('SELECT salt FROM salts WHERE day = ?').bind(d).first();
  }
  const ip = req.headers.get('CF-Connecting-IP') || '';
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${row.salt}|${ip}|${ua}`));
  return [...new Uint8Array(h)].slice(0, 8).map((x) => x.toString(16).padStart(2, '0')).join('');
}

const browser = (ua) => (/Edg\//.test(ua) ? 'Edge' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'other');
const os = (ua) => (/iPhone|iPad|iPod/.test(ua) ? 'iOS' : /Android/.test(ua) ? 'Android' : /Mac OS X/.test(ua) ? 'macOS' : /Windows/.test(ua) ? 'Windows' : /Linux/.test(ua) ? 'Linux' : 'other');
const device = (w) => (!(w > 0) ? null : w < 600 ? 'phone' : w < 1024 ? 'tablet' : 'desktop');
const okPath = (p) => typeof p === 'string' && p.startsWith('/') && p.length < 200;
const okId = (s) => typeof s === 'string' && /^[a-z0-9]{8,24}$/.test(s);

async function view(b, req, ua, env) {
  if (!okId(b.id) || !okPath(b.path)) return;
  const now = Date.now(), vis = await visitor(req, ua, env);
  await env.DB.prepare(`INSERT OR IGNORE INTO views (id, ts, day, path, nav, view, title, ref, country, device, browser, os, visitor, owner)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`).bind(
    b.id, now, day(now), b.path, b.nav ? 1 : 0, clip(b.view, 40), clip(b.title, 120), clip(b.ref, 80),
    clip(req.cf && req.cf.country, 2), device(+b.w), browser(ua), os(ua), vis, await owner(req, vis, env)).run();
}

async function end(b, env) {
  if (!okId(b.id)) return;
  const a = Math.max(0, Math.min(6 * 3600e3, Math.round(+b.a || 0))), s = Math.max(0, Math.min(100, Math.round(+b.s || 0)));
  await env.DB.prepare('UPDATE views SET active_ms = MAX(active_ms, ?), scroll = MAX(scroll, ?), view = COALESCE(view, ?) WHERE id = ? AND ts > ?')
    .bind(a, s, clip(b.v, 40), b.id, Date.now() - 12 * 3600e3).run();
}

async function outbound(b, req, ua, env) {
  if (!okPath(b.path) || typeof b.host !== 'string' || !/^[a-z0-9.-]{3,80}$/i.test(b.host)) return;
  const now = Date.now(), vis = await visitor(req, ua, env);
  await env.DB.prepare('INSERT INTO outbound (ts, day, path, host, visitor, owner) VALUES (?, ?, ?, ?, ?, ?)')
    .bind(now, day(now), b.path, b.host.toLowerCase(), vis, await owner(req, vis, env)).run();
}

// ── the lab's summary ───────────────────────────────────────────────────────

async function accessOk(req, env) {
  const jwt = req.headers.get('Cf-Access-Jwt-Assertion');
  if (!jwt) return false;
  const [h, p, s] = jwt.split('.');
  if (!s) return false;
  const dec = (x) => JSON.parse(atob(x.replace(/-/g, '+').replace(/_/g, '/')));
  const head = dec(h), body = dec(p);
  if (!(body.aud || []).includes(env.ACCESS_AUD) || body.exp * 1000 < Date.now()) return false;
  const certs = await (await fetch(`https://${env.ACCESS_TEAM}/cdn-cgi/access/certs`, { cf: { cacheTtl: 3600 } })).json();
  const jwk = (certs.keys || []).find((k) => k.kid === head.kid);
  if (!jwk) return false;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const sig = Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
  return crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, sig, new TextEncoder().encode(`${h}.${p}`));
}

async function summary(req, url, env) {
  if (!(await accessOk(req, env))) return new Response('Forbidden', { status: 403 });
  const days = Math.max(1, Math.min(400, +url.searchParams.get('days') || 30));
  const F = url.searchParams.get('me') === '1' ? '' : ' AND owner = 0'; // the owner's own views, left out unless asked for
  const to = Date.now(), from = to - days * 864e5, prevFrom = from - days * 864e5;
  const all = (sql, ...a) => env.DB.prepare(sql).bind(...a).all().then((r) => r.results);
  const one = (sql, ...a) => env.DB.prepare(sql).bind(...a).first();
  const tot = (f, t) => one(`SELECT SUM(nav) AS views, COUNT(DISTINCT visitor || day) AS visitors, SUM(active_ms) AS active_ms,
    SUM(CASE WHEN nav = 1 AND active_ms < 5000 THEN 1 ELSE 0 END) AS quick FROM views WHERE ts >= ? AND ts < ?${F}`, f, t);
  const group = (col, n = 15) => all(`SELECT ${col} AS k, SUM(nav) AS views, COUNT(DISTINCT visitor || day) AS visitors FROM views
    WHERE ts >= ?${F} AND ${col} IS NOT NULL GROUP BY ${col} ORDER BY visitors DESC, views DESC LIMIT ${n}`, from);
  const [mine, now, prev, daily, pages, tabs, refs, countries, devices, browsers, oses, out, live, hours, act] = await Promise.all([
    one('SELECT SUM(nav) AS views, SUM(active_ms) AS active_ms FROM views WHERE ts >= ? AND owner = 1', from),
    tot(from, to), tot(prevFrom, from),
    all(`SELECT day, SUM(nav) AS views, COUNT(DISTINCT visitor) AS visitors, SUM(active_ms) AS active_ms FROM views
      WHERE ts >= ?${F} GROUP BY day ORDER BY day`, from),
    all(`SELECT path, MAX(title) AS title, SUM(nav) AS views, COUNT(DISTINCT visitor || day) AS visitors, SUM(active_ms) AS active_ms,
      AVG(CASE WHEN nav = 1 THEN scroll END) AS scroll FROM views WHERE ts >= ?${F} GROUP BY path ORDER BY active_ms DESC LIMIT 60`, from),
    all(`SELECT path, view, COUNT(*) AS opens, COUNT(DISTINCT visitor || day) AS visitors, SUM(active_ms) AS active_ms FROM views
      WHERE ts >= ?${F} AND view IS NOT NULL GROUP BY path, view ORDER BY active_ms DESC LIMIT 60`, from),
    group('ref'), group('country', 20), group('device', 5), group('browser', 6), group('os', 6),
    all(`SELECT host, COUNT(*) AS clicks, COUNT(DISTINCT visitor || day) AS visitors FROM outbound WHERE ts >= ?${F} GROUP BY host ORDER BY clicks DESC LIMIT 25`, from),
    one(`SELECT COUNT(DISTINCT visitor) AS visitors FROM views WHERE ts >= ?${F}`, to - 30 * 60e3),
    all(`SELECT CAST(strftime('%H', ts / 1000, 'unixepoch') AS INTEGER) AS h, SUM(nav) AS views FROM views WHERE ts >= ?${F} GROUP BY h`, from),
    all(`SELECT active_ms FROM views WHERE ts >= ?${F} AND nav = 1 ORDER BY active_ms LIMIT 20000`, from),
  ]);
  const med = act.length ? act[Math.floor(act.length / 2)].active_ms : 0;
  return new Response(JSON.stringify({ days, from: day(from), to: day(to), now: { ...now, median_active_ms: med }, prev, daily, pages, tabs,
    refs, countries, devices, browsers, oses, outbound: out, live: live.visitors, hours, mine, with_me: !F }), {
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' } });
}
