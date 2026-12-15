// humble-bots actuator / motor benchmark explorer. Dumb viewer: every number comes from actuators.json /
// motors_compact.json (build_actuators.py); pictures from thumbs.json (fetch_images.py). No physics here
// except the "Build one" synthesizer, whose formula is in its collapsed note. One code path for both chart
// tabs; what differs per tab lives in TAB (fields.js).
"use strict";
const T = () => TAB[S.tab], FT = () => TAB[S.tab].F;

async function load() {
  const [a, m] = await Promise.all([fetch("actuators.json", { cache: "no-store" }).then((r) => r.json()), fetch("motors_compact.json", { cache: "no-store" }).then((r) => r.json())]);
  S.A = a.actuators; S.meta = a.meta; S.M = m;
  $("stamp").textContent = SHOWN[0] === "motors" ? `${a.meta.n_motors} motors · ${a.meta.built}` : `${a.meta.n_actuators} actuators · ${a.meta.n_vendors} brands · ${a.meta.built}`;
  document.querySelectorAll("#tabs a").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); location.hash = a.dataset.t; }));
  window.addEventListener("hashchange", route); window.addEventListener("resize", () => draw());
  route();
  fetch("thumbs.json", { cache: "no-store" }).then((r) => r.json()).then((t) => { S.img = t; render(true); }).catch(() => {});
}
// window.TABS: the tabs this page shows, first is the default ("actuators,link,sources" on the actuators page,
// "motors,sources" on the motors page, which loads this code through <base>). A cross-link may still open a hidden tab.
const ALL_TABS = ["actuators", "motors", "link", "sources"], SHOWN = (window.TABS || ALL_TABS.join(",")).split(",");
function route() {
  const t = (location.hash || "#" + SHOWN[0]).slice(1);
  S.tab = ALL_TABS.includes(t) ? t : SHOWN[0];
  document.querySelectorAll("#tabs a").forEach((a) => { a.classList.toggle("on", a.dataset.t === S.tab); a.hidden = !SHOWN.includes(a.dataset.t); });
  S.sel = null; S.sort = null; render();
}

