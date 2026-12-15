// Light/dark switch shared by every page on the site, the library explorers included.
// The choice lives in localStorage("theme") and is written to <html data-theme>, which every
// page's CSS already reads. With no choice saved, pages follow the system setting.
(() => {
  const KEY = 'theme', root = document.documentElement, sys = matchMedia('(prefers-color-scheme: dark)');
  const saved = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const current = () => saved() || (sys.matches ? 'dark' : 'light');
  const apply = () => {
    const s = saved();
    if (s) root.dataset.theme = s; else delete root.dataset.theme;
    document.querySelectorAll('[data-theme-toggle]').forEach((b) => {
      const dark = current() === 'dark';
      b.setAttribute('aria-pressed', String(dark));
      b.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
    });
    window.dispatchEvent(new Event('resize')); // canvas charts re-read their colours on redraw
  };
  window.toggleTheme = () => {
    try { localStorage.setItem(KEY, current() === 'dark' ? 'light' : 'dark'); } catch {}
    apply();
  };
  const s = saved(); if (s) root.dataset.theme = s; // before first paint: no flash
  // Framed inside the site: the sidebar is the navigation, so a page's own links to other pages of the
  // site (class "navl" and the nav after it) are hidden. Opened on its own, the page keeps them.
  if (window.top !== window.self) {
    root.classList.add('hb-framed');
    const st = document.createElement('style'); st.textContent = '.hb-framed .navl,.hb-framed .navl+nav{display:none!important}';
    (document.head || root).append(st);
  }
  sys.addEventListener('change', apply);
  window.addEventListener('storage', (e) => e.key === KEY && apply()); // other tabs
  document.addEventListener('DOMContentLoaded', () => {
    // Pages without their own button (the library explorers) get a small floating one, unless the
    // page is framed inside the site, whose sidebar already has the switch.
    if (!document.querySelector('[data-theme-toggle]') && window.top === window.self) {
      const b = document.createElement('button');
      b.className = 'hb-theme-float'; b.setAttribute('data-theme-toggle', ''); b.setAttribute('aria-label', 'Toggle dark mode');
      b.innerHTML = ICON; b.onclick = window.toggleTheme;
      const st = document.createElement('style');
      st.textContent = '.hb-theme-float{position:fixed;right:12px;bottom:12px;z-index:9999;width:34px;height:34px;padding:7px;border-radius:50%;border:1px solid rgb(128 128 128/.35);background:Canvas;color:CanvasText;cursor:pointer;opacity:.8;box-shadow:0 1px 4px rgb(0 0 0/.15)}.hb-theme-float:hover{opacity:1}.hb-theme-float svg{width:100%;height:100%;display:block}';
      document.head.append(st); document.body.append(b);
    }
    apply();
  });
  // Loading indicator for the explorers and other embedded pages: a "Loading…" veil from first paint
  // until the page has loaded and every fetch it started while loading has finished (their data files
  // are megabytes). Requests made later, such as a detail opened on click, do not bring it back.
  let pending = 0, done = false, veil = null;
  const _fetch = window.fetch && window.fetch.bind(window);
  if (_fetch) window.fetch = (...a) => {
    if (done) return _fetch(...a);
    pending++; const end = () => { pending--; check(); };
    return _fetch(...a).then((r) => { const c = r.clone(); c.arrayBuffer().then(end, end); return r; }, (e) => { end(); throw e; });
  };
  const check = () => {
    if (done || pending > 0 || document.readyState !== 'complete') return;
    done = true; // two frames, so the page has drawn what the data built
    requestAnimationFrame(() => requestAnimationFrame(() => { veil && veil.remove(); try { parent !== window && parent.postMessage({ hb: 'ready' }, location.origin); } catch {} }));
  };
  document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('sidebar')) { done = true; return; } // a page of the site itself
    veil = document.createElement('div'); veil.className = 'hb-loading'; veil.setAttribute('role', 'status');
    veil.innerHTML = '<span class="hb-spin"></span>Loading…';
    const st = document.createElement('style');
    st.textContent = LOADER_CSS; document.head.append(st); document.body.append(veil);
    if (!done) setTimeout(() => { if (!done) { done = true; veil.remove(); } }, 20000); // never stuck
  });
  window.addEventListener('load', check);
  const LOADER_CSS = '.hb-loading{position:fixed;inset:0;z-index:9998;display:flex;align-items:center;justify-content:center;gap:10px;background:Canvas;color:GrayText;font:500 14px/1 system-ui,sans-serif}.hb-spin{width:18px;height:18px;border-radius:50%;border:2px solid rgb(128 128 128/.3);border-top-color:#14a596;animation:hb-spin .8s linear infinite}@keyframes hb-spin{to{transform:rotate(1turn)}}@media (prefers-reduced-motion:reduce){.hb-spin{animation-duration:2.4s}}';
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>';
})();
