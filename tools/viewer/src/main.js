// cadview: one file (dist/cadview.js) that is the whole viewer.
//
// As a page:     index.html?src=model.cvz[&ui=min|none][&view=iso|front|top|right|section-x|preset-1][&title=...][&max-mb=15][&sketchpad=1|URL|0][&sketch=SET/VIEW]
// In a page:     <script type="module" src="cadview.js"></script>
//                <cad-view src="model.cvz" ui="min" view="iso" max-mb="15" style="height: 420px"></cad-view>
// From code:     import { mountApp, createViewer, snapshot, parse } from './cadview.js';
import css from './style.css';
import { mountApp } from './ui.js';
import { createViewer } from './viewer.js';
import { snapshot } from './snapshot.js';
import { parse, bytesOf } from './format.js';

export { mountApp, createViewer, snapshot, parse, bytesOf };

function addStyle() {
  if (document.getElementById('cv-style')) return;
  const s = document.createElement('style'); s.id = 'cv-style'; s.textContent = css; document.head.append(s);
}

const PAD = 'http://127.0.0.1:8779';     // the sketches server on this computer (python -m cadview pad)
const flag = (v) => v !== null && v !== undefined && v !== '0' && v !== 'false';
function options(get) {
  return {
    src: get('src'), ui: get('ui') || undefined, view: get('view') || undefined, title: get('title') || undefined, model: get('model') || undefined,
    live: get('live') || undefined, edges: get('edges') === null ? undefined : flag(get('edges')), tangent: flag(get('tangent')), wheel: get('wheel') || undefined,
    maxMB: get('max-mb') === null ? undefined : +get('max-mb'), hover: get('hover') === null ? undefined : flag(get('hover')),
    // 1 or on: the pad at its usual address, for a page that is not on this computer (an owner-only hub)
    sketchpad: /^(1|on|true)$/.test(get('sketchpad') || '') ? PAD : get('sketchpad') || undefined,
    sketch: get('sketch') || undefined,              // SET/VIEW: open that kept picture to draw on
  };
}

if (typeof customElements !== 'undefined' && !customElements.get('cad-view')) {
  customElements.define('cad-view', class extends HTMLElement {
    connectedCallback() {
      if (this.app) return; addStyle();
      if (!this.style.display) this.style.display = 'block';
      if (!this.style.height && !this.getAttribute('height')) this.style.height = '420px';
      const o = options((k) => this.getAttribute(k));
      if (o.src) o.src = new URL(o.src, document.baseURI).href;
      // in an article the wheel scrolls (Ctrl or pinch zooms), and a model over 15 MB waits for a click before it downloads
      this.app = mountApp(this, { ...o, ui: o.ui || 'min', wheel: o.wheel || 'ctrl', maxMB: o.maxMB ?? 15 });
    }
  });
}

// The viewer page: <div id="cadview"></div> takes its options from the address.
const boot = () => {
  const host = document.getElementById('cadview'); if (!host || host.app) return;
  addStyle();
  const q = new URLSearchParams(location.search), o = options((k) => q.get(k));
  if (!o.src && host.dataset.src) o.src = host.dataset.src;
  // on this computer the page offers sketch mode (the sketches server, python -m cadview pad); ?sketchpad=0 turns it off
  // a page the sketches server itself serves (its /?sketch=SET/VIEW links) keeps its sketches where it came from
  if (!o.sketchpad && o.sketch && /^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname)) o.sketchpad = location.origin;
  if (!o.sketchpad && /^(127\.0\.0\.1|localhost|\[::1\])$/.test(location.hostname)) o.sketchpad = PAD;
  if (o.sketchpad === '0') o.sketchpad = undefined;
  // The view lives in the address (#view=…) on a page of its own, for links. In a frame (the arm hub) it does not: the
  // browser hands a frame its last address back on a refresh, which reopened the viewer wherever it was last zoomed.
  let framed = true; try { framed = window.top !== window; } catch (e) { /* a cross-origin parent: framed */ }
  host.app = mountApp(host, { ...o, hash: !framed || flag(q.get('hash')) });
  window.cadview = host.app;           // for scripts and headless snapshots
};
if (typeof document !== 'undefined') { if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot(); }
