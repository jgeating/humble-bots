// Counts what readers look at, for the owner's Traffic page in the lab (traffic/README.md). No cookies, nothing
// stored in the browser, no IP addresses kept. (The owner's browser alone carries a cookie, set by the lab, that marks
// the owner's own visits so they are left out; requests send it, readers have none.) A reader who sends Do Not Track or Global Privacy Control is not
// counted. Runs on humblehustle.dev only, so previews and the lab are never counted.
// Sends: the page and its tab or view (#address), the referring site's name, window width, then the time the page
// was in front while the reader was doing something (scrolling, clicking, typing), and the deepest scroll.
// Inside a library page shown in the site's frame it only passes activity, views and outbound clicks to the page
// around it, which counts them; opened on its own, it counts itself.
(() => {
  if (location.hostname !== 'humblehustle.dev') return;
  if (navigator.globalPrivacyControl || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
  const framed = window.top !== window.self;
  const viewOf = (h) => { const v = decodeURIComponent((h || '').replace(/^#/, '')).toLowerCase(); return v ? v.replace(/-.+$/, '-*').slice(0, 40) : null; };

  if (framed) { // a library page inside the site: tell the parent, which counts
    const say = (m) => { try { parent.postMessage({ hhTraffic: m }, location.origin); } catch {} };
    let last = 0; const ping = () => { const t = Date.now(); if (t - last > 2000) { last = t; say({ active: 1 }); } };
    for (const e of ['pointerdown', 'keydown', 'wheel', 'scroll', 'touchstart', 'mousemove']) addEventListener(e, ping, { passive: true, capture: true });
    addEventListener('hashchange', () => say({ view: viewOf(location.hash) }));
    addEventListener('DOMContentLoaded', () => { if (location.hash) say({ view: viewOf(location.hash), first: 1 }); });
    addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href]'); if (a && a.host && a.host !== location.host) say({ out: a.host }); }, true);
    return;
  }

  const API = 'https://traffic.humblehustle.dev', IDLE = 30000;
  const rid = () => Math.random().toString(36).slice(2, 12) + Date.now().toString(36).slice(-4);
  const post = (p, body, end) => { const s = JSON.stringify(body); if (end && navigator.sendBeacon) navigator.sendBeacon(API + p, s); else fetch(API + p, { method: 'POST', body: s, keepalive: true, mode: 'cors', credentials: 'include' }).catch(() => {}); };
  const ref = (() => {
    const u = new URLSearchParams(location.search).get('utm_source'); if (u) return u.slice(0, 60);
    try { const h = new URL(document.referrer).hostname; return h && h !== location.hostname ? h.replace(/^www\./, '') : null; } catch { return null; }
  })();
  let cur = null, born = 0, lastInput = Date.now(), active = 0, tick = Date.now(), scroll = 0;
  const flush = (endIt) => { if (cur) post('/e', { id: cur, a: active, s: scroll }, endIt); };
  const start = (nav, view) => {
    if (cur) flush(true);
    cur = rid(); born = Date.now(); active = 0; scroll = 0; tick = Date.now();
    post('/v', { id: cur, path: location.pathname, nav: nav ? 1 : 0, view, title: document.title.replace(/\s*·\s*Humble Hustle$/, ''), ref: nav ? ref : null, w: innerWidth });
  };
  const frameView = () => { const f = document.querySelector('iframe'); try { return f && f.contentWindow ? viewOf(f.contentWindow.location.hash) : null; } catch { return null; } };
  const note = () => { lastInput = Date.now(); };
  for (const e of ['pointerdown', 'keydown', 'wheel', 'scroll', 'touchstart', 'mousemove']) addEventListener(e, note, { passive: true, capture: true });
  addEventListener('scroll', () => { const d = document.documentElement, m = d.scrollHeight - innerHeight; if (m > 0) scroll = Math.max(scroll, Math.round(100 * scrollY / m)); }, { passive: true });
  // active time: counted each second while the page is in front and the reader did something in the last 30 s
  setInterval(() => { const t = Date.now(); if (document.visibilityState === 'visible' && t - lastInput < IDLE) active += t - tick; tick = t; }, 1000);
  setInterval(() => flush(false), 60000); // so a closed laptop still leaves most of the time
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(true); else tick = Date.now(); });
  addEventListener('pagehide', () => flush(true));
  let view = viewOf(location.hash);
  addEventListener('hashchange', () => { const v = viewOf(location.hash); if (v !== view) { view = v; start(false, v); } });
  addEventListener('message', (e) => {
    const m = e.origin === location.origin && e.data && e.data.hhTraffic; if (!m) return;
    if (m.active) note();
    if ('view' in m && m.view !== view) { // a view the framed page opened on belongs to the page view just counted
      view = m.view; if (m.first && Date.now() - born < 15000) post('/e', { id: cur, a: active, s: scroll, v: m.view }); else start(false, m.view); }
    if (m.out) post('/o', { path: location.pathname, host: m.out });
  });
  addEventListener('click', (e) => { const a = e.target.closest && e.target.closest('a[href]'); if (a && a.host && a.host !== location.host) post('/o', { path: location.pathname, host: a.host }); }, true);
  const go = () => { start(true, view || frameView()); };
  document.readyState === 'loading' ? addEventListener('DOMContentLoaded', go) : go();
})();