// ---------- filter rail ----------
const seg = (k, cur, opts, tip = () => "") => `<div class="seg">${opts.map(([v, l]) => `<button data-${k}="${v}" class="${String(v) === String(cur) ? "on" : ""}" title="${tip(v)}">${l}</button>`).join("")}</div>`;
function filtersHTML() {
  const v = V[S.tab], t = T(), F = t.F, { xk, yk, lx, ly } = axes(), ty = t.type;
  const opt = (sel) => fieldOptions(F, (k) => k, sel);
  const tg = (id, on, tt = "log scale") => `<button class="tg${on ? " on" : ""}" id="${id}" title="${tt}">log</button>`;
  const types = [...new Set([...ty.all, ...t.data().map(ty.key)])].filter((k) => t.data().some((r) => ty.key(r) === k));
  return `<input class="in" type="search" id="q" placeholder="Search brand or model" value="${esc(v.q)}">
  <div><h3>View</h3><div class="seg">${t.presets.map((p, i) => `<button data-p="${i}" class="${i === v.p ? "on" : ""}">${p[0]}</button>`).join("")}</div></div>
  <div><h3>Axes</h3><div class="ax">Y<select id="yk">${opt(yk)}</select>${tg("ly", ly)}</div>${rngHTML(yk, F)}<div class="ax">X<select id="xk">${opt(xk)}</select>${tg("lx", lx)}</div>${rngHTML(xk, F)}</div>
  ${colorSel(t.cats, F, v)}
  <div><h3>${ty.label}</h3><div class="chips">${types.map((c) => `<button class="chip${v.types.has(c) ? " on" : " off"}" data-ty="${esc(c)}"><span class="dot" style="background:var(${ty.col(c)})"></span>${esc(ty.txt(c))}</button>`).join("")}</div></div>
  <div><h3>Buy</h3>${seg("s", v.minSrc, [0, 1, 2, 3].map((s) => [s, s ? BUY[s] + (s < 3 ? "+" : "") : "Any"]), (s) => (+s ? "at least: " + BUY_TIP[s] : "everything"))}</div>
  <div><h3>Motor driver</h3>${seg("drv", v.drv, [["any", "Any"], ["yes", "Built in"], ["no", "None"], ["unk", "?"]])}</div>
  <div><h3>Hollow bore</h3>${seg("hol", v.hol, [["any", "Any"], ["yes", "Hollow"], ["no", "Solid"], ["unk", "?"]])}</div>
  ${S.tab === "actuators" ? `<div><h3>Second encoder</h3>${seg("enc", v.enc, [["any", "Any"], ["yes", "Output"], ["no", "Motor only"], ["unk", "?"]])}</div>` : ""}
  <div class="chips"><button class="chip${v.focus ? " on" : ""}" id="focus" title="${t.hint}">Ø40–130</button><button class="chip${v.hasKm ? " on" : ""}" id="hasKm" title="only rows with a ${F[t.kmKey][0]} (estimates count while ◌ is on)">Has Km</button>
    <button class="chip${S.useEst ? " on" : ""}" id="useEst" title="values estimated from similar ${t.noun}; drawn dashed, hover for how">◌ Estimates</button><button class="chip${v.refd ? " on" : ""}" id="refd" title="your reference design (reference.local.json), unvalidated">◇ Reference</button>
    ${S.tab === "motors" ? `<button class="chip${v.reflect ? " on" : ""}" id="reflect" title="actuator torque and Km ÷ gear ratio">○ Actuators ÷ N</button>` : ""}</div>
  ${S.tab === "motors" ? `<span class="pill warn" title="${esc(S.meta.motor_source || "")}">T5 data</span>` : ""}`;
}
// owner 2026-11-26: show how many rows (under the other filters) have each field, most common first
function fieldOptions(F, val, sel) {
  const rs = rows(), n = rs.length || 1;
  const c = Object.entries(F).map(([k, f]) => [k, f, rs.reduce((a, r) => a + (f[2](r) != null), 0)]).sort((a, b) => b[2] - a[2]);
  const o = ([k, f, m]) => `<option value="${val(k)}"${val(k) === sel ? " selected" : ""}>${f[0]} (${m})</option>`;
  const common = c.filter((x) => x[2] >= n / 2), rare = c.filter((x) => x[2] < n / 2);
  return (common.length ? `<optgroup label="Common · half or more of ${rs.length}">${common.map(o).join("")}</optgroup>` : "") +
    (rare.length ? `<optgroup label="Uncommon">${rare.map(o).join("")}</optgroup>` : "");
}
// owner 2026-11-26: every axis can be limited to a range (e.g. diameter < 50 mm, or 20-75 mm); kept per field
function rngHTML(k, F) {
  const r = V[S.tab].rng[k] || [], u = F[k][1];
  const box = (i, ph) => `<input class="in rng" type="number" step="any" data-rk="${k}" data-ri="${i}" placeholder="${ph}" value="${r[i] ?? ""}" title="${i ? "max" : "min"} ${esc(F[k][0])} [${esc(u)}]">`;
  return `<div class="rngrow">${box(0, "min")}<span>–</span>${box(1, "max")}<span class="u">${esc(u)}</span>${r[0] != null || r[1] != null ? `<button class="tg" data-rclear="${k}" title="clear range">×</button>` : ""}</div>`;
}
const inRange = (v, r) => !r || ((r[0] == null || (v != null && v >= r[0])) && (r[1] == null || (v != null && v <= r[1])));
function colorSel(cats, F, v) {
  const o = (k, l) => `<option value="${k}"${k === v.color ? " selected" : ""}>${l}</option>`;
  return `<div><h3>Colour</h3><div class="ax" style="grid-template-columns:1fr auto"><select id="color"><optgroup label="Category">${cats.map(([k, l]) => o(k, l)).join("")}</optgroup>
    ${fieldOptions(F, (k) => "n:" + k, v.color)}</select><button class="tg" id="lc" title="log colour scale"${v.color.startsWith("n:") ? "" : " hidden"}>log</button></div></div>`;
}
function bindFilters() {
  const v = V[S.tab], on = (id, ev, fn) => $(id) && $(id).addEventListener(ev, fn), again = () => render(true);
  const each = (sel, fn) => document.querySelectorAll(sel).forEach((b) => (b.onclick = () => { fn(b); again(); }));
  each("[data-p]", (b) => { v.p = +b.dataset.p; ["xk", "yk", "lx", "ly"].forEach((k) => delete v[k]); });
  ["xk", "yk"].forEach((k) => on(k, "change", (e) => { v[k] = e.target.value; v.p = -1; again(); }));
  ["lx", "ly"].forEach((k) => on(k, "click", () => { v[k] = !axes()[k]; again(); }));
  on("q", "input", (e) => { v.q = e.target.value; draw(); });
  document.querySelectorAll("[data-rk]").forEach((el) => el.onchange = () => { const k = el.dataset.rk, cur = v.rng[k] || [null, null];
    cur[+el.dataset.ri] = el.value === "" ? null : +el.value; v.rng[k] = cur; if (cur[0] == null && cur[1] == null) delete v.rng[k]; again(); });
  each("[data-rclear]", (b) => delete v.rng[b.dataset.rclear]);
  on("color", "change", (e) => { v.color = e.target.value; v.lc = null; S.thr = { thr: null, held: false }; again(); });
  on("lc", "click", () => { v.lc = !(S.cs && S.cs.log); S.thr = { thr: null, held: false }; draw(); });
  each("[data-hol]", (b) => (v.hol = b.dataset.hol));
  each("[data-drv]", (b) => (v.drv = b.dataset.drv));
  each("[data-enc]", (b) => (v.enc = b.dataset.enc));
  each("[data-s]", (b) => (v.minSrc = +b.dataset.s));
  each("[data-ty]", (b) => { const c = b.dataset.ty; v.types.has(c) ? v.types.delete(c) : v.types.add(c); });
  on("useEst", "click", () => { S.useEst = !S.useEst; again(); });
  ["focus", "refd", "hasKm", "reflect"].forEach((k) => on(k, "click", () => { v[k] = !v[k]; again(); }));
}
function axes() {
  const v = V[S.tab], P = T().presets[Math.max(v.p, 0)];
  return { xk: v.xk || P[1], yk: v.yk || P[2], lx: v.lx ?? !!P[3], ly: v.ly ?? !!P[4] };
}
// hidden groups / rows per tab (sidebar.js); rows(skip) ignores the hides of one group so its list can count them
const HIDE = { actuators: { ids: new Set() }, motors: { ids: new Set() } };
const hiddenOut = (r, skip) => { const h = HIDE[S.tab]; return h.ids.has(r.id) || GROUPS[S.tab].some(([k, , f]) => k !== skip && h[k] && h[k].has(f(r))); };
const TRI = { yes: true, no: false, unk: null };
function rows(skip) {
  const v = V[S.tab], t = T(), F = t.F, q = v.q.trim().toLowerCase(), { xk, yk } = axes();
  const ranged = (r) => [xk, yk].every((k) => !v.rng[k] || inRange(F[k][2](r), v.rng[k]));
  return t.data().filter((r) => { const d = r.derived, ty = t.type.key(r);
    return !hiddenOut(r, skip) && ranged(r) && (!q || `${r.vendor} ${r.name} ${r.vendor_local || ""} ${r.series || ""}`.toLowerCase().includes(q))
      && (v.types.has(ty) || !t.type.all.includes(ty)) && d.sourceability >= v.minSrc && (!v.focus || d.in_focus)
      && (!v.hasKm || F[t.kmKey][2](r) != null)
      && (v.drv === "any" || TRI[v.drv] === (d.driver ?? null)) && (v.hol === "any" || TRI[v.hol] === (d.hollow ?? null))
      && (!isAct(r) || v.enc === "any" || TRI[v.enc] === (d.enc2 ?? null)); });
}

