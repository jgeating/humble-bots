// Workstation utilization dashboard: fetches /api/data and draws everything as plain SVG. No libraries.
"use strict";
const $ = (s) => document.querySelector(s);
const NS = "http://www.w3.org/2000/svg";
let RANGE = "7d", DATA = null;
try { RANGE = localStorage.getItem("simdash-range") || "7d"; } catch (e) { /* storage blocked */ }

const el = (tag, attrs = {}, text) => {
  const n = tag.startsWith("svg:") ? document.createElementNS(NS, tag.slice(4)) : document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
  if (text !== undefined) n.textContent = text;
  return n;
};
const fmt = (x, d = 0) => (x === null || x === undefined || Number.isNaN(x)) ? "–" : Number(x).toFixed(d);
const hm = (s) => s === null || s === undefined ? "–" : s < 90 ? `${Math.round(s)} s` : s < 5400 ? `${Math.round(s / 60)} min` : `${(s / 3600).toFixed(1)} h`;
const when = (t, withDay = true) => !t ? "–" : new Date(t * 1000).toLocaleString([], withDay
  ? { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" } : { hour: "2-digit", minute: "2-digit" });
const css = (v) => getComputedStyle(document.documentElement).getPropertyValue(v).trim();

// ---------- time chart: one y-axis, filled "allocated" area, lines, crosshair tooltip ----------
function timeChart(box, d, opt) {
  box.replaceChildren();
  const W = Math.max(280, box.clientWidth), H = 190, L = 38, R = 8, T = 8, B = 22;
  const t = d.series.t, n = t.length, t0 = t[0], t1 = t[n - 1] + d.bucket_s;
  const vmax = Math.max(opt.ymax || 0, ...opt.series.flatMap((s) => s.values.filter((v) => v !== null)));
  const step = niceStep(vmax / 4), ymax = Math.max(step, Math.ceil(vmax / step) * step);
  const X = (x) => L + (x - t0) / (t1 - t0) * (W - L - R), Y = (y) => T + (1 - y / ymax) * (H - T - B);
  const svg = el("svg:svg", { viewBox: `0 0 ${W} ${H}`, height: H, role: "img", "aria-label": opt.label });
  for (let y = 0; y <= ymax + 1e-9; y += step) {
    svg.append(el("svg:line", { x1: L, x2: W - R, y1: Y(y), y2: Y(y), stroke: y === 0 ? css("--axis") : css("--grid") }));
    svg.append(el("svg:text", { x: L - 6, y: Y(y) + 4, "text-anchor": "end" }, fmt(y, step < 1 ? 1 : 0)));
  }
  for (const [x, label] of timeTicks(t0, t1)) {
    svg.append(el("svg:text", { x: X(x), y: H - 6, "text-anchor": "middle" }, label));
  }
  if (opt.ref) {
    svg.append(el("svg:line", { x1: L, x2: W - R, y1: Y(opt.ref), y2: Y(opt.ref), stroke: css("--muted"), "stroke-dasharray": "4 4" }));
  }
  for (const s of opt.series) {
    const segs = []; let cur = [];
    s.values.forEach((v, i) => { if (v === null) { if (cur.length) segs.push(cur); cur = []; } else cur.push([X(t[i] + d.bucket_s / 2), Y(v)]); });
    if (cur.length) segs.push(cur);
    for (const seg of segs) {
      const line = seg.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)},${p[1].toFixed(1)}`).join("");
      if (s.fill) svg.append(el("svg:path", { d: `${line}L${seg[seg.length - 1][0]},${Y(0)}L${seg[0][0]},${Y(0)}Z`, fill: css(s.color), "fill-opacity": 0.28 }));
      svg.append(el("svg:path", { d: line, fill: "none", stroke: css(s.color), "stroke-width": s.fill ? 1.25 : 2, "stroke-linejoin": "round" }));
    }
  }
  const hair = el("svg:line", { y1: T, y2: H - B, stroke: css("--text-secondary"), "stroke-width": 1, visibility: "hidden" });
  svg.append(hair);
  const hit = el("svg:rect", { x: L, y: 0, width: W - L - R, height: H, fill: "transparent" });
  svg.append(hit);
  const tip = el("div", { class: "tip" });
  box.append(svg, tip);
  hit.addEventListener("pointermove", (e) => {
    const r = svg.getBoundingClientRect(), px = (e.clientX - r.left) * W / r.width;
    const i = Math.max(0, Math.min(n - 1, Math.floor((t0 + (px - L) / (W - L - R) * (t1 - t0) - t0) / d.bucket_s)));
    const x = X(t[i] + d.bucket_s / 2);
    hair.setAttribute("x1", x); hair.setAttribute("x2", x); hair.setAttribute("visibility", "visible");
    tip.replaceChildren(el("div", { class: "t" }, when(t[i])));
    for (const s of opt.series) {
      const row = el("div"); const k = el("span", { class: "k", style: `--c:var(${s.color})` });
      row.append(k, el("b", {}, `${fmt(s.values[i], opt.dp ?? 1)}${opt.unit || ""}`), document.createTextNode(` ${s.name}`));
      tip.append(row);
    }
    if (opt.extra) for (const line of opt.extra(i)) tip.append(el("div", { class: "t" }, line));
    tip.style.display = "block";
    const left = x * r.width / W; tip.style.left = `${left > r.width / 2 ? left - tip.offsetWidth - 12 : left + 12}px`; tip.style.top = "8px";
  });
  hit.addEventListener("pointerleave", () => { hair.setAttribute("visibility", "hidden"); tip.style.display = "none"; });
}
function niceStep(raw) {
  if (raw <= 0) return 1;
  const p = 10 ** Math.floor(Math.log10(raw)), m = raw / p;
  return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 2.5 ? 2.5 : m <= 5 ? 5 : 10) * p;
}
function timeTicks(t0, t1) {
  const span = t1 - t0, hours = [1, 2, 3, 6, 12, 24, 48, 168].find((h) => span / (h * 3600) <= 7) || 336, out = [];
  const step = hours * 3600, tz = new Date().getTimezoneOffset() * 60;
  for (let x = Math.ceil((t0 - tz) / step) * step + tz; x < t1; x += step) {
    out.push([x, hours < 24 ? when(x, false) : new Date(x * 1000).toLocaleDateString([], { month: "short", day: "numeric" })]);
  }
  return out;
}

// ---------- horizontal bars: core-hours per job family ----------
function familyBars(box, d) {
  box.replaceChildren();
  const fam = {};
  for (const j of d.jobs) {
    if (!j.start) continue;
    const a = Math.max(j.start, d.since), b = j.end || d.now;
    if (b <= a) continue;
    const key = j.name.split(/[-_]/)[0] || j.name;
    fam[key] = (fam[key] || 0) + j.cores * (b - a) / 3600;
  }
  let rows = Object.entries(fam).sort((a, b) => b[1] - a[1]);
  if (rows.length > 7) rows = [...rows.slice(0, 6), ["other", rows.slice(6).reduce((s, r) => s + r[1], 0)]];
  if (!rows.length) { box.append(el("p", { class: "note" }, "No jobs ran in this range.")); return; }
  const W = Math.max(280, box.clientWidth), rowH = 26, LBL = 120, H = rows.length * rowH + 4, max = rows[0][1];
  const svg = el("svg:svg", { viewBox: `0 0 ${W} ${H}`, height: H, role: "img", "aria-label": "Core-hours by job family" });
  rows.forEach(([name, v], i) => {
    const y = i * rowH + 4, w = Math.max(2, (W - LBL - 70) * v / max);
    svg.append(el("svg:text", { x: LBL - 8, y: y + 13, "text-anchor": "end", style: `fill:${css("--text-secondary")}` }, name));
    const bar = el("svg:rect", { x: LBL, y: y + 2, width: w, height: rowH - 10, rx: 4, fill: css("--series-1") });
    bar.append(el("svg:title", {}, `${name}: ${fmt(v, 1)} core-hours`));
    svg.append(bar, el("svg:text", { x: LBL + w + 6, y: y + 13 }, `${fmt(v, v < 10 ? 1 : 0)} core-h`));
  });
  box.append(svg);
}

// ---------- tiles and verdict ----------
function tile(label, value, detail) {
  const t = el("div", { class: "card tile" });
  t.append(el("div", { class: "l" }, label), el("div", { class: "v num" }, value), el("div", { class: "d" }, detail || ""));
  return t;
}
function tiles(d) {
  const k = d.kpi, nd = d.node, temp = d.health?.temperatures_c?.["k10temp/Tctl"];
  $("#tiles").replaceChildren(
    tile("Cores in use now", `${nd.cores_alloc} / ${nd.cores}`, `${fmt(nd.mem_alloc_mb / 1024, 0)} of ${fmt(nd.mem_mb / 1024, 0)} GB requested`),
    tile("Allocated", `${fmt(k.alloc_pct)} %`, `${fmt(k.alloc_core_h)} of ${fmt(k.capacity_core_h)} core-hours`),
    tile("Busy", `${fmt(k.busy_pct)} %`, `cores actually computing, over ${fmt(k.busy_cover_h)} h recorded`),
    tile("Completely idle", `${fmt(k.idle_h, 1)} h`, `of ${fmt(k.hours, 1)} h in this range`),
    tile("Jobs waited for cores", `${fmt(k.backlog_h, 1)} h`, k.res_wait_max_min === null ? "no jobs started" : `longest wait ${fmt(k.res_wait_max_min)} min`),
    tile("Jobs finished", `${k.jobs_done}`, `${k.jobs_failed} failed or timed out`),
    tile("CPU temperature", temp ? `${fmt(temp)} °C` : "–", d.health?.ok ? "health check OK" : "health check reports a problem"),
  );
}
function verdict(d) {
  const k = d.kpi, s = d.series, cores = d.node.cores, out = [];
  let chainIdle = 0;
  s.t.forEach((_, i) => { if (s.wait_dep[i] > 0.05 && s.wait_res[i] < 0.05 && s.alloc[i] <= cores - 4) chainIdle += d.bucket_s / 3600; });
  if (k.alloc_pct !== null) {
    out.push(k.alloc_pct < 50
      ? `Jobs held the cores ${fmt(k.alloc_pct)} % of the time, so the machine has spare capacity: more cores would not raise throughput yet.`
      : `Jobs held the cores ${fmt(k.alloc_pct)} % of the time: the machine is well used.`);
  }
  out.push(k.backlog_h > 0.1 * k.hours
    ? `Jobs waited for free cores ${fmt(k.backlog_h, 1)} h of ${fmt(k.hours, 1)} h: demand exceeded the machine, so more cores would shorten the queue.`
    : `Jobs almost never waited for cores (${fmt(k.backlog_h, 1)} h): the queue is not the bottleneck.`);
  if (chainIdle > 0.5) out.push(`${fmt(chainIdle, 1)} h had 4 or more cores free while queued jobs waited only on another job finishing. Submitting independent cases without --after would use those cores today, for free.`);
  if (k.busy_pct !== null && k.alloc_pct && k.busy_pct < 0.7 * k.alloc_pct) out.push(`Cores were busy only ${fmt(k.busy_pct)} % against ${fmt(k.alloc_pct)} % allocated: jobs ask for more cores than they use.`);
  const ul = el("ul"); out.forEach((x) => ul.append(el("li", {}, x)));
  $("#verdict").replaceChildren(el("b", {}, "Reading this range"), ul);
}

// ---------- tables ----------
const STATUS = { COMPLETED: "--good", RUNNING: "--series-1", PENDING: "--muted", FAILED: "--critical", TIMEOUT: "--critical", OUT_OF_MEMORY: "--critical", CANCELLED: "--warning", NODE_FAIL: "--critical" };
function status(state) {
  const s = el("span", { class: "status" }); s.append(el("i", { style: `--c:var(${STATUS[state] || "--muted"})` }), document.createTextNode(state.toLowerCase().replace(/_/g, " ")));
  return s;
}
function table(t, head, rows) {
  const tr = el("tr"); head.forEach(([h, r]) => tr.append(el("th", r ? { class: "r" } : {}, h)));
  const thead = el("thead"); thead.append(tr);
  const body = el("tbody");
  rows.forEach((row) => { const r = el("tr"); row.forEach((c, i) => { const td = el("td", head[i][1] ? { class: "r num" } : {}); c instanceof Node ? td.append(c) : (td.textContent = c); r.append(td); }); body.append(r); });
  t.replaceChildren(thead, body);
}
function queueTable(d) {
  $("#nowsub").textContent = `${d.queue.filter((q) => q.state === "RUNNING").length} running, ${d.queue.filter((q) => q.state === "PENDING").length} queued; node ${String(d.node.state || "").toLowerCase()}`;
  const byId = Object.fromEntries(d.jobs.map((j) => [j.id, j]));
  table($("#t-queue"), [["Job"], ["Name"], ["State"], ["Cores", 1], ["Memory", 1], ["Running for", 1], ["CPU use", 1], ["Peak memory", 1], ["Waiting on"]],
    d.queue.map((q) => { const j = byId[q.id] || {}; return [String(q.id), q.name, status(q.state), String(q.cores), q.mem, q.state === "RUNNING" ? q.elapsed : "–",
      j.cpu_eff ? `${fmt(100 * j.cpu_eff)} %` : "–", j.mem_peak_mb ? `${fmt(j.mem_peak_mb / 1024, 1)} GB` : "–",
      q.state === "PENDING" ? (q.reason === "Dependency" ? q.dependency.replace("(unfulfilled)", "") : q.reason.toLowerCase()) : ""]; }));
  if (!d.queue.length) $("#t-queue").replaceChildren(el("caption", { class: "note" }, "Nothing running or queued."));
}
function jobTable(d) {
  const rows = [...d.jobs].reverse().map((j) => {
    const wait = j.start ? j.start - j.submit : null;
    return [String(j.id), j.name, status(j.state), when(j.submit), hm(wait), j.start ? hm(j.end ? j.end - j.start : d.now - j.start) : "–",
      String(j.cores), j.cpu_eff ? `${fmt(100 * j.cpu_eff)} %` : "–",
      j.mem_peak_mb ? `${fmt(j.mem_peak_mb / 1024, 1)} / ${fmt(j.req_mem_mb / 1024, 0)} GB` : `– / ${fmt(j.req_mem_mb / 1024, 0)} GB`];
  });
  table($("#t-jobs"), [["Job"], ["Name"], ["State"], ["Submitted"], ["Waited", 1], ["Ran", 1], ["Cores", 1], ["CPU use", 1], ["Memory peak / asked", 1]], rows);
}

// ---------- scaling and upgrade estimates ----------
const OPTIONS = [   // same workstation (WRX80 socket); bandwidth model in the note below the table
  { name: "Today: 3945WX (12 cores, 2 CCDs), DDR4-2400", cores: 12, ccds: 2, mts: 2400 },
  { name: "Same CPU, DDR4-3200 memory", cores: 12, ccds: 2, mts: 3200 },
  { name: "3975WX / 5975WX (32 cores, 4 CCDs), DDR4-2400", cores: 32, ccds: 4, mts: 2400 },
  { name: "3975WX / 5975WX, DDR4-3200", cores: 32, ccds: 4, mts: 3200 },
  { name: "3995WX / 5995WX (64 cores, 8 CCDs), DDR4-3200", cores: 64, ccds: 8, mts: 3200 },
];
const bwCap = (o) => Math.min(8 * o.mts * 8 / 1000, o.ccds * 16 * o.mts / 1000);   // DRAM limit vs CCD-link limit, GB/s
function amdahl(points) {
  const base = points[0], sp = points.map((p) => ({ n: p.cores, s: base.wall_s * base.cores / p.wall_s }));
  let num = 0, den = 0;
  for (const p of sp) { const a = 1 / p.s - 1 / p.n, b = 1 - 1 / p.n; num += a * b; den += b * b; }
  const f = den ? Math.max(0, num / den) : 0;
  return { serial: f, S: (n) => 1 / (f + (1 - f) / n), sp };
}
function xyChart(box, opt) {
  const W = Math.max(260, box.clientWidth), H = 180, L = 38, R = 10, T = 8, B = 26;
  const xmax = opt.xmax, ymax = opt.ymax;
  const X = (x) => L + x / xmax * (W - L - R), Y = (y) => T + (1 - y / ymax) * (H - T - B);
  const svg = el("svg:svg", { viewBox: `0 0 ${W} ${H}`, height: H, role: "img", "aria-label": opt.label });
  const ys = niceStep(ymax / 4);
  for (let y = 0; y <= ymax + 1e-9; y += ys) {
    svg.append(el("svg:line", { x1: L, x2: W - R, y1: Y(y), y2: Y(y), stroke: y === 0 ? css("--axis") : css("--grid") }), el("svg:text", { x: L - 6, y: Y(y) + 4, "text-anchor": "end" }, fmt(y)));
  }
  for (let x = 0; x <= xmax; x += 2) svg.append(el("svg:text", { x: X(x), y: H - 10, "text-anchor": "middle" }, String(x)));
  svg.append(el("svg:text", { x: W - R, y: H, "text-anchor": "end" }, "cores"));
  for (const s of opt.lines) {
    const d = s.pts.map((p, i) => `${i ? "L" : "M"}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join("");
    svg.append(el("svg:path", { d, fill: "none", stroke: css(s.color), "stroke-width": 2, ...(s.dash ? { "stroke-dasharray": "4 4" } : {}) }));
  }
  for (const p of opt.points) {
    const c = el("svg:circle", { cx: X(p[0]), cy: Y(p[1]), r: 4.5, fill: css("--series-1"), stroke: css("--surface-1"), "stroke-width": 2 });
    c.append(el("svg:title", {}, `${p[0]} cores: ${fmt(p[1], 1)}${opt.unit}`));
    svg.append(c);
  }
  box.append(svg);
}
function scaling(d) {
  const box = $("#scaling"); box.replaceChildren();
  const sc = d.scaling;
  if (!sc) { box.append(el("p", { class: "note" }, "Not measured yet. Submit the benchmark when the machine is free: sim submit sim/dash --cores 10 --mem 40G --name scaling -- python3 inputs/scaling.py")); return; }
  const fit = amdahl(sc.solve.points), bw = sc.bandwidth.points, bwNow = Math.max(...bw.map((p) => p.gbs));
  const grid = el("div", { class: "grid two" });
  const a = el("div"), b = el("div");
  a.append(el("h2", {}, "One solve: speed-up vs cores"), el("div", { class: "sub" }, `${sc.solve.benchmark}, ${(sc.solve.unknowns / 1e6).toFixed(2)} M unknowns; serial fraction fitted ${fmt(100 * fit.serial, 1)} %`));
  const la = el("div", { class: "legend" }); la.append(el("span", { style: "--c:var(--series-1)" }, "measured"), el("span", { style: "--c:var(--series-2)" }, "Amdahl fit"), el("span", { class: "dash", style: "--c:var(--muted)" }, "perfect scaling"));
  const ca = el("div", { class: "chart" }); a.append(la, ca);
  b.append(el("h2", {}, "Memory bandwidth vs cores (GB/s)"), el("div", { class: "sub" }, `${sc.bandwidth.kind}; peak ${fmt(bwNow)} GB/s of ${fmt(d.hardware.mem_bw_theory_gbs)} GB/s theoretical`));
  const lb = el("div", { class: "legend" }); lb.append(el("span", { style: "--c:var(--series-1)" }, "measured"), el("span", { class: "dash", style: "--c:var(--muted)" }, "DRAM theoretical"));
  const cb = el("div", { class: "chart" }); b.append(lb, cb);
  grid.append(a, b); box.append(grid);
  const xmax = 12, curve = Array.from({ length: 23 }, (_, i) => [1 + i / 2, fit.S(1 + i / 2)]);
  xyChart(ca, { label: "Speed-up vs cores", xmax, ymax: xmax, unit: "×", points: fit.sp.map((p) => [p.n, p.s]),
    lines: [{ pts: [[1, 1], [xmax, xmax]], color: "--muted", dash: 1 }, { pts: curve, color: "--series-2" }] });
  xyChart(cb, { label: "Memory bandwidth vs cores", xmax, ymax: Math.ceil(d.hardware.mem_bw_theory_gbs / 20) * 20, unit: " GB/s",
    points: bw.map((p) => [p.cores, p.gbs]), lines: [{ pts: [[0, d.hardware.mem_bw_theory_gbs], [xmax, d.hardware.mem_bw_theory_gbs]], color: "--muted", dash: 1 }] });
  const cal = bwNow / bwCap(OPTIONS[0]), now = OPTIONS[0];
  const tbl = el("table");
  table(tbl, [["Upgrade (est.)"], ["Slurm cores", 1], ["Bandwidth GB/s", 1], ["One compute-bound job", 1], ["One bandwidth-bound job", 1], ["Many independent jobs", 1]],
    OPTIONS.map((o) => { const n = o.cores - 2, bwr = bwCap(o) / bwCap(now);
      return [o.name, String(n), fmt(bwCap(o) * cal), `${fmt(fit.S(n) / fit.S(now.cores - 2), 2)}×`, `${fmt(bwr, 2)}×`, `${fmt(Math.min(n / (now.cores - 2), bwr), 1)}–${fmt(n / (now.cores - 2), 1)}×`]; }));
  const wrap = el("div", { class: "scroll", style: "margin-top:12px" }); wrap.append(tbl); box.append(wrap);
  const det = el("details"); det.append(el("summary", {}, "How these estimates are made"));
  det.append(el("p", { class: "note" }, `Compute-bound: the Amdahl fit above, evaluated at the new core count (2 cores always stay reserved). Bandwidth-bound: the ratio of usable memory bandwidth. Usable bandwidth is the smaller of the DRAM limit (8 channels × transfer rate × 8 bytes) and the CPU-chiplet link limit (about 32 bytes per fabric clock per CCD, fabric clock = half the transfer rate), scaled by what this machine measured against its own limit (${fmt(100 * cal)} %). Real jobs sit between the two columns; a job whose measured speed-up flattens where bandwidth flattens is bandwidth-bound. Zen 3 (5000WX) cores are also about 19 % faster per clock by AMD's figure, not included. Measured ${when(Date.parse(sc.when) / 1000)} in run ${sc.run}; the benchmark is a Poisson solve, so motor FEA jobs may scale differently.`));
  box.append(det);
}

// ---------- load and draw ----------
function draw() {
  const d = DATA; if (!d) return;
  const s = d.series, cores = d.node.cores;
  $("#stamp").textContent = `Updated ${when(d.now)} · in service since ${when(d.since)} · ${d.hardware.cpu} · ${d.hardware.memory}`;
  tiles(d); verdict(d);
  const waitExtra = (i) => [`${fmt(s.wait_res[i], 1)} waiting for cores, ${fmt(s.wait_dep[i], 1)} on another job`];
  timeChart($("#c-cores"), d, { label: "Cores allocated and busy", ymax: cores, ref: cores, unit: " cores",
    series: [{ name: "allocated", values: s.alloc, color: "--series-1", fill: 1 }, { name: "busy", values: s.busy.map((v) => v === null ? null : Math.min(v, 12)), color: "--series-2" }], extra: waitExtra });
  const gb = (xs) => xs.map((v) => v === null ? null : v / 1024);
  timeChart($("#c-mem"), d, { label: "Memory requested and in use", ymax: d.node.mem_mb / 1024, ref: d.node.mem_mb / 1024, unit: " GB", dp: 0,
    series: [{ name: "requested", values: gb(s.mem_alloc_mb), color: "--series-1", fill: 1 }, { name: "in use", values: gb(s.mem_used_mb), color: "--series-2" }] });
  timeChart($("#c-wait"), d, { label: "Jobs waiting", ymax: 1, unit: " jobs",
    series: [{ name: "waiting for cores", values: s.wait_res, color: "--series-2" }, { name: "waiting on another job", values: s.wait_dep, color: "--series-3" }] });
  familyBars($("#c-family"), d);
  queueTable(d); jobTable(d); scaling(d);
  const sar = s.src.filter((x) => x === "sar").length;
  $("#foot").textContent = `Busy cores and memory in use come from the recorder (one row a minute)${sar ? "; before it existed, from sysstat's 10-minute averages over all 12 cores" : ""}. Allocation and waiting come from Slurm accounting. Bucket: ${hm(d.bucket_s)}. Page refreshes every minute.`;
}
async function load() {
  document.querySelectorAll(".filters button").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.r === RANGE)));
  try {
    const r = await fetch(`api/data?range=${RANGE}`, { cache: "no-store" });
    if (!r.ok) throw new Error(`${r.status} ${r.statusText}`);
    DATA = await r.json(); draw();
  } catch (e) { $("#stamp").textContent = `Could not load data: ${e.message}`; }
}
document.querySelectorAll(".filters button").forEach((b) => b.addEventListener("click", () => {
  RANGE = b.dataset.r; try { localStorage.setItem("simdash-range", RANGE); } catch (e) { /* ignore */ }
  load();
}));
let resizeT; addEventListener("resize", () => { clearTimeout(resizeT); resizeT = setTimeout(draw, 150); });
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", draw);
load(); setInterval(load, 60000);
