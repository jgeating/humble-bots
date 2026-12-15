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
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/></svg>';
})();
