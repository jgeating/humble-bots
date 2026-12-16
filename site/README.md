# site

The public website, **https://humblehustle.dev**: Blog, Libraries, Workflows, Projects and Tools. Astro, static, deployed to GitHub Pages by [`.github/workflows/pages.yml`](../.github/workflows/pages.yml) when the `live` branch moves. Pushing to `main` publishes nothing: run `npm run release` ([rules](qa/RULES.md)).

```bash
npm install                    # once
npm run dev                    # http://localhost:4321, drafts shown, live reload
npm run new -- "Post title"    # new draft in src/content/blog/
npm run build                  # dist/ = site + explorers and embeds copied in
```

**Layout.** A collapsible sidebar is the one navigation: sections, each opening to its pages. It folds to an icon rail on desktop (remembered) and becomes a drawer on phones. A page made of several Markdown docs can split them into **tabs across the top**.

**Adding pages.** Everything comes from [`src/nav.ts`](src/nav.ts): section → page → tabs. A tab shows one of:
- `doc`: a Markdown file of this repository, rendered in the site. Links between rendered docs stay in the site; others go to GitHub.
- `embed`: a finished page (a library explorer, the PCBA site), copied in by [`scripts/copy-libraries.mjs`](scripts/copy-libraries.mjs).

**An embedded page is the whole page.** It already has its own header and navigation, so the site adds no
title, tab bar or Comments tab around it, and never tabs for the files behind it (process doc, schema,
starter kit): the page links to those itself. A page with an `embed` has exactly one tab; `nav.ts` fails
the build otherwise. (Owner, 2026-12-15, after the PCBA site was wrapped in five redundant tabs.)
- `md`: a write-up in `src/content/projects/`.

A library page is listed only when its explorer exists in the checkout.

**Writing a post.** One `.md` (or `.mdx`) per post in `src/content/blog/`. Front matter: `title`, `description`, `date`, `tags` (categories, shown as Blog tabs), `draft`. Math is KaTeX (`$K_m$`, `$$…$$`); ```` ```mermaid ```` blocks render as diagrams. The draft `2026-12-15-post-cheatsheet.md` shows every feature.

**Light and dark.** [`public/theme.js`](public/theme.js) stores the choice and sets `<html data-theme>`; with none it follows the system. The sidebar has the switch; embedded pages follow it, and opened on their own they get a small floating one.

**Look.** Same palette as the library explorers (grey-green neutrals, teal accent) so embeds look native. Tokens at the top of [`src/styles/global.css`](src/styles/global.css).

## Domain

Registered at Cloudflare (humblehustle.dev, since 2026-12-15). DNS there, *DNS only*: `@` and `www` are CNAMEs to `jgeating.github.io` (Cloudflare flattens the one on `@`). Repo Settings → Pages has the custom domain with HTTPS enforced. `comments` is the comments Worker's own record. The old domain, humble-bots.com, forwards every address here until at least 2027-12.