// ---------- colour ----------
const PAL = ["--c-qdd", "--c-cyc", "--c-sw", "--c-high", "--c-dd", "--bad", "--good", "--warn", "--accent"], palMap = {};
function pal(k) { k = k || "?"; if (!(k in palMap)) palMap[k] = PAL[Object.keys(palMap).length % PAL.length]; return cssv(palMap[k]); }
function catOf(r) { // [legend label, colour], same categories on both tabs where they exist
  const c = V[S.tab].color, t = TAB[tabOf(r)], d = r.derived;
  if (c === "type") { const k = t.type.key(r); return [t.type.txt(k), cssv(t.type.col(k))]; }
  if (c === "tq") return TQ_COL(r);
  if (c === "src") return [BUY[d.sourceability], cssv(["--none", "--bad", "--warn", "--good"][d.sourceability])];
  if (c === "hol") { const x = HOL[String(d.hollow ?? null)]; return [x[0], cssv(x[1] ? "--" + x[1] : "--none")]; }
  if (c === "enc") { const x = encOf(r); return [x[0], cssv(x[1] ? "--" + x[1] : "--none")]; }
  if (c === "drv") { const x = drvOf(r); return [x[0], cssv(x[1] ? "--" + x[1] : "--none")]; }
  if (c === "tier") { const [l, col] = t.evidence(r); return [l, cssv(col)]; }
  if (c === "made") return r.made_in ? [madeKey(r), pal("m:" + madeKey(r))] : ["Unknown", cssv("--none")];
  if (c === "clone") { const g = t.clone(r); return g ? [g[0], pal(g[1])] : [S.tab === "motors" ? "?" : "No known twin", cssv("--line")]; }
  return [r.country || "?", pal(r.country)];
}
const colorOf = (r) => { const c = V[S.tab].color; return c.startsWith("n:") ? csColor(S.cs, FT()[c.slice(2)][2](r)) || cssv("--none") : catOf(r)[1]; };
function legendHTML(rs) {
  const v = V[S.tab];
  let h = "";
  if (v.color.startsWith("n:")) h = csLegendHTML(S.cs, rs.length - S.cs.n, fmt, esc);
  else { const items = new Map(); rs.forEach((r) => { const [k, col] = catOf(r); items.set(k, col); }); h = [...items].slice(0, 10).map(([k, col]) => `<span><i style="background:${col}"></i>${esc(k)}</span>`).join(""); }
  if (S.tab === "motors" && v.reflect) h += `<span title="actuator ÷ gear ratio"><i style="border:1.5px solid var(--ink);background:none"></i>÷ N</span>`;
  h += `<span class="buyl" title="fill strength = how easy to buy">${[3, 2, 1, 0].map((s) => `<i style="background:var(--ink);opacity:${BUY_OP[s]}" title="${BUY_TIP[s]}"></i>`).join("")}buy: card → none</span>`;
  if (S.pts.some((p) => p.est && p.est.length)) h += `<span title="value estimated; hover a point for how"><i style="background:none;border:1.6px dashed var(--muted)"></i>estimated</span>`;
  if (v.refd && S.pts.some((p) => p.ref === 1)) h += `<span title="baseline target, unvalidated"><i style="background:none;border:2px solid var(--c-ref);border-radius:1px;transform:rotate(45deg)"></i>Reference</span>`;
  return h;
}

