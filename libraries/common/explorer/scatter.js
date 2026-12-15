// Shared scatter explorer for the humble-bots benchmark libraries (arms, extrusions; any new library). Dumb viewer: every number
// comes from the library's built JSON; nothing is computed here except axis scaling. A library page defines
// window.CFG = {data, rows, stamp(meta), fields: {key: [label, unit, get]}, presets: [[name, x, y, logx, logy]],
// group: {get, label, colors: {value: css}}, colorBy: [more groups the colour can switch to], hollow(r),
// shape(r) -> circle|square|diamond|triangle, tip(r), detail(r), table: [keys], sources(meta),
// card(r) + noun (a scrollable strip of the filtered records, in x-axis order), family(r) (cards per family),
// buy(r) -> {price, unit, route: card|distributor|quote|bom|forum|discontinued|none, url, note}: price and how to
// buy, shown first on every card, hover card, detail and table row, and a "How to buy" colour} and
// loads this file. Retina canvas, value under the cursor, click to pin a record, tabs: chart / table / sources.
// Phones: a tap snaps to the nearest point (28 px) and pins it; pair with mobile.css + mobile.js for the layout.
"use strict";
const S = { rows: [], meta: {}, p: 0, x: null, y: null, lx: false, ly: false, off: new Set(), q: "", sel: null, hov: null, pts: [], td: null, touch: false, g: 0, rt: null, fam: null, sm: "each", strow: [], stsel: null };
const PAL = ["#3b7be0", "#14a596", "#8b5cf6", "#ea7f1c", "#db3f86", "#c08a0c", "#5b8a3c", "#d0453a", "#2aa3c9"];
const ROUTES = { card: ["Card checkout", "#23955a"], distributor: ["Distributor", "#3b7be0"], quote: ["Quote only", "#c08a0c"],
  bom: ["DIY parts list", "#8b5cf6"], forum: ["Forum price", "#6b7672"], discontinued: ["Discontinued", "#d0453a"], none: ["No route found", "#9aa4a0"] };
const RT = (r) => ROUTES[((CFG.buy && CFG.buy(r)) || {}).route] || ROUTES.none;
const BUYG = { label: "How to buy", get: (r) => RT(r)[0], colors: Object.fromEntries(Object.values(ROUTES)) };
const GS = () => [CFG.group, ...(CFG.buy ? [BUYG] : []), ...(CFG.colorBy || [])], G = () => GS()[S.g] || CFG.group;
const money = (v) => "$" + (v >= 100 ? Math.round(v).toLocaleString("en-US") : +(+v).toPrecision(3));
function buyHTML(r) { // price, route and shop, first-order on every view
  if (!CFG.buy) return ""; const b = CFG.buy(r) || {}, rt = RT(r), host = b.url ? b.url.replace(/^https?:\/\/(www\.)?/, "").split("/")[0] : "";
  return `<div class="buy"><b class="pr">${b.price != null ? money(b.price) + (b.unit ? `<small>${esc(b.unit)}</small>` : "") : "no price"}</b><span class="rt" style="--rt:${rt[1]}">${rt[0]}</span>`
    + `${host ? `<a href="${esc(b.url)}" target="_blank" rel="noopener">${esc(host)} ↗</a>` : ""}${b.note ? `<small class="bn">${esc(b.note)}</small>` : ""}</div>`;
}
const tipOf = (r) => buyHTML(r) + CFG.tip(r);
const det = (r) => { const d = CFG.detail(r), b = buyHTML(r), i = d.indexOf("</h2>"); return i < 0 ? b + d : d.slice(0, i + 5) + b + d.slice(i + 5); };
const gv = (r) => String(G().get(r) ?? "unknown");
function col(v) { // the grouping's own colour, else a fixed palette by frequency (rarest beyond nine: grey)
  const g = G(); if (g.colors && g.colors[v]) return g.colors[v];
  if (!g.pal) { const n = {}; S.rows.forEach((r) => { const k = String(g.get(r) ?? "unknown"); n[k] = (n[k] || 0) + 1; });
    g.pal = {}; Object.keys(n).filter((k) => !(g.colors || {})[k]).sort((a, b) => n[b] - n[a]).forEach((k, i) => (g.pal[k] = PAL[i] || "#9aa4a0")); }
  return g.pal[v] || "#9aa4a0";
}
window.MQUICK = window.MQUICK || [{ label: "View", sel: "#rail [data-p]" }, { label: "Buy", sel: "#rail [data-r]" }, { label: "Colour", sel: "#rail [data-c]" }]; // phone quick bar (mobile.js)
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (v) => v == null ? "–" : typeof v !== "number" ? esc(v) : Math.abs(v) >= 1000 ? v.toLocaleString("en-US", { maximumFractionDigits: 0 }) : +v.toPrecision(3) + "";
const F = (k) => CFG.fields[k];
const val = (r, k) => { const v = F(k)[2](r); return typeof v === "number" && Number.isFinite(v) ? v : null; };

