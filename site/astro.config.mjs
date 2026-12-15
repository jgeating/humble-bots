// Site config. SITE_ORIGIN and SITE_BASE come from actions/configure-pages in CI, so the same
// build works at jgeating.github.io/humble-bots/ and at humble-bots.com once the domain is set.
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

const base = process.env.SITE_BASE || '/';
const at = (path) => base.replace(/\/$/, '') + path; // Astro does not prefix redirect targets with base

export default defineConfig({
  site: process.env.SITE_ORIGIN ?? 'https://humble-bots.com',
  base,
  trailingSlash: 'ignore',
  // Old GitHub Pages links (before the site existed) point at the explorers' new home.
  redirects: {
    '/explorer': at('/libraries/explorer/'),
    '/arms/explorer': at('/libraries/arms/explorer/'),
    '/extrusions/explorer': at('/libraries/extrusions/explorer/'),
  },
  integrations: [mdx(), sitemap()],
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex],
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
