// Where sketches are kept. Sketch mode never depends on reaching the sketches server (cadview/sketches.py):
//   server: the folder on this computer, kept for good, read back in mm, listed for agents (the normal case);
//   browser: IndexedDB in this browser, when the server cannot be reached (not running, or a site in a frame that
//            Chrome will not let talk to 127.0.0.1). Every picture kept here goes to the server the next time sketch
//            mode can reach it (syncTo), and is removed from the browser once the server has it.
// Both answer the same calls, so sketch.js does not care which one it has:
//   importShot(req, blob) -> {set, view}       sheet(set, view) -> meta       file(meta, n, kind) -> Blob | null
//   save(meta, n, kind, blob, q)               del(meta, n)                    gallery() -> [{set, view, n, t, img(), model, version, local}]
// kind: 'png' (the ink), 'json' (the strokes), 'under' (the picture after lasso moves).

const PING_MS = 1500;

/** The server if it answers within PING_MS, else this browser. */
export async function pickStore(api) {
  if (api) {
    const s = serverStore(api);
    if (await s.ping()) return s;
  }
  return browserStore();
}

export function serverStore(api) {
  api = api.replace(/\/$/, '');
  const get = async (path) => {
    const r = await fetch(api + path, { cache: 'no-store', targetAddressSpace: 'loopback' });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).error || `${r.status}`);
    return r;
  };
  const post = async (path, body, json) => {
    const r = await fetch(api + path, { method: 'POST', body, targetAddressSpace: 'loopback', ...(json ? { headers: { 'Content-Type': 'application/json' } } : {}) });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || j.ok === false) throw new Error(j.error || `${r.status}`);
    return j;
  };
  const b64 = async (blob) => {
    const bytes = new Uint8Array(await blob.arrayBuffer()); let s = '';
    for (let i = 0; i < bytes.length; i += 0x8000) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
    return btoa(s);
  };
  return {
    kind: 'server', api,
    where: 'the sketches folder on this computer',
    async ping() {
      try { const r = await fetch(api + '/api/ping', { cache: 'no-store', signal: AbortSignal.timeout(PING_MS), targetAddressSpace: 'loopback' }); return r.ok; }
      catch (e) { return false; }
    },
    async importShot(req, blob) { const j = await post('/api/underlay', JSON.stringify({ ...req, image_png_b64: await b64(blob) }), true); return { set: j.set || 'shots', view: j.view }; },
    async sheet(set, view) { return { ...(await (await get(`/api/sheet?set=${encodeURIComponent(set)}&view=${encodeURIComponent(view)}`)).json()), store: 'server' }; },
    async underlay(meta) { return (await get(meta.underlay)).blob(); },
    async file(meta, n, kind) {
      const ext = { png: '.png', json: '.pad.json', under: '.underlay.png' }[kind];
      try { return await (await get(`${meta.stem}${n}${ext}?t=${Date.now()}`)).blob(); } catch (e) { return null; }
    },
    async save(meta, n, kind, blob, q = '') { await post(`/api/save/${meta.set}/${meta.view}/${n}.${kind}${q}`, blob); },
    async del(meta, n) { await post(`/api/delete/${meta.set}/${meta.view}/${n}`, null); },
    async gallery() {
      const all = await (await get('/api/gallery')).json();
      return all.map((g) => ({ ...g, img: async () => (await get(g.img)).blob() }));
    },
    async agents() { return (await get('/api/agents')).json().catch(() => []); },
    async send(body) { return post('/api/send', JSON.stringify(body), true); },
  };
}

// ---- this browser: two IndexedDB stores, pics (one record a picture) and files (blobs keyed "<id>/<n>.<kind>")
const DB = 'cadview-sketches';
let dbp = null;
function db() {
  dbp ||= new Promise((ok, no) => {
    const r = indexedDB.open(DB, 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('pics', { keyPath: 'id' }); r.result.createObjectStore('files'); };
    r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error);
  });
  return dbp;
}
async function tx(stores, mode, f) {
  const d = await db();
  return new Promise((ok, no) => {
    const t = d.transaction(stores, mode); let out;
    Promise.resolve(f(...[].concat(stores).map((s) => t.objectStore(s)))).then((v) => { out = v; });
    t.oncomplete = () => ok(out); t.onerror = () => no(t.error); t.onabort = () => no(t.error);
  });
}
const req2p = (r) => new Promise((ok, no) => { r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });

