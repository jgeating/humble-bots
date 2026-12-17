// After a build: stamp the pages that load dist/cadview.js with the bundle's hash (cadview.js?v=…), so a plain
// browser refresh fetches a new bundle instead of a cached old one next to a new page. A copy of the viewer
// elsewhere (the arm hub) should stamp its own script tag the same way: `node scripts/stamp.mjs <page.html>`.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
const here = new URL('..', import.meta.url).pathname;
const v = createHash('sha256').update(readFileSync(here + 'dist/cadview.js')).digest('hex').slice(0, 10);
const pages = process.argv.length > 2 ? process.argv.slice(2) : [here + 'index.html', here + 'examples/widget.html'];
for (const p of pages) {
  const s = readFileSync(p, 'utf8'), t = s.replace(/cadview\.js(\?v=[0-9a-f]+)?"/g, `cadview.js?v=${v}"`);
  if (t !== s) writeFileSync(p, t);
  console.log(`${p}: cadview.js?v=${v}`);
}
