// After astro build: copy the library explorers into dist/libraries/ and other embedded pages into
// dist/embed/, and give each one the site's light/dark switch. The sources in the repo are never edited.
import { cpSync, existsSync, readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, dirname, basename, join } from 'node:path';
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
const EMBEDS = { 'cad/workflows.html': 'cad-workflows.html' };
for (const [from, to] of Object.entries(EMBEDS)) {
  const f = resolve(here, '../..', from);
  if (existsSync(f)) cpSync(f, resolve(here, '../dist/embed', to)); else console.log(`skip ${from}: not in this checkout`);
}

// theme.js must run before first paint, so it goes straight after <head>.
const tag = `<script src="${base}/theme.js"></script>`;
let n = 0;
const walk = (dir) => {
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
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