export function browserStore() {
  const key = (meta, n, kind) => `${meta.view}/${n}.${kind}`;
  const sheetsOf = async (id) => {
    const keys = await tx('files', 'readonly', (f) => req2p(f.getAllKeys(IDBKeyRange.bound(id + '/', id + '/￿'))));
    return [...new Set(keys.map((k) => +(/\/(\d+)\.png$/.exec(k) || [])[1]).filter(Boolean))].sort((a, b) => a - b);
  };
  return {
    kind: 'browser',
    where: 'this browser only, until the sketches server can be reached',
    async ping() { return true; },
    async importShot(req, blob) {
      const id = 'b' + Date.now().toString(36);
      const { image_png_b64: _, ...rest } = req;
      await tx(['pics', 'files'], 'readwrite', (p, f) => { p.put({ id, req: rest, t: Date.now(), taken: new Date().toISOString().slice(0, 19).replace('T', ' ') }); f.put(blob, id + '/picture'); });
      return { set: 'browser', view: id };
    },
    async sheet(set, view) {
      const pic = await tx('pics', 'readonly', (p) => req2p(p.get(view)));
      if (!pic) throw new Error('no picture ' + view + ' in this browser');
      const r = pic.req;
      return { set: 'browser', view, store: 'browser', width_px: r.width_px, height_px: r.height_px, px_per_mm: r.px_per_mm || null, to_scale: !!r.to_scale,
        model: r.version_name || r.model || '', version: r.version, label: r.view || '', sheets: await sheetsOf(view), views: [] };
    },
    async underlay(meta) { return tx('files', 'readonly', (f) => req2p(f.get(meta.view + '/picture'))); },
    async file(meta, n, kind) {
      const b = await tx('files', 'readonly', (f) => req2p(f.get(key(meta, n, kind))));
      return b ? (b instanceof Blob ? b : new Blob([b])) : null;
    },
    async save(meta, n, kind, blob, q = '') {
      const body = blob instanceof Blob ? blob : new Blob([blob], { type: 'application/json' });
      await tx(['files', 'pics'], 'readwrite', (f, p) => {
        f.put(body, key(meta, n, kind));
        if (kind === 'png') { const g = p.get(meta.view); g.onsuccess = () => { const pic = g.result; if (!pic) return; pic.ink ||= {}; pic.ink[n] = /ink=1/.test(q); pic.edited ||= {}; pic.edited[n] = /edited=1/.test(q); pic.t = Date.now(); p.put(pic); }; }
      });
    },
    async del(meta, n) {
      await tx('files', 'readwrite', (f) => { for (const k of ['png', 'json', 'under']) f.delete(key(meta, n, k)); });
    },
    async gallery() {
      const pics = await tx('pics', 'readonly', (p) => req2p(p.getAll()));
      const out = [];
      for (const pic of pics) for (const n of await sheetsOf(pic.id)) {
        if (!pic.ink?.[n]) continue;
        const r = pic.req;
        out.push({ set: 'browser', view: pic.id, n, t: pic.t / 1000, local: true, model: r.model || '', version: r.version, version_name: r.version_name || '', taken: pic.taken,
          img: () => flatten(this, pic.id, n) });
      }
      return out;
    },
    async agents() { return []; },
    async send() { throw new Error('the sketches server is not running: the sketch is kept in this browser and goes to the server next time'); },
    /** Every picture kept here that has ink goes to the server; each one the server took is removed from this browser. */
    async syncTo(server) {
      const pics = await tx('pics', 'readonly', (p) => req2p(p.getAll()));
      let moved = 0;
      for (const pic of pics) {
        const sheets = (await sheetsOf(pic.id)).filter((n) => pic.ink?.[n]);
        const meta = { view: pic.id };
        if (sheets.length) {
          const blob = await this.underlay(meta);
          const to = await server.importShot({ ...pic.req, taken: pic.taken }, blob), sm = await server.sheet(to.set, to.view);
          for (const n of sheets) {
            const under = await this.file(meta, n, 'under');
            if (under) await server.save(sm, n, 'under', under);
            await server.save(sm, n, 'png', await this.file(meta, n, 'png'), `?ink=1&edited=${pic.edited?.[n] ? 1 : 0}`);
            const js = await this.file(meta, n, 'json'); if (js) await server.save(sm, n, 'json', js);
          }
          moved++;
        }
        await tx(['pics', 'files'], 'readwrite', (p, f) => { p.delete(pic.id); f.delete(IDBKeyRange.bound(pic.id + '/', pic.id + '/￿')); });
      }
      return moved;
    },
  };
}

// a browser-kept sheet's picture and ink as one image, for the list of sketches
async function flatten(store, id, n) {
  const meta = { view: id };
  const [pic, under, ink] = await Promise.all([store.underlay(meta), store.file(meta, n, 'under'), store.file(meta, n, 'png')]);
  const bmp = await createImageBitmap(under || pic), c = new OffscreenCanvas(bmp.width, bmp.height), x = c.getContext('2d');
  x.drawImage(bmp, 0, 0); if (ink) x.drawImage(await createImageBitmap(ink), 0, 0);
  return c.convertToBlob({ type: 'image/jpeg', quality: 0.8 });
}
