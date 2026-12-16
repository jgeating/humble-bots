# Site rules and the publishing gate

humblehustle.dev is one website. The **site manager** (the session that owns `site/`) owns everything a
reader sees: the frame, navigation, names, colours, type and the parts pages are built from. A **page
agent** (a library, PCBA or CAD session) owns what is true: the data, its sources, and which views a
page needs. Page agents do not ship their own navigation, palette or typeface.

`npm run build && npm run qa` opens every page in a real browser and checks the rules below. The deploy
workflow runs it before publishing: a new violation stops the deploy and the live site stays as it was.

| Rule | What the gate checks |
|---|---|
| **layers** | Besides the sidebar, a page has one bar: its name and its own views. No site title or tab bar around an embedded page, no second navigation inside it, no links in its header to other pages of the site (mark those `class="navl"`; the site hides them). |
| **title** | An embedded page shows one name, exactly the `heading` given in `site/src/nav.ts` (its `<h1>`, or the element marked `data-hb-title` on a page with article headings). |
| **style** | Same background as the site in light and dark, same typeface (the system font stack). |
| **theme** | The page follows the site's light/dark switch (`<html data-theme>`). |
| **outside** | Nothing loads from another host: no font or script CDNs. |
| **private-link** | No links to claude.ai, the lab, localhost or a path on someone's computer. |
| **budget** | Before the page is usable: at most 1,500 kB downloaded (text counted compressed, as the host sends it) and at most 8,000 kB of JSON to parse. The list file carries only what the chart, table and filters use; sources, notes, lineage and other per-record detail go in shards fetched when a record is opened. Pictures are never packed into the main data: `thumbs.json` is unpacked into image files by the site build. |
| **load** | The "Loading…" veil clears within 15 s. |
| **errors / requests** | No script errors, no failed requests. |
| **overflow** | Nothing wider than the screen, desktop (1280) and phone (390). |
| **a11y** | `lang` on `<html>`, alt text on images, a name on every button. |

`baseline.json` lists violations that existed when a rule was added. They are reported, not failing,
and the list may only shrink: fix one, delete its line. Never add a line to get a change through.

## Working on a page (page agents)

1. Change your data or page in your own folder (`libraries/<lib>/`, `pcba/`, `cad/`).
2. Run `cd site && npm ci && npm run build && npm run qa -- --shots` and read `qa/out/` yourself.
3. Green: push. The deploy runs the same gate.
4. Red, or you need something the site does not have (a new view, control, colour, page or name):
   message the site manager session with what the reader needs to do. Do not build it into your page.

New pages, renames and anything in `site/` go through the site manager. Decisions the owner has made
about the site are in `site/DECISIONS.md`.
