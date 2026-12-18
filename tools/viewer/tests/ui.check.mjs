// The UI check: the viewer in real Chrome (headless, the installed one, through playwright-core), in the places it is
// used, at the sizes it is used. Run before every release of the viewer:   npm run check
//   standalone   index.html, 1280 x 800 and 2560 x 1300 (the owner's screen)
//   framed       inside two frames from another origin, under a page whose own <header> is sticky and on top
//                and whose script adds a button to the first <header> it finds (as the lab's does)
// Sketch mode is checked with the sketches server out of reach (Chrome may block a site from 127.0.0.1): it must still
// open, show every tool on top of everything, fit the picture, and keep the ink (in the browser).
// Why: on 2026-12-18 sketch mode opened with its toolbar hidden, the picture tiny in a corner, two Reset view buttons,
// and nothing saved on the lab, while every check run from 127.0.0.1 passed. These are those cases.
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.cvz': 'application/octet-stream', '.json': 'application/json', '.png': 'image/png' };
const DEAD = 'http://127.0.0.1:9';                     // nothing listens here: the sketches server "out of reach"

// one server, two origins (127.0.0.1 and localhost), plus the framing pages
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://x');
  if (u.pathname === '/frame-outer.html' || u.pathname === '/frame-inner.html') {
    const inner = u.pathname === '/frame-inner.html', port = server.address().port;
    const src = inner ? `http://127.0.0.1:${port}/index.html?src=examples/joint.cvz&ui=full&sketchpad=${DEAD}` : `http://localhost:${port}/frame-inner.html`;
    res.writeHead(200, { 'Content-Type': 'text/html' });
    return res.end(`<!doctype html><html><head><style>html,body{margin:0;height:100%}header{position:sticky;top:0;z-index:999999;background:#222;color:#fff;height:44px}
      iframe{display:block;width:100%;height:calc(100% - 44px);border:0}</style></head><body><header><b>${inner ? 'hub' : 'lab'}</b></header>
      <iframe allow="local-network-access; clipboard-write" src="${src}"></iframe>
      <script>document.addEventListener('DOMContentLoaded',()=>{const h=document.querySelector('header');const b=document.createElement('button');b.className='hb-reset';b.textContent='Reset view';h.append(b)})</script></body></html>`);
  }
  const f = normalize(join(ROOT, decodeURIComponent(u.pathname === '/' ? '/index.html' : u.pathname)));
  if (!f.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  try { const b = await readFile(f); res.writeHead(200, { 'Content-Type': TYPES[extname(f)] || 'application/octet-stream' }); res.end(b); }
  catch { res.writeHead(404); res.end(); }
});
await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
const PORT = server.address().port;

