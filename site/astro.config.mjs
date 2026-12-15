// Site config. SITE_ORIGIN and SITE_BASE come from actions/configure-pages in CI.
import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import rehypeRepoLinks from './src/lib/rehype-repo-links.mjs';
import { docRoutes } from './src/nav.ts';

const base = process.env.SITE_BASE || '/';
const at = (path) => base.replace(/\/$/, '') + path; // Astro does not prefix redirect targets with base
const root = fileURLToPath(new URL('..', import.meta.url));

export default defineConfig({
  site: process.env.SITE_ORIGIN ?? 'https://humble-bots.com',
  base,
  trailingSlash: 'ignore',
  redirects: {
    // links from before the sidebar redesign
    '/explorer': at('/libraries/actuators/'),
    '/arms/explorer': at('/libraries/arms/'),
    '/extrusions/explorer': at('/libraries/extrusions/'),
    '/categories': at('/blog/'),
    '/categories/[tag]': at('/blog/category/[tag]'),
    // pages renamed or withdrawn on 2026-12-15
    '/workflows/pcba': at('/workflows/ecad/'),
    '/workflows/pcba/process': at('/workflows/ecad/process/'),
    '/workflows/pcba/starter': at('/workflows/ecad/starter/'),
    '/workflows/pcba/agent-guide': at('/workflows/ecad/agent-guide/'),
    '/workflows/agentic-cad': at('/workflows/mcad/'),
    '/projects/a0': at('/projects/'),
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath],
      rehypePlugins: [rehypeKatex, [rehypeRepoLinks, { root, routes: docRoutes(base) }]],
    }),
    syntaxHighlight: { type: 'shiki', excludeLangs: ['mermaid', 'math'] },
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
