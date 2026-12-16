// After astro build: copy the library explorers into dist/libraries/ and other embedded pages into
// dist/embed/, and give each one the site's light/dark switch. The sources in the repo are never edited.
import { cpSync, existsSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname, basename, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const src = resolve(here, '../../libraries');
const dst = resolve(here, '../dist/libraries');
const base = (process.env.SITE_BASE || '/').replace(/\/$/, '');
if (!existsSync(src)) { console.error(`no libraries at ${src}`); process.exit(1); }

const skip = new Set(['__pycache__', '.DS_Store', 'drops', 'prompts']);
const ownIndex = resolve(src, 'index.html'); // the site's own /libraries/ page replaces it
cpSync(src, dst, { recursive: true, force: false, filter: (p) => p !== ownIndex && !skip.has(basename(p)) && !/\.(py|pyc)$/.test(p) });

// single-file pages shown in a tab (nav.ts `embed: 'embed/...'`)
const EMBEDS = {}; // 'cad/workflows.html': 'cad-workflows.html' returns when Workflows → Agentic MCAD is released (nav.ts RELEASED)
for (const [from, to] of Object.entries(EMBEDS)) {
  const f = resolve(here, '../..', from);
  if (existsSync(f)) cpSync(f, resolve(here, '../dist/embed', to)); else console.log(`skip ${from}: not in this checkout`);
}
// multi-file pages: the page plus the folders it links to, copied to dist/embed/<to>/
const EMBED_DIRS = { pcba: { to: 'pcba', files: ['index.html', 'img', 'hubs'] } };
for (const [from, { to, files }] of Object.entries(EMBED_DIRS)) {
  const d = resolve(here, '../..', from);
  if (!existsSync(resolve(d, 'index.html'))) { console.log(`skip ${from}/: not in this checkout`); continue; }
  for (const f of files) if (existsSync(resolve(d, f))) cpSync(resolve(d, f), resolve(here, '../dist/embed', to, f), { recursive: true });
}
const NO_THEME = [resolve(here, '../dist/embed/pcba/hubs')]; // dark-only snapshots that open in their own tab: a light/dark switch would do nothing

// theme.js must run before first paint, so it goes straight after <head>.
const tag = `<script src="${base}/theme.js"></script>`;
let n = 0;
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (NO_THEME.some((d) => p === d || p.startsWith(d + sep))) continue;
    if (statSync(p).isDirectory()) walk(p);
    else if (f.endsWith('.html') && p !== join(dst, 'index.html')) {
      const html = readFileSync(p, 'utf8');
      if (html.includes('/theme.js"')) continue;
      const out = /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, (m) => `${m}\n${tag}`) : `${tag}\n${html}`;
      writeFileSync(p, out); n++;
    }
  }
};
walk(dst); if (existsSync(resolve(here, '../dist/embed'))) walk(resolve(here, '../dist/embed'));
console.log(`copied libraries and embeds; theme switch added to ${n} page(s)`);
