// Relative links inside repository Markdown point at other repo files. Rewrite each one to its page
// on the site when the site renders that file, and to GitHub otherwise. Images go to raw GitHub.
import { visit } from 'unist-util-visit';
import { posix, relative, sep } from 'node:path';

const REPO = 'https://github.com/jgeating/humble-hustle';
const RAW = 'https://raw.githubusercontent.com/jgeating/humble-hustle/main/';

export default function rehypeRepoLinks({ root, routes }) {
  return (tree, file) => {
    const abs = file.path || file.history?.[0];
    if (!abs) return;
    const rel = relative(root, abs).split(sep).join('/');
    if (rel.startsWith('..') || rel.startsWith('site/')) return; // only repo docs, not site content
    const dir = posix.dirname(rel);
    visit(tree, 'element', (node) => {
      const attr = node.tagName === 'a' ? 'href' : node.tagName === 'img' ? 'src' : null;
      const v = attr && node.properties?.[attr];
      if (typeof v !== 'string' || /^([a-z]+:|#|\/)/i.test(v)) return;
      const [path, hash = ''] = v.split('#');
      const target = posix.normalize(posix.join(dir, path)).replace(/\/$/, '');
      if (attr === 'src') { node.properties.src = RAW + target; return; }
      if (attr === 'href' && node.tagName === 'a') {
        node.properties.href = routes[target] ? routes[target] + (hash ? '#' + hash : '')
          : `${REPO}/${/\.[a-z0-9]+$/i.test(target) ? 'blob' : 'tree'}/main/${target}${hash ? '#' + hash : ''}`;
      }
    });
  };
}
