// The controls around the engine. mountApp(host, options) builds the whole viewer page into `host`:
//   ui: 'full'  title bar, parts tree, view and section controls, measuring, snapshots (the default)
//       'min'   the view and a small floating bar: for a widget inside an article
//       'none'  the view only
// Everything is also reachable from the returned API and, framed, by postMessage (see main.js).
import { createViewer } from './viewer.js';
import { snapshot } from './snapshot.js';
import { bytesOf, parse } from './format.js';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const el = (tag, attrs = {}, ...kids) => {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) if (v !== undefined && v !== null && v !== false) { if (k === 'text') e.textContent = v; else if (k.startsWith('on')) e[k] = v; else e.setAttribute(k, v === true ? '' : v); }
  e.append(...kids.filter(Boolean)); return e;
};
const btn = (text, title, extra = {}) => el('button', { type: 'button', title, 'aria-label': extra.label || title || text, text, ...extra });
const press = (b, on) => b && b.setAttribute('aria-pressed', on ? 'true' : 'false');

const KEYS = [
  ['F', 'fit the model to the view'], ['I T R', 'iso, top, right view (Shift: the opposite side)'], ['V', 'front view'], ['S', 'square up to the nearest straight-on view'],
  ['P', 'perspective / parallel'], ['E', 'edges on / off'], ['X Y Z', 'section; the same key again flips it; 0 off'], ['1 to 9', 'section presets from the file'],
  ['← → ↑ ↓', 'turn 15°; Shift + ← → or , . spin about the page axis'], ['+ −', 'zoom'], ['H', 'hide the selected part; A shows all'],
  ['M', 'measure: click two points (snaps to corners and the section outline; Shift-click places a point freely); Esc clears'],
  ['G', 'photo rendering on / off'], ['K', 'snapshot to sketch on'], ['[ ]', 'older / newer version; C shows what changed'],
];

