# site

The public website, **https://humble-bots.com**: Blog, Libraries, Workflows, Projects and Tools. Astro, static, deployed to GitHub Pages by [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) on every push to `main`.

```bash
npm install                    # once
npm run dev                    # http://localhost:4321, drafts shown, live reload
npm run new -- "Post title"    # new draft in src/content/blog/
npm run build                  # dist/ = site + explorers and embeds copied in
```

**Layout.** A collapsible sidebar is the one navigation: sections, each opening to its pages. It folds to an icon rail on desktop (remembered) and becomes a drawer on phones. A page splits into parts with **tabs across the top**; that is the default way to organise sub-pages.

**Adding pages.** Everything comes from [`src/nav.ts`](src/nav.ts): section → page → tabs. A tab shows one of:
- `doc`: a Markdown file of this repository, rendered in the site. Links between rendered docs stay in the site; others go to GitHub.
- `embed`: a full-height static page (library explorers, interactive figures), copied in by [`scripts/copy-libraries.mjs`](scripts/copy-libraries.mjs).
- `md`: a write-up in `src/content/projects/`.

A library page is listed only when its explorer exists in the checkout.

**Writing a post.** One `.md` (or `.mdx`) per post in `src/content/blog/`. Front matter: `title`, `description`, `date`, `tags` (categories, shown as Blog tabs), `draft`. Math is KaTeX (`$K_m$`, `$$…$$`); ```` ```mermaid ```` blocks render as diagrams. The draft `2026-12-15-post-cheatsheet.md` shows every feature.

**Light and dark.** [`public/theme.js`](public/theme.js) stores the choice and sets `<html data-theme>`; with none it follows the system. The sidebar has the switch; embedded pages follow it, and opened on their own they get a small floating one.

**Look.** Same palette as the library explorers (grey-green neutrals, teal accent) so embeds look native. Tokens at the top of [`src/styles/global.css`](src/styles/global.css).

## Domain

Registered at Cloudflare. DNS there, every record *DNS only*: four `A` and four `AAAA` on `@` to GitHub Pages, `www` CNAME to `jgeating.github.io`, and the `_github-pages-challenge-jgeating` TXT that keeps the domain verified on the GitHub account (leave it). Repo Settings → Pages has the custom domain with HTTPS enforced. Old `jgeating.github.io/humble-bots/...` links redirect to the domain.