const fails = [];
const check = (ok, what) => { console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`); if (!ok) fails.push(what); };
const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function viewerIn(page, framed) {
  if (!framed) return page;
  const outer = page.frameLocator('iframe'), inner = outer.frameLocator('iframe');
  await inner.locator('.cv').waitFor({ timeout: 20000 });
  return page.frames().find((f) => f.url().includes('index.html?src='));
}

async function run(name, size, url, framed) {
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 1 });
  const page = await ctx.newPage(), errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  await page.goto(url);
  const f = await viewerIn(page, framed);
  await f.waitForFunction(() => window.cadview?.viewer?.model, null, { timeout: 20000 });
  const tag = `${name} ${size.width}x${size.height}:`;

  // the top row is not a <header> (pages add their own buttons to the first one) and there is one Reset view at most
  check(await f.evaluate(() => !document.querySelector('.cv header, header.cv-head')), `${tag} viewer top row is not a <header>`);
  check(await f.evaluate(() => document.querySelectorAll('.hb-reset').length === 0), `${tag} no page-added Reset view inside the viewer`);

  // view cube: Front looks along +y; upside down turns the view over
  const front = f.locator('.cv-cube-face').first().locator('.cv-cube-cell.mid');
  await front.click(); await f.waitForTimeout(450);
  const back = await f.evaluate(() => { const v = window.cadview.viewer, z = new v.THREE.Vector3(0, 0, 1).applyQuaternion(v.cam.q); return z.toArray(); });
  check(Math.abs(back[1] + 1) < 0.02, `${tag} view cube Front looks from -y (back = ${back.map((x) => x.toFixed(2))})`);
  await f.locator('.cv-flip').click(); await f.waitForTimeout(150);
  check(await f.locator('.cv-flip').getAttribute('aria-pressed') === 'true', `${tag} upside down pressed after a click`);
  await f.locator('.cv-flip').click();

  // hide a part, undo brings it back
  const n0 = await f.evaluate(() => window.cadview.viewer.items.filter((i) => i.on).length);
  await f.locator('.cv-tree .row .vis').nth(1).click();
  const n1 = await f.evaluate(() => window.cadview.viewer.items.filter((i) => i.on).length);
  await f.locator('.cv-sidehead [data-key="Ctrl+Z"]').click();
  const n2 = await f.evaluate(() => window.cadview.viewer.items.filter((i) => i.on).length);
  check(n1 < n0 && n2 === n0, `${tag} hide then undo (${n0} → ${n1} → ${n2} shown)`);

  // sketch mode with the sketches server out of reach
  await f.evaluate(() => window.cadview.sketchMode());
  await f.waitForFunction(() => window.cadview.sketch, null, { timeout: 20000 });
  await f.evaluate(() => window.cadview.sketch.ready); await f.waitForTimeout(400);      // loaded, and the slide-in done
  const sk = await f.evaluate(() => {
    const s = window.cadview.sketch, bar = document.querySelector('.cv-sk-bar').getBoundingClientRect(), board = document.querySelector('.cv-sk-board').getBoundingClientRect();
    const stage = document.querySelector('.cv-sk-stage').getBoundingClientRect(), W = innerWidth, H = innerHeight;
    const tools = [...document.querySelectorAll('.cv-sk-bar button')].filter((b) => !b.hidden && b.offsetParent);
    const offscreen = tools.filter((b) => { const r = b.getBoundingClientRect(); return !r.width || r.right > W + 1 || r.bottom > H + 1 || r.top < -1; }).map((b) => b.textContent || b.dataset.tip);
    const covered = tools.filter((b) => { const r = b.getBoundingClientRect(), hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !b.contains(hit); }).map((b) => b.textContent || b.dataset.tip);
    return { store: s.state.store, top: s.checkOnTop(), nTools: tools.length, offscreen, covered, fill: Math.max(stage.width / board.width, stage.height / board.height), barTop: bar.top, chip: !document.querySelector('.cv-sk-local').hidden };
  });
  check(sk.store === 'browser' && sk.chip, `${tag} sketch keeps to the browser when the server is out of reach, and says so`);
  check(sk.top && sk.covered.length === 0, `${tag} every sketch tool is on top (covered: ${sk.covered.join(', ') || 'none'})`);
  check(sk.nTools >= 20 && sk.offscreen.length === 0, `${tag} ${sk.nTools} sketch tools, all on screen (off: ${sk.offscreen.join(', ') || 'none'})`);
  check(sk.fill > 0.85, `${tag} the picture fills the board (${(sk.fill * 100).toFixed(0)} %)`);

  // a stroke is kept
  const board = f.locator('.cv-sk-board'), bb = await board.boundingBox();
  await page.mouse.move(bb.x + bb.width * 0.4, bb.y + bb.height * 0.4); await page.mouse.down();     // boundingBox is in page coordinates
  await page.mouse.move(bb.x + bb.width * 0.55, bb.y + bb.height * 0.5, { steps: 12 }); await page.mouse.up();
  await f.waitForFunction(() => /^saved/.test(document.querySelector('.cv-sk-status').textContent), null, { timeout: 15000 }).catch(() => {});
  const st = await f.evaluate(() => ({ strokes: window.cadview.sketch.state.strokes, status: document.querySelector('.cv-sk-status').textContent }));
  check(st.strokes === 1 && /^saved/.test(st.status), `${tag} a stroke is drawn and kept (${st.status})`);
  await f.evaluate(() => window.cadview.sketch.close());
  check(errors.length === 0, `${tag} no page errors${errors.length ? ': ' + errors.join(' | ') : ''}`);
  await ctx.close();
}

try {
  const solo = `http://127.0.0.1:${PORT}/index.html?src=examples/joint.cvz&ui=full&sketchpad=${DEAD}`;
  await run('standalone', { width: 1280, height: 800 }, solo, false);
  await run('standalone', { width: 2560, height: 1300 }, solo, false);
  await run('framed', { width: 2560, height: 1300 }, `http://localhost:${PORT}/frame-outer.html`, true);
  await run('framed', { width: 1100, height: 760 }, `http://localhost:${PORT}/frame-outer.html`, true);
} finally { await browser.close(); server.close(); }
console.log(fails.length ? `\n${fails.length} failed` : '\nall passed');
process.exit(fails.length ? 1 : 0);
