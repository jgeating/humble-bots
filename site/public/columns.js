// Drag a column header's right edge to widen or narrow that column; double-click the edge to give the
// column its natural width again. Works on every table with a header row in the embedded pages (library
// explorers, vendor lists), including tables a page redraws. Widths are kept per page and table under a
// "-ui" key, so "Reset view" clears them. Pages that fit their columns to the room they have (fitCols,
// fitTable) define window.refit, which runs after a drag so a wider column can push a less useful one out.
// A column the reader has sized is never the one dropped to make room (window.colSized). Fitting calls
// window.colWidths first, so a table it has just drawn already has the reader's widths when it measures.
// Only with a mouse or trackpad: on a touch screen the edges stay out of the way.
(() => {
  if (!matchMedia('(pointer: fine)').matches) return;
  const KEY = 'hh-ui-colwidths', page = location.pathname;
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || '{}'); } catch {}
  const store = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch {} };
  const st = document.createElement('style');
  st.textContent = 'th.hh-rs{position:relative}th .hh-cr{position:absolute;top:0;right:0;width:6px;height:100%;cursor:col-resize;z-index:2;touch-action:none}' +
    'th .hh-cr:hover,th .hh-cr.on{background:linear-gradient(90deg,transparent 4px,currentColor 4px,currentColor 5px,transparent 5px);opacity:.45}';
  const rules = document.createElement('style');
  const tables = () => [...document.querySelectorAll('table')].filter((t) => t.tHead && t.tHead.rows[0] && t.tHead.rows[0].cells.length > 2);
  const tkey = (t, i) => page + '#' + (t.id || 'table' + i);
  const ckey = (th) => th.dataset.s || th.dataset.k || th.textContent.replace(/[↑↓▾▴]/g, '').trim();
  const apply = () => {
    const css = [];
    tables().forEach((t, i) => {
      const w = saved[tkey(t, i)]; if (!w) return;
      if (!t.dataset.hhCr) t.dataset.hhCr = String(i);
      [...t.tHead.rows[0].cells].forEach((th, n) => { const px = w[ckey(th)]; if (px) css.push(`table[data-hh-cr="${t.dataset.hhCr}"] tr>:nth-child(${n + 1}){box-sizing:border-box!important;width:${px}px!important;min-width:${px}px!important;max-width:${px}px!important;overflow:hidden;text-overflow:ellipsis}`); });
    });
    rules.textContent = css.join('');
  };
  const arm = () => {
    if (!st.isConnected && document.head) document.head.append(st, rules);
    tables().forEach((t, i) => {
      for (const th of t.tHead.rows[0].cells) {
        if (th.querySelector(':scope > .hh-cr') || !ckey(th)) continue;
        th.classList.add('hh-rs');
        const h = document.createElement('span'); h.className = 'hh-cr'; h.title = 'Drag to resize, double-click for the natural width';
        h.addEventListener('click', (e) => e.stopPropagation()); // not a sort
        h.addEventListener('dblclick', (e) => { e.stopPropagation(); const k = tkey(t, i), w = saved[k]; if (w) { delete w[ckey(th)]; store(); apply(); window.refit && window.refit(); } });
        h.addEventListener('pointerdown', (e) => {
          e.preventDefault(); e.stopPropagation(); h.setPointerCapture(e.pointerId); h.classList.add('on');
          const drag = th.draggable; th.draggable = false; // the header may also be dragged to move the column
          const x0 = e.clientX, w0 = th.getBoundingClientRect().width, k = tkey(t, i), c = ckey(th);
          h.onpointermove = (ev) => { (saved[k] = saved[k] || {})[c] = Math.round(Math.max(36, Math.min(900, w0 + ev.clientX - x0))); apply(); };
          h.onpointerup = () => { h.onpointermove = h.onpointerup = null; h.classList.remove('on'); th.draggable = drag; store(); window.refit && window.refit(); };
        });
        th.append(h);
      }
    });
    apply();
  };
  window.colWidths = arm;
  window.colSized = (th) => { const t = th && th.closest('table'), i = tables().indexOf(t); return i >= 0 && !!(saved[tkey(t, i)] || {})[ckey(th)]; };
  let queued = false;
  const later = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; arm(); }); } };
  document.addEventListener('DOMContentLoaded', () => {
    if (!st.isConnected) document.head.append(st, rules); arm();
    new MutationObserver((list) => { if (list.some((m) => [...m.addedNodes].some((n) => n.nodeType === 1 && (n.matches('table,thead,tr,th') || n.querySelector?.('th'))))) later(); })
      .observe(document.body, { childList: true, subtree: true });
  });
})();
