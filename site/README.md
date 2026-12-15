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

## Domain

Live at **https://humble-bots.com** since 2026-12-15. Registered at Cloudflare (DNS there, every record *DNS only*: four `A` and four `AAAA` on `@` to GitHub Pages, `www` CNAME to `jgeating.github.io`, and the `_github-pages-challenge-jgeating` TXT that keeps the domain verified on the GitHub account; leave that one in place). Repo Settings → Pages has the custom domain with HTTPS enforced. Old `jgeating.github.io/humble-bots/...` links redirect to the domain.