async function boot() {
  const d = await fetch(CFG.data, { cache: "no-store" }).then((r) => r.json());
  S.rows = d[CFG.rows]; S.meta = d.meta;
  $("stamp").textContent = CFG.stamp(d.meta);
  setPreset(0);
  window.addEventListener("resize", draw); window.addEventListener("hashchange", route);
  route();
}
function setPreset(i) { const p = CFG.presets[i]; S.p = i; [, S.x, S.y, S.lx, S.ly] = p; }
function route() {
  const t = (location.hash || "#chart").slice(1);
  document.querySelectorAll("#tabs a").forEach((a) => a.classList.toggle("on", a.dataset.t === t));
  ["chart", "table", "sources"].forEach((k) => ($("v-" + k).hidden = k !== t));
  if (t === "table") table(); else if (t === "sources") $("v-sources").innerHTML = CFG.sources(S.meta); else rail(), draw();
}
function visible() {
  const q = S.q.toLowerCase();
  return S.rows.filter((r) => !S.off.has(gv(r)) && (!S.rt || (CFG.buy(r) || {}).route === S.rt) && (!S.fam || CFG.family(r) === S.fam) && (!q || `${r.vendor || r.supplier} ${r.name} ${r.part_number || ""}`.toLowerCase().includes(q)));
}
function rail() {
  const opts = (sel) => Object.entries(CFG.fields).map(([k, f]) => `<option value="${k}"${k === sel ? " selected" : ""}>${esc(f[0])}${f[1] ? " [" + esc(f[1]) + "]" : ""} (${S.rows.filter((r) => val(r, k) != null).length})</option>`).join("");
  const cnt = {}; S.rows.forEach((r) => (cnt[gv(r)] = (cnt[gv(r)] || 0) + 1)); const groups = Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]);
  $("rail").innerHTML = `<input id="q" type="search" placeholder="Search maker or model" value="${esc(S.q)}">
    <h3>View</h3><div class="seg">${CFG.presets.map((p, i) => `<button data-p="${i}" class="${i === S.p ? "on" : ""}">${esc(p[0])}</button>`).join("")}</div>
    <h3>Axes</h3><label>Y <select id="ys">${opts(S.y)}</select><button id="lyb" class="${S.ly ? "on" : ""}">log</button></label>
    <label>X <select id="xs">${opts(S.x)}</select><button id="lxb" class="${S.lx ? "on" : ""}">log</button></label>
    ${CFG.buy ? (() => { const n = {}; S.rows.forEach((r) => { const k = (CFG.buy(r) || {}).route || "none"; n[k] = (n[k] || 0) + 1; });
      return `<h3>Buy</h3><div class="seg"><button data-r="" class="${S.rt ? "" : "on"}">All</button>${Object.keys(ROUTES).filter((k) => n[k]).map((k) =>
        `<button data-r="${k}" class="${S.rt === k ? "on" : ""}">${ROUTES[k][0]} (${n[k]})</button>`).join("")}</div>`; })() : ""}
    ${GS().length > 1 ? `<h3>Colour by</h3><div class="seg">${GS().map((g, i) => `<button data-c="${i}" class="${i === S.g ? "on" : ""}">${esc(g.label)}</button>`).join("")}</div>` : ""}
    <h3>${esc(G().label)} <small>(tap to hide)</small></h3><div class="chips">${groups.map((g) => `<button data-g="${esc(g)}" class="chip${S.off.has(g) ? " off" : ""}"><i style="background:${col(g)}"></i>${esc(g)} (${cnt[g]})</button>`).join("")}</div>
    <p class="legend">${CFG.legend || ""}${S.rows.some((r) => r.checked === false) ? ` <span style="color:#d61f2c">Red ring = not checked yet (${S.rows.filter((r) => r.checked === false).length}).</span>` : ""}</p>`;
  $("q").oninput = (e) => { S.q = e.target.value; draw(); };
  $("ys").onchange = (e) => { S.y = e.target.value; draw(); }; $("xs").onchange = (e) => { S.x = e.target.value; draw(); };
  $("lyb").onclick = () => { S.ly = !S.ly; rail(); draw(); }; $("lxb").onclick = () => { S.lx = !S.lx; rail(); draw(); };
  $("rail").querySelectorAll("[data-p]").forEach((b) => (b.onclick = () => { setPreset(+b.dataset.p); rail(); draw(); }));
  $("rail").querySelectorAll("[data-r]").forEach((b) => (b.onclick = () => { S.rt = b.dataset.r || null; rail(); draw(); }));
  $("rail").querySelectorAll("[data-c]").forEach((b) => (b.onclick = () => { S.g = +b.dataset.c; S.off.clear(); rail(); draw(); }));
  $("rail").querySelectorAll("[data-g]").forEach((b) => (b.onclick = () => { const g = b.dataset.g; S.off.has(g) ? S.off.delete(g) : S.off.add(g); rail(); draw(); }));
}
function scale(vals, log, a, b) {
  let v = vals.filter((x) => x != null && (!log || x > 0)); if (!v.length) v = [1, 10];
  let lo = Math.min(...v), hi = Math.max(...v); if (hi === lo) { hi = lo * 1.5 + 1; }
  if (log) { lo = Math.log10(lo); hi = Math.log10(hi); } const pad = (hi - lo) * 0.05; lo -= pad; hi += pad;
  const f = (x) => a + ((log ? Math.log10(x) : x) - lo) / (hi - lo) * (b - a);
  return { f, lo, hi, log };
}
function ticks(s) {
  if (s.log) { const out = []; for (let e = Math.floor(s.lo); e <= Math.ceil(s.hi); e++) for (const m of [1, 2, 5]) { const v = m * 10 ** e; if (Math.log10(v) >= s.lo && Math.log10(v) <= s.hi) out.push(v); } return out; }
  const st = 10 ** Math.floor(Math.log10((s.hi - s.lo) / 5)), k = [1, 2, 5].find((m) => (s.hi - s.lo) / (m * st) <= 7) || 10, step = k * st, out = [];
  for (let v = Math.ceil(s.lo / step) * step; v <= s.hi; v += step) out.push(+v.toPrecision(6)); return out;
}
function draw() {
  const rs = visible().filter((r) => val(r, S.x) != null && val(r, S.y) != null && (!S.lx || val(r, S.x) > 0) && (!S.ly || val(r, S.y) > 0));
  $("count").textContent = `${rs.length} of ${S.rows.length} shown (rest lack ${F(S.y)[0]} or ${F(S.x)[0]}, or are filtered)`; // before sizing: the count line's height sets the canvas box
  const cv = $("cv"), box = cv.parentElement.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
  cv.width = box.width * dpr; cv.height = box.height * dpr; cv.style.width = box.width + "px"; cv.style.height = box.height + "px";
  const g = cv.getContext("2d"); g.scale(dpr, dpr); const W = box.width, H = box.height, L = 64, R = 16, T = 14, B = 44;
  const css = getComputedStyle(document.body), ink = css.getPropertyValue("--ink"), mut = css.getPropertyValue("--muted"), line = css.getPropertyValue("--line");
  const sx = scale(rs.map((r) => val(r, S.x)), S.lx, L, W - R), sy = scale(rs.map((r) => val(r, S.y)), S.ly, H - B, T);
  g.font = "11px system-ui"; g.strokeStyle = line; g.fillStyle = mut; g.lineWidth = 1;
  let last = -1e9; // grid lines stay; tick labels that would collide (narrow phone charts) are skipped
  for (const v of ticks(sx)) { const x = sx.f(v), lab = fmt(v), w = g.measureText(lab).width; g.beginPath(); g.moveTo(x, T); g.lineTo(x, H - B); g.stroke();
    if (x - w / 2 > last + 6) { g.textAlign = "center"; g.fillText(lab, x, H - B + 14); last = x + w / 2; } }
  last = 1e9;
  for (const v of ticks(sy)) { const y = sy.f(v); g.beginPath(); g.moveTo(L, y); g.lineTo(W - R, y); g.stroke(); if (last - y > 14) { g.textAlign = "right"; g.fillText(fmt(v), L - 6, y + 4); last = y; } }
  g.fillStyle = ink; g.textAlign = "center"; g.font = "600 12px system-ui";
  g.fillText(`${F(S.x)[0]}${F(S.x)[1] ? " [" + F(S.x)[1] + "]" : ""}`, (L + W - R) / 2, H - 8);
  g.save(); g.translate(14, (T + H - B) / 2); g.rotate(-Math.PI / 2); g.fillText(`${F(S.y)[0]}${F(S.y)[1] ? " [" + F(S.y)[1] + "]" : ""}`, 0, 0); g.restore();
  S.pts = rs.map((r) => ({ r, x: sx.f(val(r, S.x)), y: sy.f(val(r, S.y)) }));
  for (const p of S.pts) {
    const c = col(gv(p.r)), hol = CFG.hollow && CFG.hollow(p.r), sel = p.r === S.sel || p.r === S.hov;
    const sh = CFG.shape ? CFG.shape(p.r) : "circle", z = sel ? 6.5 : 4.5; g.beginPath();
    if (sh === "square") g.rect(p.x - z, p.y - z, 2 * z, 2 * z);
    else if (sh === "diamond") { g.moveTo(p.x, p.y - z - 1); g.lineTo(p.x + z + 1, p.y); g.lineTo(p.x, p.y + z + 1); g.lineTo(p.x - z - 1, p.y); g.closePath(); }
    else if (sh === "triangle") { g.moveTo(p.x, p.y - z - 1); g.lineTo(p.x + z + 1, p.y + z); g.lineTo(p.x - z - 1, p.y + z); g.closePath(); }
    else g.arc(p.x, p.y, z, 0, 7);
    g.globalAlpha = hol ? 1 : 0.85; g.lineWidth = sel ? 2.5 : 1.5; g.strokeStyle = c; g.fillStyle = c;
    hol ? g.stroke() : (g.fill(), sel && (g.strokeStyle = ink, g.stroke())); g.globalAlpha = 1;
    if (p.r.checked === false) { g.beginPath(); g.arc(p.x, p.y, z + 3, 0, 7); g.lineWidth = 1.5; g.strokeStyle = "#d61f2c"; g.stroke(); }
  }
  const near = (cx, cy, rad) => { const b = cv.getBoundingClientRect(), mx = cx - b.left, my = cy - b.top; let best = null, bd = rad * rad;
    for (const p of S.pts) { const d = (p.x - mx) ** 2 + (p.y - my) ** 2; if (d < bd) { bd = d; best = p; } } return best; };
  const show = (best, e) => { const tip = $("tip"); S.hov = best && best.r; if (!best) { tip.hidden = true; return; }
    tip.hidden = false; tip.innerHTML = tipOf(best.r) + `<div class="tv">${esc(F(S.x)[0])} ${fmt(val(best.r, S.x))} · ${esc(F(S.y)[0])} ${fmt(val(best.r, S.y))}</div>`;
    tip.style.left = Math.min(e.clientX + 14, innerWidth - tip.offsetWidth - 8) + "px"; tip.style.top = Math.min(e.clientY + 14, innerHeight - tip.offsetHeight - 8) + "px"; };
  cv.onmousemove = (e) => { if (!S.touch) show(near(e.clientX, e.clientY, 10), e); };
  cv.onmouseleave = () => { if (!S.touch) { $("tip").hidden = true; S.hov = null; } };
  // touch / pen: a tap snaps to the nearest point within 28 px, opens the card (a bottom sheet on phones) and pins it
  cv.onpointerdown = (e) => { S.touch = e.pointerType !== "mouse"; S.td = S.touch ? { x: e.clientX, y: e.clientY } : null; };
  cv.onclick = (e) => {
    if (S.td) { const t = S.td; S.td = null; if (Math.hypot(e.clientX - t.x, e.clientY - t.y) > 12) return;
      const best = near(e.clientX, e.clientY, 28); show(best, e); if (best) { S.sel = best.r; $("side").innerHTML = det(S.sel); } draw(); return; }
    if (S.hov) { S.sel = S.hov; $("side").innerHTML = det(S.sel); draw(); } };
  strip();
}
function strip() { // cards of the filtered records in x-axis order: scroll through what the filters left
  if (!CFG.card) return;
  let el = $("strip"); if (!el) { el = document.createElement("div"); el.id = "strip"; document.querySelector(".plot").appendChild(el); }
  const rs = visible().sort((a, b) => (val(a, S.x) ?? Infinity) - (val(b, S.x) ?? Infinity)), fams = CFG.family && S.sm === "fam" && !S.fam;
  const by = new Map(); if (fams) rs.forEach((r) => { const k = CFG.family(r); by.has(k) ? by.get(k).push(r) : by.set(k, [r]); });
  S.strow = fams ? [...by.values()] : rs; const keep = el.querySelector(".sl") ? el.querySelector(".sl").scrollLeft : 0;
  el.innerHTML = `<div class="sh"><b>${fams ? by.size + " families" : rs.length + " " + esc(CFG.noun || "records")}${S.rt ? " · " + ROUTES[S.rt][0].toLowerCase() : ""}</b>${CFG.family ? `<span class="seg"><button data-sm="each" class="${S.sm === "each" || S.fam ? "on" : ""}">Each</button><button data-sm="fam" class="${fams ? "on" : ""}">Families</button></span>` : ""}
    ${S.fam ? `<button class="chip" data-fx>${esc(S.fam)} ✕</button>` : ""}<span>in order of ${esc(F(S.x)[0])} · swipe</span></div>
    <div class="sl">${S.strow.map((x, i) => fams ? `<button class="sc" data-k="${i}">${CFG.card(x[0])}<span class="n">${esc(CFG.family(x[0]))} · ${x.length} ›</span></button>`
      : `<button class="sc${x === S.sel ? " on" : ""}" data-k="${i}">${CFG.card(x)}${buyHTML(x)}</button>`).join("")}</div>`;
  const sl = el.querySelector(".sl"); sl.scrollLeft = keep;
  el.querySelectorAll("[data-sm]").forEach((b) => (b.onclick = () => { S.sm = b.dataset.sm; S.fam = null; strip(); }));
  el.querySelectorAll("[data-fx]").forEach((b) => (b.onclick = () => { S.fam = null; S.sm = "fam"; draw(); }));
  el.querySelectorAll(".sc").forEach((b) => (b.onclick = () => { const x = S.strow[+b.dataset.k];
    if (fams) { S.fam = CFG.family(x[0]); S.sm = "each"; draw(); el.querySelector(".sl").scrollLeft = 0; return; }
    S.sel = x; $("side").innerHTML = det(x); S.stsel = x; draw();
    if (matchMedia("(max-width: 760px)").matches) { const tip = $("tip"); tip.innerHTML = tipOf(x); tip.hidden = false; } }));
  const on = sl.querySelector(".sc.on"); // a point picked on the chart brings its card into view
  if (on && S.sel !== S.stsel) { sl.scrollLeft = on.offsetLeft - sl.offsetLeft - (sl.clientWidth - on.offsetWidth) / 2; S.stsel = S.sel; }
}
function table() {
  const ks = CFG.table, rs = visible();
  $("v-table").innerHTML = `<table><thead><tr><th>${esc(G().label)}</th><th>Maker</th><th>Model</th>${CFG.buy ? "<th>Price</th><th>How to buy</th>" : ""}${ks.map((k) => `<th>${esc(F(k)[0])}${F(k)[1] ? "<br><small>" + esc(F(k)[1]) + "</small>" : ""}</th>`).join("")}<th>Flags</th></tr></thead><tbody>
    ${rs.map((r) => `<tr><td><i class="dot" style="background:${col(gv(r))}"></i>${esc(gv(r))}</td><td>${esc(r.vendor || r.supplier)}</td><td>${esc(r.name || r.part_number)}</td>${CFG.buy ? `<td class="n">${(CFG.buy(r) || {}).price != null ? money(CFG.buy(r).price) + esc(CFG.buy(r).unit || "") : "–"}</td><td><i class="dot" style="background:${RT(r)[1]}"></i>${RT(r)[0]}</td>` : ""}${ks.map((k) => `<td class="n">${fmt(val(r, k))}</td>`).join("")}<td class="fl">${(r.flags || []).filter((f) => /^(implausible|conflict|basis|check)/.test(f)).map(esc).join("<br>")}</td></tr>`).join("")}</tbody></table>`;
}
boot();