export function mountApp(host, o = {}) {
  const ui = o.ui || 'full';
  host.classList.add('cv', 'cv-' + ui);
  const view = el('div', { class: 'cv-view' });
  const msg = el('div', { class: 'cv-msg hb-loading', role: 'status' }, el('span', { class: 'cv-spin', 'aria-hidden': 'true' }), el('span', { text: 'Loading…' }));
  const rim = el('div', { class: 'cv-rimband', 'aria-hidden': 'true' });
  const triad = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); triad.setAttribute('class', 'cv-triad'); triad.setAttribute('viewBox', '-42 -42 84 84'); triad.setAttribute('aria-hidden', 'true');
  const pick = el('div', { class: 'cv-pick', hidden: true, 'aria-live': 'polite' });
  const mline = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); mline.setAttribute('class', 'cv-mline'); mline.setAttribute('aria-hidden', 'true'); mline.setAttribute('hidden', '');
  mline.innerHTML = '<line/><circle r="4"/><circle r="4"/>';
  const mlabel = el('div', { class: 'cv-mlabel', hidden: true });
  const keys = el('div', { class: 'cv-keys', hidden: true }, el('i', { text: 'Click the model once, then:' }),
    ...KEYS.flatMap(([k, t]) => [el('kbd', { text: k }), el('span', { text: t })]),
    el('i', { text: 'Mouse: drag turns freely, with no fixed up. Drag in the band at the edge of the view, or Alt-drag, to spin about the page axis. Right-drag or Shift-drag pans, the wheel zooms, a click names a part, a double-click on a cut face flips the section. Two fingers: pinch, pan, twist. Drop a .cvz or .stl file to open it.' }));
  const errBox = el('pre', { class: 'cv-err', hidden: true, title: 'Click to close', onclick: () => { errBox.hidden = true; } });
  view.append(msg, rim, triad, pick, mline, mlabel, keys, errBox);

  const v = createViewer(view, { wheel: o.wheel, edges: o.edges, rim: ui === 'full' });
  let index = null, entry = null, doc = null, prevDoc = null, changes = false, measuring = false, loadSeq = 0, title = o.title || '';
  const mpts = [], docs = new Map();

  // ---- frame
  let h1, tabs, verBox, ver, verOut, chg, stamp, side, tree, footer, presets, axisSeg, cut, cutOut, cut0, explode, explodeOut, B = {};
  if (ui === 'full') {
    h1 = el('h1', { text: title || ' ' });
    tabs = el('div', { class: 'cv-tabs', role: 'group', 'aria-label': 'Model', hidden: true });
    ver = el('input', { type: 'range', min: 1, max: 1, step: 1, value: 1, id: 'cv-ver', 'aria-label': 'Version' });
    verOut = el('output', { text: '–' });
    verBox = el('label', { class: 'cv-sl cv-ver', hidden: true }, 'Version ', ver, verOut);
    chg = btn('Changes', 'Colour what changed since the version before (C)', { 'aria-pressed': 'false', hidden: true });
    B.parts = btn('Parts', 'Show the parts list', { class: 'cv-partsbtn', 'aria-pressed': 'false' });
    stamp = el('div', { class: 'cv-stamp' });
    const header = el('header', { class: 'cv-bar cv-head' }, h1, tabs, B.parts, verBox, chg, stamp);
    tree = el('div', { class: 'cv-tree' });
    B.showAll = btn('Show all', 'Show every part (A)'); B.collapse = btn('Collapse', 'Collapse the tree');
    side = el('aside', { class: 'cv-side', 'aria-label': 'Parts' }, el('div', { class: 'cv-sidehead' }, el('b', { text: 'Parts' }), B.showAll, B.collapse), tree);
    const main = el('main', { class: 'cv-main' }, side, view);
    presets = el('span', { class: 'cv-seg', role: 'group', 'aria-label': 'Section presets', hidden: true });
    const vw = el('span', { class: 'cv-seg', role: 'group', 'aria-label': 'Views' });
    for (const [n, t] of [['Iso', 'iso'], ['Front', 'front'], ['Top', 'top'], ['Right', 'right']]) vw.append(btn(n, `${n} view`, { 'data-view': t }));
    B.fit = btn('Fit', 'Fit the model to the view (F)'); B.snap = btn('Square', 'Square the view to the nearest model axes (S)');
    B.proj = btn('Parallel', 'Parallel projection (P)', { 'aria-pressed': 'false' }); B.edges = btn('Edges', 'Edges (E)', { 'aria-pressed': 'true' });
    B.photo = btn('Photo', 'Photorealistic rendering (G)', { 'aria-pressed': 'false' }); B.measure = btn('Measure', 'Measure between two points (M)', { 'aria-pressed': 'false' });
    B.shot = btn('Snapshot', 'A picture of this view to sketch on (K)', { 'aria-pressed': 'false' }); B.keys = btn('Keys', 'Keys and mouse', { 'aria-pressed': 'false' });
    vw.append(B.fit, B.snap);
    const tools = el('span', { class: 'cv-seg' }, B.proj, B.edges, B.photo, B.measure, B.shot, B.keys);
    explode = el('input', { type: 'range', min: 0, max: 1, step: 0.01, value: 0, 'aria-label': 'Explode' }); explodeOut = el('output', { text: '0' });
    axisSeg = el('span', { class: 'cv-seg cv-axis', role: 'group', 'aria-label': 'Section plane' });
    for (const a of ['off', 'x', 'y', 'z']) axisSeg.append(btn(a === 'off' ? 'off' : a.toUpperCase(), a === 'off' ? 'No section (0)' : `Section across ${a.toUpperCase()} (key ${a.toUpperCase()})`, { 'data-ax': a, 'aria-pressed': a === 'off' ? 'true' : 'false' }));
    cut = el('input', { type: 'range', min: 0, max: 1, step: 0.001, value: 0.5, disabled: true, 'aria-label': 'Section position' }); cutOut = el('output', { text: '–' });
    cut0 = btn('to 0', 'Put the section back at 0', { disabled: true });
    footer = el('footer', { class: 'cv-bar cv-foot' }, presets, vw, tools,
      el('label', { class: 'cv-sl' }, 'Explode ', explode, explodeOut),
      el('label', { class: 'cv-sl cv-cut' }, 'Section ', axisSeg, cut, cutOut, cut0));
    host.append(header, main, footer);
  } else {
    host.append(view);
    if (ui === 'min') {
      B.fit = btn('⤢', 'Fit the model to the view', { label: 'Fit' });
      B.sec = btn('◧', 'Section on / off', { label: 'Section', 'aria-pressed': 'false' });
      B.shot = btn('⎙', 'Snapshot', { label: 'Snapshot', 'aria-pressed': 'false' });
      view.append(el('div', { class: 'cv-mini' }, B.fit, B.sec, B.shot));
    }
  }

  // ---- snapshot panel
  const shotPanel = el('div', { class: 'cv-shot', hidden: true, role: 'dialog', 'aria-label': 'Snapshot' });
  const radio = (name, opts, val) => el('div', { class: 'cv-seg', role: 'radiogroup', 'aria-label': name },
    ...opts.map(([v2, t]) => btn(t, `${name}: ${t}`, { 'data-v': v2, 'aria-pressed': v2 === val ? 'true' : 'false', onclick: (e) => { for (const b of e.target.parentNode.children) press(b, b === e.target); } })));
  const sStyle = radio('Style', [['light', 'Light'], ['lines', 'Lines'], ['shaded', 'Shaded']], 'light');
  const sScale = radio('Size', [['1', '1×'], ['2', '2×'], ['3', '3×'], ['4', '4×']], '3');
  const sBg = radio('Background', [['#ffffff', 'White'], ['transparent', 'None']], '#ffffff');
  const sOrtho = el('input', { type: 'checkbox', checked: true });
  const sSave = btn('Download PNG', 'Save the picture'), sCopy = btn('Copy', 'Copy the picture to the clipboard'), sNote = el('div', { class: 'cv-note' });
  shotPanel.append(el('b', { text: 'Snapshot to sketch on' }), el('div', { class: 'cv-row' }, el('span', { text: 'Style' }), sStyle), el('div', { class: 'cv-row' }, el('span', { text: 'Size' }), sScale),
    el('div', { class: 'cv-row' }, el('span', { text: 'Background' }), sBg),
    el('label', { class: 'cv-row' }, sOrtho, el('span', { text: 'Parallel projection, with a scale bar' })), el('div', { class: 'cv-row' }, sSave, sCopy), sNote);
  view.append(shotPanel);
  const val = (g) => [...g.children].find((b) => b.getAttribute('aria-pressed') === 'true')?.dataset.v;
  async function takeShot() {
    const was = v.state.ortho; if (sOrtho.checked && !was) v.setOrtho(true);
    sNote.textContent = 'Rendering…';
    try {
      const s = await snapshot(v, { style: val(sStyle), scale: +val(sScale), background: val(sBg) });
      sNote.textContent = `${s.width} × ${s.height} px` + (s.pxPerUnit ? ` · ${s.pxPerUnit.toFixed(2)} px per ${v.model?.units || 'mm'}` : '');
      return s;
    } finally { if (!was && sOrtho.checked) v.setOrtho(false); }
  }
  const fileName = () => `${(title || 'model').replace(/[^\w.-]+/g, '_')}_${new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')}.png`;
  sSave.onclick = async () => { const s = await takeShot(); const a = el('a', { href: URL.createObjectURL(s.blob), download: fileName() }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
  sCopy.onclick = async () => {
    try { const s = await takeShot(); await navigator.clipboard.write([new ClipboardItem({ 'image/png': s.blob })]); sNote.textContent += ' · copied'; }
    catch (e) { sNote.textContent = 'Copy is not allowed here: use Download. (' + e.message + ')'; }
  };
  const toggleShot = (on = shotPanel.hidden) => { shotPanel.hidden = !on; press(B.shot, on); sNote.textContent = ''; };

  // ---- triad, pick panel, measure
  const TRI = [['X', '#e5484d'], ['Y', '#30a46c'], ['Z', '#3e63dd']];
  function drawTriad() {
    const inv = v.cam.q.clone().invert(), A = [[1, 0, 0], [0, 1, 0], [0, 0, 1]].map((a, k) => ({ v: new v.THREE.Vector3(...a).applyQuaternion(inv), k })).sort((p, q) => p.v.z - q.v.z);
    triad.innerHTML = A.map(({ v: a, k }) => `<line x1="0" y1="0" x2="${(26 * a.x).toFixed(1)}" y2="${(-26 * a.y).toFixed(1)}" stroke="${TRI[k][1]}" stroke-width="2.4" stroke-linecap="round"/>`
      + `<text x="${(34 * a.x).toFixed(1)}" y="${(-34 * a.y + 3.5).toFixed(1)}" fill="${TRI[k][1]}">${TRI[k][0]}</text>`).join('');
  }
  const f2 = (x) => x.toFixed(2), U = () => v.model?.units || 'mm';
  function drawMeasure() {
    const P = mpts.map((m) => m.p), show = measuring && P.length > 0;
    mline.toggleAttribute('hidden', !show); mline.children[0].style.display = mline.children[2].style.display = P.length === 2 ? '' : 'none';
    mlabel.hidden = !(measuring && P.length === 2);
    if (!measuring) { if (!v.picked) pick.hidden = true; return; }
    const rows = ['<b>Measure</b>'];
    if (!P.length) rows.push('<div><span>Click a point: it snaps to the nearest corner or section-outline point within 10 px; Shift-click places it freely. Esc clears, M leaves.</span></div>');
    mpts.forEach((m, i) => rows.push(`<div>P${i + 1}: x ${f2(m.p.x)} · y ${f2(m.p.y)} · z ${f2(m.p.z)} <span>${m.onCut ? 'on the cut · ' : ''}${esc(m.part)}${m.snapped ? ' · snapped' : ''}</span></div>`));
    if (P.length === 2) { const [a, b] = P;
      rows.push(`<div><em>${f2(a.distanceTo(b))} ${U()}</em> · Δx ${f2(b.x - a.x)} · Δy ${f2(b.y - a.y)} · Δz ${f2(b.z - a.z)}</div>`);
      mlabel.textContent = f2(a.distanceTo(b)) + ' ' + U(); }
    pick.innerHTML = '<div class="cv-mt">' + rows.join('') + '</div>'; pick.hidden = false; placeLabel();
  }
  function placeLabel() {
    if (mline.hasAttribute('hidden') || !mpts.length) return;
    const s = mpts.map((m) => v.toScreen(m.p)), [l, a, b] = mline.children;
    a.setAttribute('cx', s[0][0]); a.setAttribute('cy', s[0][1]); if (s.length < 2) return;
    b.setAttribute('cx', s[1][0]); b.setAttribute('cy', s[1][1]);
    l.setAttribute('x1', s[0][0]); l.setAttribute('y1', s[0][1]); l.setAttribute('x2', s[1][0]); l.setAttribute('y2', s[1][1]);
    mlabel.style.left = (s[0][0] + s[1][0]) / 2 + 'px'; mlabel.style.top = (s[0][1] + s[1][1]) / 2 + 'px';
  }
  function toggleMeasure() { measuring = !measuring; press(B.measure, measuring); view.classList.toggle('cv-measuring', measuring); mpts.length = 0; if (measuring) v.select(null); drawMeasure(); }
  v.on('frame', () => { drawTriad(); placeLabel(); });
  v.on('tap', (t) => {
    if (measuring) { const m = v.pointAt(t.x, t.y, t.shift); if (!m) return; if (mpts.length >= 2) mpts.length = 0; mpts.push(m); drawMeasure(); return; }
    const h = v.hitAt(t.x, t.y); v.select(h ? h.it : null); if (h) reveal(h.it);
  });
  v.on('select', (s) => {
    for (const it of v.items) it.row?.classList.toggle('sel', !!s && it.k === s.index);
    if (measuring) return;
    if (!s) { pick.hidden = true; return; }
    pick.textContent = ''; pick.append(el('b', { text: s.name }), s.group ? el('span', { text: '   ' + s.group.split('/').join(' › ') }) : ''); pick.hidden = false;
    o.onSelect?.(s); post({ event: 'select', part: s });
  });

  // ---- parts tree
  let nodes = [];
  function buildTree(m) {
    if (!tree) return;
    const top = { name: m.title || 'Model', kids: new Map(), leaves: [], open: true }; nodes = [];
    for (const it of v.items) { let n = top; for (const s of (it.p.g || '').split('/').filter(Boolean)) { if (!n.kids.has(s)) n.kids.set(s, { name: s, kids: new Map(), leaves: [], open: false, up: n }); n = n.kids.get(s); } n.leaves.push(it); it.node = n; }
    const all = (n) => n.leaves.concat(...[...n.kids.values()].map(all));
    tree.textContent = '';
    const draw = (n, into) => {
      const mine = all(n), ul = el('ul', { hidden: !n.open }), tw = btn(n.open ? '▾' : '▸', 'Open or close ' + n.name, { class: 'tw' });
      const cb = el('input', { type: 'checkbox', checked: true, 'aria-label': 'Show ' + n.name }), nm = btn(n.name, n.name, { class: 'nm grp' });
      const only = btn('only', 'Show only ' + n.name, { class: 'only' }), row = el('div', { class: 'row' }, tw, cb, nm, el('span', { class: 'ct', text: mine.length }), only);
      into.append(el('li', {}, row, ul)); Object.assign(n, { row, cb, tw, ul, all: mine }); nodes.push(n);
      const toggle = () => { n.open = !n.open; ul.hidden = !n.open; tw.textContent = n.open ? '▾' : '▸'; };
      tw.onclick = toggle; nm.onclick = toggle;
      cb.onchange = () => { for (const it of mine) it.on = cb.checked; sync(); };
      only.onclick = () => { for (const it of v.items) it.on = false; for (const it of mine) it.on = true; sync(); };
      for (const k of n.kids.values()) draw(k, ul);
      for (const it of n.leaves) {
        const c = el('input', { type: 'checkbox', checked: true, 'aria-label': 'Show ' + it.p.n }), b = btn(it.p.n, it.p.n, { class: 'nm' }), ob = btn('only', 'Show only ' + it.p.n, { class: 'only' });
        const sw = el('span', { class: 'sw' }); sw.style.background = it.p.c;
        const r = el('div', { class: 'row' }, el('span', { class: 'tw leaf', 'aria-hidden': 'true' }), c, sw, b, ob); ul.append(el('li', {}, r));
        it.row = r; it.cb = c;
        c.onchange = () => { it.on = c.checked; sync(); }; b.onclick = () => v.select(it);
        ob.onclick = () => { for (const x of v.items) x.on = false; it.on = true; sync(); };
      }
    };
    const ul = el('ul'); tree.append(ul); draw(top, ul);
  }
  function sync() {
    for (const it of v.items) if (it.cb) it.cb.checked = it.on;
    for (const n of nodes) { const on = n.all.filter((it) => it.on).length; n.cb.checked = on === n.all.length; n.cb.indeterminate = on > 0 && on < n.all.length; }
    if (v.picked && !v.picked.on) v.select(null); v.refresh();
  }
  function reveal(it) { if (!it.node) return; for (let n = it.node; n; n = n.up) if (n.ul && !n.open) { n.open = true; n.ul.hidden = false; n.tw.textContent = '▾'; } it.row?.scrollIntoView({ block: 'nearest' }); }
  const showAll = () => { v.showAll(); sync(); };

  // ---- controls reflect the engine
  function reflect() {
    const S = v.state;
    press(B.proj, S.ortho); press(B.edges, S.edges); press(B.photo, S.photo); press(B.sec, S.axis !== 'off');
    if (explode) { explode.value = S.explode; explodeOut.textContent = Math.round(S.explode * 100) + '%'; }
    if (axisSeg) for (const b of axisSeg.children) { const a = b.dataset.ax, on = a === S.axis || (a === 'off' && S.axis === 'off');
      press(b, on); if (a !== 'off') b.textContent = (on && S.flip ? '−' : '') + a.toUpperCase(); }
    if (presets) for (const b of presets.children) press(b, +b.dataset.i === S.preset);
    if (cut) {
      const on = S.axis !== 'off', [lo, hi] = v.cutRange; cut.disabled = cut0.disabled = !on;
      if (on) { cut.value = (S.at - lo) / (hi - lo); cutOut.textContent = (/[xyz]/.test(S.axis) ? S.axis.toUpperCase() + ' ' : '') + S.at.toFixed(1); } else cutOut.textContent = '–';
    }
  }
  v.on('change', () => { reflect(); saveHash(); });

  // ---- view links: the view goes in the address bar (#view=...), so a link opens the same view
  let hashTimer = 0, restoring = false;
  function saveHash() {
    if (!o.hash || restoring) return; clearTimeout(hashTimer);
    hashTimer = setTimeout(() => {
      const s = v.getState(), p = new URLSearchParams(location.hash.slice(1));
      p.set('view', btoa(JSON.stringify(s)).replace(/=+$/, ''));
      try { history.replaceState(history.state, '', '#' + p.toString()); } catch (e) { /* sandboxed frame */ }
    }, 400);
  }
  function readHash() { try { const p = new URLSearchParams(location.hash.slice(1)).get('view'); return p ? JSON.parse(atob(p)) : null; } catch (e) { return null; } }
  const hashModel = () => new URLSearchParams(location.hash.slice(1)).get('m');

  // ---- loading
  const fail = (t) => { msg.classList.remove('hb-loading'); msg.hidden = false; msg.lastChild.textContent = t; msg.firstChild.hidden = true; };
  const busy = () => { msg.hidden = false; msg.firstChild.hidden = false; msg.classList.add('hb-loading'); msg.lastChild.textContent = 'Loading…'; };
  const done = () => { msg.hidden = true; msg.classList.remove('hb-loading'); };
  const resolve = (f, base) => new URL(f, base || location.href).href;
  async function fetchDoc(url) { if (!docs.has(url)) docs.set(url, bytesOf(url).then((b) => parse(b, url))); return (await docs.get(url)).model; }

  function setModel(m, keepView, src) {
    doc = m; const first = !v.model; v.load(m, { keepView });
    title = o.title || (index && entry ? entry.title : '') || m.title || title;
    if (h1) h1.textContent = title; if (ui !== 'full' && title) view.setAttribute('aria-label', title + ' (3-D view)');
    buildTree(m); drawPresets(m);
    if (first) { const s = readHash(); if (s) { restoring = true; v.setState(s); restoring = false; for (const it of v.items) if (it.cb) it.cb.checked = it.on; sync(); } else if (o.view) applyView(o.view); }
    if (stamp) stamp.textContent = [m.v ? 'v' + m.v : '', m.time, m.note, m.parts.length + (m.parts.length === 1 ? ' body' : ' bodies')].filter(Boolean).join(' · ');
    if (changes) markChanges(); reflect(); done();
    post({ event: 'load', title, parts: m.parts.length, src });
  }
  function applyView(name) {
    if (/^section-?[xyz]$/.test(name)) v.section({ axis: name.slice(-1) });
    else if (/^preset-?\d+$/.test(name)) v.preset(+name.replace(/\D/g, '') - 1);
    else v.view(name);
  }
  function drawPresets(m) {
    if (!presets) return; presets.textContent = ''; presets.hidden = !(m.views && m.views.length);
    (m.views || []).forEach((p, i) => presets.append(btn(p.n || 'Section ' + (i + 1), 'Key ' + (i + 1), { 'data-i': i, 'aria-pressed': 'false' })));
  }

  async function open(src, keepView = false) {
    const seq = ++loadSeq; busy();
    try {
      const name = typeof src === 'string' ? src : (src && src.name) || '';
      const r = await parse(await bytesOf(src), name); if (seq !== loadSeq) return;
      if (r.kind === 'index') { index = { ...r.index, base: typeof src === 'string' ? resolve(src) : location.href }; drawTabs(); await show(hashModel() || o.model || index.models[0].id); }
      else { index = null; entry = null; if (tabs) tabs.hidden = true; if (verBox) { verBox.hidden = true; chg.hidden = true; } setModel(r.model, keepView, name); }
    } catch (e) { if (seq === loadSeq) fail('This model could not be loaded: ' + e.message); console.error(e); }
  }
  function drawTabs() {
    if (!tabs) return; tabs.textContent = ''; tabs.hidden = index.models.length < 2;
    for (const m of index.models) tabs.append(btn(m.title || m.id, m.title || m.id, { 'data-id': m.id, 'aria-pressed': 'false', onclick: () => show(m.id) }));
  }
  async function show(id, vNum) {
    const m = index.models.find((x) => x.id === id) || index.models[0], same = entry === m, vs = m.versions || [{ v: 1, file: m.file }];
    const e = vs.find((x) => x.v === vNum) || vs[vs.length - 1], seq = ++loadSeq; busy();
    try {
      const d = await fetchDoc(resolve(e.file, index.base)); if (seq !== loadSeq) return;
      entry = m; d.v = d.v ?? e.v; d.note = d.note || e.note || ''; d.time = d.time || e.time || '';
      setModel(d, same || (!!readHash() && !doc));
      if (ver) { ver.min = vs[0].v; ver.max = vs[vs.length - 1].v; ver.value = e.v; verBox.hidden = vs.length < 2; chg.hidden = vs.length < 2; verOut.textContent = 'v' + e.v + ' of ' + vs[vs.length - 1].v; }
      if (tabs) for (const b of tabs.children) press(b, b.dataset.id === m.id);
      if (o.hash && index.models.length > 1 && hashModel() !== m.id) { const p = new URLSearchParams(location.hash.slice(1)); p.set('m', m.id); p.delete('view'); location.hash = p.toString(); }
    } catch (x) { if (seq === loadSeq) fail('This model could not be loaded: ' + x.message); }
  }
  const stepVersion = (k) => { if (!entry?.versions) return; const vs = entry.versions, i = vs.findIndex((e) => e.v === doc.v) + k; if (i >= 0 && i < vs.length) show(entry.id, vs[i].v); };
  async function markChanges() {
    if (!changes) { v.compare(null); return; }
    let prev = prevDoc;
    if (entry?.versions) { const vs = entry.versions, k = vs.findIndex((e) => e.v === doc.v); prev = k > 0 ? await fetchDoc(resolve(vs[k - 1].file, index.base)) : null; }
    const r = v.compare(prev);
    if (stamp && r) stamp.innerHTML = esc(stamp.textContent.split(' · changes')[0]) + ` · changes: <span class="add">${r.added} new or changed (green)</span>, <span class="del">${r.removed} as they were (red)</span>`;
  }
  const toggleChanges = () => { changes = !changes; press(chg, changes); markChanges(); };

  // Live: a cadview server pushes each new version of the model; the view is kept.
  function live(url) {
    const es = new EventSource(url); let n = 0;
    es.addEventListener('model', async (e) => {
      const info = JSON.parse(e.data); n++;
      const m = await fetchDoc(resolve(info.file)); prevDoc = doc;
      m.v = info.v; m.time = info.time; m.note = info.note || m.note;
      setModel(m, !!v.model);
      if (chg && n > 1) chg.hidden = false;
      errBox.hidden = true;
    });
    es.addEventListener('log', (e) => { const l = JSON.parse(e.data); if (l.level === 'error') { errBox.textContent = l.text; errBox.hidden = false; done(); } });
    es.onerror = () => { if (stamp && !stamp.textContent.includes('(server stopped?)')) stamp.textContent += ' (server stopped?)'; };
    return es;
  }

  // ---- wiring
  if (ui === 'full') {
    footer.addEventListener('click', (e) => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.view) { v.section(null); v.view(b.dataset.view); }
      else if (b.dataset.ax) setAxis(b.dataset.ax);
      else if (b.dataset.i !== undefined) v.preset(+b.dataset.i);
    });
    B.fit.onclick = () => v.fit(); B.snap.onclick = () => v.snap(); B.proj.onclick = () => v.setOrtho(!v.state.ortho); B.edges.onclick = () => v.setEdges(!v.state.edges);
    B.photo.onclick = () => v.setPhoto(!v.state.photo); B.measure.onclick = toggleMeasure; B.shot.onclick = () => toggleShot();
    B.keys.onclick = () => { keys.hidden = !keys.hidden; press(B.keys, !keys.hidden); };
    B.showAll.onclick = showAll; B.collapse.onclick = () => nodes.forEach((n, k) => { if (k && n.open) { n.open = false; n.ul.hidden = true; n.tw.textContent = '▸'; } });
    explode.oninput = () => v.setExplode(+explode.value);
    cut.oninput = () => { const [lo, hi] = v.cutRange; v.setCut(lo + (hi - lo) * +cut.value); };
    cut0.onclick = () => v.setCut(0); cut.ondblclick = () => v.setCut(0);
    ver.oninput = () => entry && show(entry.id, +ver.value); chg.onclick = toggleChanges;
    const wide = matchMedia('(min-width: 761px)'), drawer = (on) => { side.classList.toggle('closed', !on); press(B.parts, on); };
    B.parts.onclick = () => drawer(side.classList.contains('closed')); drawer(wide.matches); wide.addEventListener('change', () => drawer(wide.matches));
  } else if (ui === 'min') {
    B.fit.onclick = () => { v.section(null); v.view('iso'); };
    B.sec.onclick = () => (v.state.axis === 'off' ? (v.model?.views?.length ? v.preset(0) : v.section({ axis: 'x' })) : (v.section(null), v.view('iso')));
    B.shot.onclick = () => toggleShot();
  }
  function setAxis(a) { if (a === 'off') return v.section(null); if (a === v.state.axis) { v.flipCut(); v.faceCut(); } else v.section({ axis: a }); }

  window.addEventListener('keydown', (e) => {
    if (ui === 'none' || e.ctrlKey || e.metaKey || e.altKey || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    if (!host.contains(document.activeElement) && document.activeElement !== document.body) return;
    const k = e.key.length === 1 ? e.key.toLowerCase() : e.key, q = 15 * Math.PI / 180, sh = e.shiftKey;
    if (/^[1-9]$/.test(k) && v.model?.views?.[+k - 1]) { e.preventDefault(); v.preset(+k - 1); return; }
    const act = {
      f: () => v.fit(), i: () => v.view(sh ? 'iso-back' : 'iso'), t: () => v.view(sh ? 'bottom' : 'top'), r: () => v.view(sh ? 'left' : 'right'), v: () => v.view(sh ? 'back' : 'front'),
      s: () => v.snap(), p: () => v.setOrtho(!v.state.ortho), e: () => v.setEdges(!v.state.edges), g: () => v.setPhoto(!v.state.photo), k: () => toggleShot(),
      x: () => setAxis('x'), y: () => setAxis('y'), z: () => setAxis('z'), 0: () => setAxis('off'), m: () => ui === 'full' && toggleMeasure(),
      a: showAll, h: () => { if (v.picked) { v.picked.on = false; sync(); } }, c: () => chg && !chg.hidden && toggleChanges(),
      Escape: () => { if (!shotPanel.hidden) toggleShot(false); else if (measuring && mpts.length) { mpts.length = 0; drawMeasure(); } else setAxis('off'); },
      ArrowLeft: () => (sh ? v.roll(q) : v.turn(q, 0)), ArrowRight: () => (sh ? v.roll(-q) : v.turn(-q, 0)), ArrowUp: () => v.turn(0, -q), ArrowDown: () => v.turn(0, q),
      ',': () => v.roll(q), '.': () => v.roll(-q), '+': () => v.zoom(0.85), '=': () => v.zoom(0.85), '-': () => v.zoom(1 / 0.85),
      '[': () => stepVersion(-1), ']': () => stepVersion(1), '?': () => B.keys?.click(),
    }[k];
    if (act) { e.preventDefault(); act(); }
  });

  // theme: follow the page's light/dark switch
  const retheme = () => v.theme();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', retheme);
  new MutationObserver(retheme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme', 'class'] });

  // drop a file to open it
  view.addEventListener('dragover', (e) => { e.preventDefault(); view.classList.add('cv-drop'); });
  view.addEventListener('dragleave', () => view.classList.remove('cv-drop'));
  view.addEventListener('drop', (e) => { e.preventDefault(); view.classList.remove('cv-drop'); const f = e.dataTransfer.files[0]; if (f) open(f); });

  // framed: the parent page can drive the view
  function post(m) { if (window.parent !== window) try { window.parent.postMessage({ cadview: m }, '*'); } catch (e) { /* ignore */ } }
  window.addEventListener('message', async (e) => {
    if (e.source !== window.parent || !e.data || !e.data.cadview) return;
    const c = e.data.cadview, reply = (r) => e.source.postMessage({ cadview: { id: c.id, result: r } }, e.origin === 'null' ? '*' : e.origin);
    const allowed = { view: (n) => applyView(n), section: (s) => v.section(s), explode: (f) => v.setExplode(f), edges: (b) => v.setEdges(b), photo: (b) => v.setPhoto(b),
      ortho: (b) => v.setOrtho(b), only: (n) => { v.only(n); sync(); }, showAll, select: (n) => v.select(n), getState: () => v.getState(), setState: (s) => v.setState(s),
      snapshot: async (opt) => { const s = await snapshot(v, opt || {}); return { width: s.width, height: s.height, pxPerUnit: s.pxPerUnit, png: await s.blob.arrayBuffer(), ids: s.ids && s.ids.buffer }; } };
    if (allowed[c.do]) { try { reply(await allowed[c.do](c.arg)); } catch (err) { reply({ error: err.message }); } }
  });

  v.theme();                           // now that the view is in the page, its colours can be read
  const app = { viewer: v, open, live, snapshot: (opt) => snapshot(v, opt), show, toggleShot, applyView };
  if (o.src) { open(o.src).then(() => { if (o.live) live(o.live); }); }
  else if (o.live) live(o.live);
  else fail(ui === 'full' ? 'Drop a .cvz, .json or .stl file here, or open the page with ?src=model.cvz' : 'No model given');
  return app;
}
