// Shared phone layer for the humble-hustle benchmark explorers (arms, extrusions, actuators). Load it after the page's
// own scripts, with mobile.css. Touches no data. It adds: a "filters & axes" toggle above the filter rail on
// phones; tap-to-show for SVG charts whose points carry class "pt" (snaps a finger tap to the nearest point within
// 28 px, then sends that point the same mousemove + click a mouse would); a tap on the bottom-sheet card jumps to
// the full details. Canvas charts (scatter.js) do their own tap snapping.
// Quick bar: on phones, one row of one-tap chips above the chart for the page's main choices (which chart, what the
// colour shows), mirrored from the page's own controls so the page keeps one source of truth. A page lists them in
// window.MQUICK = [{label, sel: "<buttons>"} | {label, select: "#id"}] before this file loads (scatter.js sets
// View + Colour for every scatter page).
"use strict";
(() => {
  const phone = matchMedia("(max-width: 760px)"), R = 28;
  const rail = document.querySelector("main > #rail, main > .filters");
  if (rail) {
    const main = rail.parentElement, b = document.createElement("button");
    b.type = "button"; b.className = "m-toggle"; b.setAttribute("aria-controls", rail.id || "");
    const label = () => { const hid = main.classList.contains("m-hide-rail"); b.innerHTML = `<span>Filters &amp; axes</span><span>${hid ? "Show ▾" : "Hide ▴"}</span>`; b.setAttribute("aria-expanded", String(!hid)); };
    main.classList.add("m-hide-rail"); label(); rail.before(b);
    b.onclick = () => { main.classList.toggle("m-hide-rail"); label(); };
  }
  const Q = window.MQUICK || [];
  if (rail && Q.length) {
    const bar = document.createElement("div"); bar.className = "m-quick"; rail.parentElement.insertBefore(bar, rail.nextSibling);
    const sync = () => {
      bar.innerHTML = ""; Q.forEach((q) => {
        const row = document.createElement("div"); row.className = "m-qrow";
        row.innerHTML = `<span class="m-ql">${q.label}</span>`;
        if (q.select) { const o = document.querySelector(q.select); if (!o) return; const s = document.createElement("select");
          s.innerHTML = o.innerHTML; s.value = o.value; s.onchange = () => { o.value = s.value; o.dispatchEvent(new Event("change", { bubbles: true })); };
          row.appendChild(s); }
        else { const bs = [...document.querySelectorAll(q.sel)]; if (!bs.length) return;
          bs.forEach((o) => { const b = document.createElement("button"); b.type = "button"; b.textContent = (o.querySelector("span") || o).textContent.trim();
            b.className = o.classList.contains("on") ? "on" : ""; b.onclick = () => o.click(); row.appendChild(b); }); }
        bar.appendChild(row);
      });
    };
    let queued = false;
    new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; sync(); }); } })
      .observe(rail, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });
    sync();
  }
  document.addEventListener("click", (e) => {
    const t = e.target.closest && e.target.closest(".tip, #tip"); if (!t || !phone.matches) return;
    t.hidden = true; const d = document.querySelector("#side, #detail"); if (d) d.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  let down = null, touch = false;
  document.addEventListener("pointerdown", (e) => {
    touch = e.pointerType !== "mouse";
    const svg = touch && e.target.closest && e.target.closest(".chart svg");
    down = svg ? { svg, x: e.clientX, y: e.clientY } : null;
    // a tap anywhere but a chart or the card closes the card
    if (touch && e.target.closest && !e.target.closest(".chart svg, #cv, .tip, #tip")) document.querySelectorAll(".tip, #tip").forEach((t) => (t.hidden = true));
  }, true);
  // after a touch, the browser's emulated mouse events (and the mouseleave when the card covers the finger) would
  // close the card at once; only our own synthetic events reach an SVG chart
  for (const t of ["mousemove", "mouseleave", "mouseout"])
    document.addEventListener(t, (e) => { if (touch && e.isTrusted && e.target.closest && e.target.closest(".chart svg")) e.stopPropagation(); }, true);
  document.addEventListener("click", (e) => {
    const d = down; down = null; if (!d || !d.svg.contains(e.target)) return;
    if (Math.hypot(e.clientX - d.x, e.clientY - d.y) > 12) return;
    e.stopPropagation(); e.preventDefault();
    let best = null, bd = R * R;
    for (const c of d.svg.querySelectorAll(".pt")) {
      const b = c.getBoundingClientRect(), dd = (b.left + b.width / 2 - e.clientX) ** 2 + (b.top + b.height / 2 - e.clientY) ** 2;
      if (dd < bd) { bd = dd; best = c; }
    }
    const fire = (el, type, x, y) => el.dispatchEvent(new MouseEvent(type, { bubbles: true, cancelable: true, clientX: x, clientY: y }));
    if (!best) { fire(d.svg, "mousemove", e.clientX, e.clientY); return; }
    const b = best.getBoundingClientRect(), x = b.left + b.width / 2, y = b.top + b.height / 2;
    fire(best, "mousemove", x, y); fire(best, "click", x, y);
  }, true);
})();

// ---------- tables: as many columns as fit, least useful dropped first; a "+N" button in the header shows them all ----------
// fitTable(table, box, { drop: [column numbers, first to go first], keep: (n) => never drop }). Runs again when the box changes width.
window.fitTable = (t, box, o) => {
  if (!t.tHead) return;
  if (o) { t._fit = { ...o, all: t._fit ? t._fit.all : false }; } else o = t._fit;
  o = t._fit; const head = t.tHead.rows[0], old = head.querySelector(".morec"); if (old) old.remove();
  const st = document.getElementById(t.id + "-fit") || document.head.appendChild(Object.assign(document.createElement("style"), { id: t.id + "-fit" }));
  st.textContent = ""; t.classList.add("fitting"); const w = [...head.cells].map((c) => c.offsetWidth); t.classList.remove("fitting");
  const cs = getComputedStyle(box), room = box.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight); let sum = w.reduce((a, b) => a + b, 0); const out = [], small = room < 480, BTN = small ? 48 : 114;
  if (sum > room) {
    if (!o.all) { for (const i of o.drop) { if (sum <= room - BTN) break; if (!o.keep || !o.keep(i)) { sum -= w[i]; out.push(i); } } }
    if (o.all || out.length) {
      const th = document.createElement("th"); th.className = "morec"; th.innerHTML = `<button type="button" title="${o.all ? "Show the columns that fit" : "Show all columns"}">${o.all ? (small ? "Fewer" : "Fewer columns") : "+" + out.length + (small ? "" : out.length > 1 ? " columns" : " column")}</button>`;
      th.firstChild.onclick = (e) => { e.stopPropagation(); t._fit.all = !t._fit.all; fitTable(t, box); if (!t._fit.all) box.scrollLeft = 0; }; head.appendChild(th); }
  }
  if (out.length) st.textContent = out.map((i) => `#${t.id} tr>:nth-child(${i + 1})`).join(",") + "{display:none}";
  if (!box._fitw) { box._fitw = box.clientWidth; new ResizeObserver(() => { const x = box.clientWidth, n = box.querySelector("table"); if (x && x !== box._fitw) { box._fitw = x; if (n && n._fit) fitTable(n, box); } }).observe(box); }
};
