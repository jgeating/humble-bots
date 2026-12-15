# site

The Humble Bots website, `humble-bots.com`: blog, categories, about, and the library explorers from [`../libraries/`](../libraries/). A plain notebook look (narrow column, pen-sketch header, date-and-title post list), light and dark with a toggle on every page. Astro, static, deployed to GitHub Pages by [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) on every push to `main`.

```bash
npm install                    # once
npm run dev                    # http://localhost:4321, drafts shown, live reload
npm run new -- "Post title"    # new draft in src/content/blog/
npm run build                  # dist/ = site + libraries/ copied to dist/libraries/
```

**Writing a post.** One `.md` (or `.mdx` for components) per post in `src/content/blog/`. Front matter: `title`, `description`, `date`, `tags` (these are the categories), `draft`. Drafts appear only in `npm run dev`. Math is KaTeX: `$K_m$` inline, `$$ ... $$` on its own lines. The draft `2026-12-15-post-cheatsheet.md` shows every feature. Put images next to the post (`![alt](./fig.png)`); Astro optimises them. Interactive HTML (a figure, a small viewer) goes in `public/` and is linked or `<iframe>`d from an `.mdx` post.

**Light and dark.** [`public/theme.js`](public/theme.js) keeps the choice in `localStorage` and sets `<html data-theme>`; with no choice it follows the system. The blog has a button in the header. The library pages already style themselves from `data-theme`, so the build adds the script and a small floating button to each copied page without editing `../libraries/`.

**Header sketch** is [`src/assets/sketch.svg`](src/assets/sketch.svg), drawn in `currentColor` so it flips with the theme. Replace it with your own drawing (any SVG with `stroke="currentColor"`).

**Libraries** stay the source of truth in `../libraries/`; the build copies them (minus drops, prompts and Python) to `/libraries/`. Add a new one to `LIBRARIES` in `src/site.ts`.

| File | Role |
|---|---|
| `src/site.ts` | title, description, nav links, library list, `url()` base-path helper |
| `src/content.config.ts` | post front-matter schema |
| `src/layouts/` | `Base` (header, footer, meta) and `Post` |
| `src/pages/` | home (post list), blog, categories, libraries, about, RSS |
| `src/styles/global.css` | the one stylesheet (light and dark) |
| `scripts/copy-libraries.mjs` | copies the explorers in and adds the theme switch |

## Custom domain

Until a domain is set, the site lives at `https://jgeating.github.io/humble-bots/`. To move it to `humble-bots.com` (unregistered as of 2026-12-15):

1. **Buy the domain** at an at-cost registrar (Cloudflare Registrar or Porkbun). Turn on WHOIS privacy and auto-renew.
2. **Verify it with GitHub first** (stops anyone else's Pages from claiming it): GitHub → your *account* Settings → Pages → Add a domain. Add the `TXT` record it shows.
3. **DNS records** at the registrar (if Cloudflare, set them to *DNS only*, grey cloud):

   | Type | Name | Value |
   |---|---|---|
   | A | `@` | `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (four records) |
   | AAAA | `@` | `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153` |
   | CNAME | `www` | `jgeating.github.io` |

4. **Repo** Settings → Pages → Custom domain: `humble-bots.com`, Save, then tick *Enforce HTTPS* once the certificate is issued (minutes to an hour).
5. **Re-run** the `pages` workflow (Actions → pages → Run workflow). `configure-pages` now reports the new origin and an empty base path, so every link moves to the domain root. No `CNAME` file is needed with Actions-based Pages.

Old `jgeating.github.io/humble-bots/...` links redirect to the domain automatically.