// ---------- chart ----------
function ticks(lo, hi, log) {
  if (log) { const t = []; for (let e = Math.floor(Math.log10(lo)); e <= Math.ceil(Math.log10(hi)); e++) [1, 2, 5].forEach((m) => { const v = m * 10 ** e; if (v >= lo && v <= hi) t.push(v); }); return t; }
  const step = 10 ** Math.floor(Math.log10((hi - lo) / 5 || 1)), m = [1, 2, 5, 10].find((k) => (hi - lo) / (k * step) <= 7) * step, t = [];
  for (let v = Math.ceil(lo / m) * m; v <= hi; v += m) t.push(+v.toPrecision(6)); return t;
}
// actuators drawn on the motor chart, divided by their ratio (hollow rings)
const REFLECT = { T_peak_Nm: (r) => r.derived.T_motor_side_Nm, Km: (r) => AF.Km_motor[2](r), OD_mm: own("OD_mm"), mass_g: own("mass_g"), L_mm: own("L_mm"), price_usd: own("price_usd") };
function draw() {
  if (!TAB[S.tab]) return;
  const svg = $("svg"), box = $("chart").getBoundingClientRect(), W = Math.max(box.width - 16, 200), H = Math.max(box.height - 16, 160);
  const v = V[S.tab], F = FT(), { xk, yk, lx, ly } = axes(), rs = rows(), fx = F[xk][2], fy = F[yk][2];
  const ck = v.color.startsWith("n:") ? v.color.slice(2) : null, fc = ck && F[ck][2];
  S.cs = ck ? csMake(ck, F[ck][0], F[ck][1], rs.map(fc), v.lc) : null;
  if (ck && $("lc")) { $("lc").classList.toggle("on", !!S.cs.log); $("lc").disabled = !S.cs.canLog; }
  let pts = rs.map((r) => ({ r, x: fx(r), y: fy(r), c: colorOf(r), cv: fc ? fc(r) ?? null : undefined, est: [xk, yk, ck].filter((k) => k && isEst(r, k)) })).filter((p) => p.x > 0 && p.y > 0);
  if (ck) pts.sort((a, b) => (b.cv == null) - (a.cv == null));
  if (v.color === "tq") pts.sort((a, b) => /TQ/.test(a.r.vendor) - /TQ/.test(b.r.vendor));
  if (S.tab === "motors" && v.reflect && REFLECT[xk] && REFLECT[yk])
    S.A.forEach((r) => { const x = REFLECT[xk](r), y = REFLECT[yk](r); if (x > 0 && y > 0) pts.unshift({ r, x, y, c: cssv("--muted"), hollow: 1 }); });
  const ref = S.tab === "motors" ? S.meta.reference_motor : S.meta.reference;
  if (v.refd && ref) { const z = { ...ref, derived: {} }, x = F[xk][2](z), y = F[yk][2](z); if (x > 0 && y > 0) pts.push({ r: ref, x, y, ref: 1 }); }
  if (S.ghost && S.tab === "actuators") { const g = S.ghost, x = AF[xk][2](g), y = AF[yk][2](g); if (x > 0 && y > 0) pts.push({ r: g, x, y, ref: 2 }); }
  const L = 52, R = 12, Tp = 10, B = 36, pw = W - L - R, ph = H - Tp - B;
  const ext = (k, log) => { const a = pts.map((p) => p[k]); if (!a.length) return [1, 10]; let lo = Math.min(...a), hi = Math.max(...a); if (log) { lo /= 1.25; hi *= 1.25; } else { const pad = (hi - lo) * 0.06 || 1; lo = Math.max(0, lo - pad); hi += pad; } return [lo, hi]; };
  const [x0, x1] = ext("x", lx), [y0, y1] = ext("y", ly);
  const sx = (a) => L + pw * (lx ? Math.log(a / x0) / Math.log(x1 / x0) : (a - x0) / (x1 - x0));
  const sy = (a) => Tp + ph * (1 - (ly ? Math.log(a / y0) / Math.log(y1 / y0) : (a - y0) / (y1 - y0)));
  let g = "", last = -1e9; // skip labels that would collide; grid lines stay
  ticks(x0, x1, lx).forEach((t) => { const X = sx(t), lab = fmt(t), ok = X - last > lab.length * 6.5 + 8; if (ok) last = X; g += `<line class="grid" x1="${X}" x2="${X}" y1="${Tp}" y2="${Tp + ph}"/>${ok ? `<text x="${X}" y="${Tp + ph + 15}" text-anchor="middle">${lab}</text>` : ""}`; });
  last = 1e9;
  ticks(y0, y1, ly).forEach((t) => { const Y = sy(t), ok = last - Y > 14; if (ok) last = Y; g += `<line class="grid" x1="${L}" x2="${L + pw}" y1="${Y}" y2="${Y}"/>${ok ? `<text x="${L - 7}" y="${Y + 3.5}" text-anchor="end">${fmt(t)}</text>` : ""}`; });
  g += `<text class="axl" x="${L + pw / 2}" y="${H - 4}" text-anchor="middle">${F[xk][0]} · ${F[xk][1]}</text>`;
  g += `<text class="axl" transform="translate(12 ${Tp + ph / 2}) rotate(-90)" text-anchor="middle">${F[yk][0]} · ${F[yk][1]}</text>`;
  pts.forEach((p, i) => {
    const X = sx(p.x), Y = sy(p.y), sel = S.sel && p.r.id === S.sel.id;
    if (p.ref) g += `<rect class="pt" data-i="${i}" x="${X - 7}" y="${Y - 7}" width="14" height="14" rx="2" transform="rotate(45 ${X} ${Y})" fill="${cssv("--panel")}" stroke="${p.ref === 1 ? cssv("--c-ref") : cssv("--accent")}" stroke-width="2.2"${p.ref === 2 ? ' stroke-dasharray="3 2"' : ""}/>`;
    else if (p.hollow) g += `<circle class="pt" data-i="${i}" cx="${X}" cy="${Y}" r="4" fill="none" stroke="${p.c}" stroke-width="1.2" opacity=".55"/>`;
    else if (p.cv === null) g += `<circle class="pt" data-i="${i}" cx="${X}" cy="${Y}" r="3" fill="none" stroke="${cssv("--none")}" stroke-width="1.1" opacity=".6"/>`;
    else if (p.est && p.est.length) g += `<circle class="pt" data-i="${i}" cx="${X}" cy="${Y}" r="${sel ? 7.5 : 5}" fill="${p.c}" fill-opacity="${(0.45 * buyOp(p.r)).toFixed(2)}" stroke="${sel ? cssv("--ink") : p.c}" stroke-width="${sel ? 2.5 : 1.6}" stroke-dasharray="2.2 1.6"/>`;
    else g += `<circle class="pt" data-i="${i}" cx="${X}" cy="${Y}" r="${sel ? 7.5 : 5}" fill="${p.c}" fill-opacity="${buyOp(p.r)}" stroke="${sel ? cssv("--ink") : cssv("--panel")}" stroke-width="${sel ? 2.5 : 1}"/>`;
  });
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.innerHTML = g;
  S.pts = pts; $("legend").innerHTML = legendHTML(rs);
  if (S.cs && S.cs.n) bindColorBar(S.cs, S.thr, applyThr, fmt); else S.thr = { thr: null, held: false };
  const tip = $("tip");
  svg.onmousemove = (e) => { const i = e.target.dataset && e.target.dataset.i; if (i == null) { tip.hidden = true; return; } const p = pts[+i];
    tip.innerHTML = tipHTML(p, xk, yk, ck); tip.hidden = false;
    const cb = $("chart").getBoundingClientRect(), tw = 220, th = tip.offsetHeight; let x = e.clientX - cb.left + 14, y = e.clientY - cb.top + 14;
    if (x + tw > cb.width - 6) x = e.clientX - cb.left - tw - 14; if (y + th > cb.height - 6) y = Math.max(6, cb.height - th - 6);
    tip.style.left = x + "px"; tip.style.top = y + "px"; };
  svg.onmouseleave = () => (tip.hidden = true);
  svg.onclick = (e) => { const i = e.target.dataset && e.target.dataset.i; if (i == null) return; const p = pts[+i]; if (p.ref) return; p.hollow ? openOther(p.r) : select(p.r); };
  applyThr(); table(rs);
}
function tipHTML(p, xk, yk, ck) {
  const r = p.r, F = FT(), im = p.ref ? null : imgOf(r), row = (k) => { const v = k === xk ? p.x : k === yk ? p.y : F[k][2](r), e = isEst(r, k) ? r.est[k] : null;
    return v == null ? "" : `<dt>${F[k][3]}</dt><dd>${e ? "≈ " : ""}${fmt(v)} ${F[k][1]}${e ? ` <span class="v">±${e.err_pct}%</span>` : ""}</dd>`; };
  const estNote = p.hollow || p.ref ? "" : [...new Set([xk, yk, ck].filter((k) => k && isEst(r, k)))].map((k) => `<div class="estn"><b>≈ ${F[k][3]}</b> ${esc(r.est[k].how)}</div>`).join("");
  const ks = [...new Set([yk, xk, ck, "price_usd"].filter(Boolean))].slice(0, 4);
  const d = r.derived || {}, sub = p.ref === 1 ? "baseline, unvalidated" : `${esc(r.vendor || "")}${p.hollow ? " · actuator ÷ ratio · click to open" : ""}${!p.hollow && !p.ref && d.driver != null ? " · " + drvOf(r)[0].toLowerCase() : ""}${!p.hollow && !p.ref && d.hollow ? " · hollow" : ""}`;
  return `${im ? `<img src="${im}" alt="">` : ""}<div class="tt"><b>${p.ref === 1 ? "Reference" : esc(r.name)}</b><span class="v">${sub}</span><dl class="kv">${p.hollow ? `<dt>${F[xk][3]}</dt><dd>${fmt(p.x)}</dd><dt>${F[yk][3]}</dt><dd>${fmt(p.y)}</dd>` : ks.map(row).join("")}</dl>${estNote}</div>`;
}
function applyThr() { // dim points failing the colour-bar threshold; returns how many pass
  const t = S.thr.thr; let n = 0;
  document.querySelectorAll("#svg .pt").forEach((el) => { const p = S.pts[+el.dataset.i]; if (!p || p.ref || p.cv === undefined) return;
    const ok = t == null || csPass(S.cs, t, p.cv); n += t != null && ok; el.style.opacity = ok ? "" : "0.07"; });
  return n;
}

