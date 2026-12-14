// Continuous colour scale for the explorer (owner 2026-11-26: "the color should be able to plot all
// variables, not just categories"). Viridis stops, linear or log, 2-98 % clip, hover-to-threshold bar.
"use strict";
const CS_STOPS = ["#472d7b", "#3b528b", "#2c728e", "#21918c", "#28ae80", "#5ec962", "#addc30", "#fde725"];
// fields where "below the slider" is the interesting side (cheaper, lighter, cooler, smaller)
const CS_LOWER = new Set(["price_usd", "usd_per_Nm", "mass_g", "W_at_rated", "backlash_arcmin", "OD_mm", "L_mm"]);
const CS_RGB = CS_STOPS.map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)));

function csMake(key, label, unit, vals, logPref) {
  const v = vals.filter((x) => x != null && Number.isFinite(x)).sort((a, b) => a - b);
  if (!v.length) return { key, label, unit, n: 0 };
  const q = (p) => v[Math.round(p * (v.length - 1))];
  let lo = v.length >= 30 ? q(0.02) : v[0], hi = v.length >= 30 ? q(0.98) : v[v.length - 1];
  if (hi <= lo) hi = lo + (Math.abs(lo) || 1);
  const canLog = lo > 0, log = canLog && (logPref == null ? hi / lo > 20 : logPref);
  return { key, label, unit, lo, hi, log, canLog, n: v.length, clipLo: v[0] < lo, clipHi: v[v.length - 1] > hi, below: CS_LOWER.has(key) };
}
const csT = (s, x) => Math.min(1, Math.max(0, s.log ? Math.log(x / s.lo) / Math.log(s.hi / s.lo) : (x - s.lo) / (s.hi - s.lo)));
const csInv = (s, t) => s.log ? s.lo * (s.hi / s.lo) ** t : s.lo + t * (s.hi - s.lo);
function csColor(s, x) {
  if (x == null || !Number.isFinite(x) || !s.n) return null;
  const f = csT(s, x) * (CS_RGB.length - 1), i = Math.min(Math.floor(f), CS_RGB.length - 2), u = f - i;
  return `rgb(${CS_RGB[i].map((c, k) => Math.round(c + u * (CS_RGB[i + 1][k] - c))).join(",")})`;
}
const csPass = (s, thr, x) => x != null && (s.below ? x <= thr : x >= thr);

// legend block; bindColorBar() wires hover (threshold follows the cursor) and click (hold / release)
function csLegendHTML(s, nMissing, fmt, esc) {
  if (!s.n) return `<span>${esc(s.label)}: no values in view</span>`;
  return `<span class="cbwrap"><span class="cbt" style="color:var(--ink);font-weight:600">${esc(s.label)} <span class="muted" style="font-weight:400">${esc(s.unit)}${s.log ? " · log" : ""}</span></span>
    <span class="cbrow"><em>${s.clipLo ? "≤" : ""}${fmt(s.lo)}</em><span class="cb" id="cbar" title="slide to show only ${s.below ? "≤" : "≥"} the value under the cursor; click to hold" style="background:linear-gradient(90deg,${CS_STOPS.join(",")})"><b id="cbmark" hidden></b></span><em>${s.clipHi ? "≥" : ""}${fmt(s.hi)}</em></span>
    <span class="cbt" id="cbread"></span></span>${nMissing ? `<span><i style="background:none;border:1.3px solid var(--none)"></i>n/a ${nMissing}</span>` : ""}`;
}
function bindColorBar(s, st, apply, fmt) {
  const bar = document.getElementById("cbar");
  if (!bar) return;
  const at = (e) => { const b = bar.getBoundingClientRect(); return Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)); };
  const show = (t) => {
    const m = document.getElementById("cbmark"), rd = document.getElementById("cbread");
    if (t == null) { m.hidden = true; st.thr = null; rd.textContent = ""; apply(); return; }
    st.thr = csInv(s, t); m.hidden = false; m.style.left = `${t * 100}%`;
    rd.textContent = `${s.below ? "≤" : "≥"} ${fmt(st.thr)} ${s.unit} · ${apply()} of ${s.n}${st.held ? " · held" : ""}`;
  };
  bar.onmousemove = (e) => { if (!st.held) show(at(e)); };
  bar.onmouseleave = () => { if (!st.held) show(null); };
  bar.onclick = (e) => { st.held = !st.held; show(st.held ? at(e) : null); };
  if (st.held && st.thr != null) show(csT(s, st.thr));
}