// ---------- table (columns per tab in TAB.cols; one renderer) ----------
const SPECIAL = {
  name: (r) => r.vendor + " " + r.name, type: (r) => T().type.key(r), src: (r) => r.derived.sourceability, made: (r) => (r.made_in ? madeKey(r) : null),
  drv: (r) => (r.derived.driver == null ? 0.5 : +r.derived.driver), enc: (r) => (r.derived.enc2 == null ? 0.5 : +r.derived.enc2), hol: (r) => (r.derived.hollow ? r.derived.bore_any_mm || 1 : r.derived.hollow === false ? 0 : -1),
};
const colVal = (r, k) => (SPECIAL[k] ? SPECIAL[k](r) : FT()[k] ? FT()[k][2](r) : r[k]);
const isNumCol = (k) => !!FT()[k];
function cellHTML(r, k) {
  const ty = T().type;
  if (k === "img") return `<td class="th">${thumb(r)}</td>`;
  if (k === "name") return `<td><small>${esc(r.vendor)}</small>${esc(r.name)}</td>`;
  if (k === "type") { const c = ty.key(r); return `<td><span class="dot" style="background:var(${ty.col(c)})"></span> ${esc(ty.txt(c))}</td>`; }
  if (k === "hol") { const x = holOf(r); return `<td title="${x[2]}"><span class="pill ${x[1]}">${r.derived.hollow ? (r.derived.bore_any_mm ? "Ø" + fmt(r.derived.bore_any_mm) : "✓") : r.derived.hollow === false ? "—" : "?"}</span></td>`; }
  if (k === "enc") { const x = encOf(r); return `<td title="${x[2]}"><span class="pill ${x[1]}">${r.derived.enc2 ? "✓" : r.derived.enc2 === false ? "—" : "?"}</span></td>`; }
  if (k === "drv") { const x = drvOf(r); return `<td title="${x[2]}"><span class="pill ${x[1]}">${x[0] === "Driver" ? "✓" : x[0] === "No driver" ? "—" : "?"}</span></td>`; }
  if (k === "src") { const s = r.derived.sourceability; return `<td title="${BUY_TIP[s]}"><span class="pill ${BUY_CLS[s]}">${BUY[s]}</span></td>`; }
  const v = colVal(r, k);
  if (isNumCol(k)) { const e = isEst(r, k); return `<td class="n${e ? " est" : ""}"${e ? ` title="${esc(r.est[k].how)}"` : ""}>${v == null ? "—" : (e ? "≈" : "") + fmt(v)}</td>`; }
  return `<td>${esc(v ?? "—")}</td>`;
}
function table(rs) {
  const cols = T().cols, label = (k) => (k === "img" ? "" : k === "type" ? T().type.label : COL_LABEL[k] || FT()[k][3]);
  let data = rs.slice();
  if (S.sort) { const [k, d] = S.sort; data.sort((a, b) => { const x = colVal(a, k), y = colVal(b, k); return (x == null) - (y == null) || (x < y ? -d : x > y ? d : 0); }); }
  $("tbl").innerHTML = `<thead><tr>${cols.map((k) => `<th data-k="${k}"${isNumCol(k) ? ' class="n"' : ""}>${label(k)}${S.sort && S.sort[0] === k ? (S.sort[1] > 0 ? " ↑" : " ↓") : ""}</th>`).join("")}</tr></thead><tbody>` +
    data.map((r) => `<tr data-id="${esc(r.id)}"${S.sel && S.sel.id === r.id ? ' class="sel"' : ""}>${cols.map((k) => cellHTML(r, k)).join("")}</tr>`).join("") + "</tbody>";
  $("tbl").querySelectorAll("th").forEach((th) => th.onclick = () => { const k = th.dataset.k; if (k === "img") return; S.sort = S.sort && S.sort[0] === k ? [k, -S.sort[1]] : [k, isNumCol(k) ? -1 : 1]; table(rs); });
  $("tbl").querySelectorAll("tbody tr").forEach((tr) => tr.onclick = () => select(T().data().find((r) => r.id === tr.dataset.id)));
}
function select(r) { S.sel = r; detail(r); draw(); }
// open a record that lives on the other tab (a reflected actuator, a related motor)
function openOther(r) { if (!r) return; const t = tabOf(r); if (t !== S.tab) { history.replaceState(null, "", location.pathname + location.search + "#" + t); route(); } select(r); }
