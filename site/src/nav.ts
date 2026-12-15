// The site map: sections (sidebar) → pages (sidebar children) → tabs (top of the page).
// Every page on the site comes from here; add a page or tab by adding a line.
//
// A tab shows one of:
//   doc:   a Markdown file of this repository, path from the repo root (rendered in the site)
//   embed: a static page copied into the site (library explorers, interactive figures), shown full-height
//   md:    a Markdown file in site/src/content/projects/
import { existsSync, readdirSync } from 'node:fs';

export type Tab = { slug: string; title: string; doc?: string; embed?: string; from?: string; md?: string; soon?: boolean }; // from: repo file an embed is copied from; soon: placeholder
export type Page = { slug: string; title: string; blurb: string; tabs: Tab[]; group?: string; bare?: boolean };
// group: sidebar subheading (Libraries). bare: the embedded app fills the page, with no title, tabs or comments.
export type Section = { slug: string; title: string; icon: string; blurb: string; pages: Page[] };

const ALL: Section[] = [
  { slug: 'blog', title: 'Blog', icon: 'blog', blurb: 'Engineering notes, builds and whatever I am chewing on.', pages: [] }, // pages filled from posts
  {
    slug: 'libraries', title: 'Libraries', icon: 'libraries', blurb: 'Vendor lists for making and buying parts, and open benchmark libraries of bought robot parts.',
    pages: [
      { slug: 'manufacturing', title: 'Manufacturing', group: 'Vendor lists', blurb: 'Machine shops and fabricators, local ones first.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/shops/' } ] },
      { slug: 'components', title: 'Components', group: 'Vendor lists', blurb: 'Makers and sellers of robot parts, by category.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/vendors/' },
        { slug: 'notes', title: 'Notes', doc: 'libraries/vendors/README.md' } ] },
      { slug: 'actuators', title: 'Actuators', group: 'Libraries', bare: true, blurb: 'Geared and direct-drive robot joints, with figures of merit.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/explorer/' } ] }, // owner 12-15: no title, Schema or Comments tabs
      { slug: 'motors', title: 'Motors', group: 'Libraries', blurb: 'Frameless and housed motors for robot joints: size, torque, Km, price.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/motors/explorer/' },
        { slug: 'notes', title: 'Notes', doc: 'libraries/motors/README.md' } ] },
      { slug: 'arms', title: 'Robot arms', group: 'Libraries', blurb: 'Cobots, industrial, research and hobby arms.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/arms/explorer/' },
        { slug: 'notes', title: 'Notes', doc: 'libraries/arms/README.md' },
        { slug: 'schema', title: 'Schema', doc: 'libraries/arms/SCHEMA.md' } ] },
      { slug: 'extrusions', title: 'Extrusions', group: 'Libraries', blurb: 'Closed aluminium profiles.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/extrusions/explorer/' },
        { slug: 'notes', title: 'Notes', doc: 'libraries/extrusions/README.md' },
        { slug: 'schema', title: 'Schema', doc: 'libraries/extrusions/SCHEMA.md' } ] },
      { slug: 'fans', title: 'Fans', group: 'Libraries', blurb: 'Axial fans and blowers: airflow, pressure, noise and P-Q curves.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/fans/explorer/' },
        { slug: 'notes', title: 'Notes', doc: 'libraries/fans/README.md' },
        { slug: 'schema', title: 'Schema', doc: 'libraries/fans/SCHEMA.md' } ] },
      { slug: 'dashboard', title: 'Dashboard', group: 'Libraries', blurb: 'Records, coverage, fill rates and gaps for every library.', tabs: [
        { slug: '', title: 'Dashboard', embed: 'libraries/dashboard/' } ] },
    ],
  },
  {
    slug: 'workflows', title: 'Workflows', icon: 'workflows', blurb: 'How one person and a few AI agents build hardware together.',
    pages: [
      { slug: 'mcad', title: 'Agentic MCAD', blurb: 'Skeleton-first mechanical CAD, drawn by an agent and finished by hand.', tabs: [
        { slug: '', title: 'Overview', doc: 'cad/WORKFLOWS.md' },
        { slug: 'interactive', title: 'Interactive', embed: 'embed/cad-workflows.html', from: 'cad/workflows.html' },
        { slug: 'method', title: 'Method', doc: 'cad/METHOD.md' },
        { slug: 'fusion-gotchas', title: 'Fusion gotchas', doc: 'cad/FUSION_GOTCHAS.md' },
        { slug: 'onshape-gotchas', title: 'Onshape gotchas', doc: 'cad/ONSHAPE_GOTCHAS.md' } ] },
      { slug: 'ecad', title: 'Agentic ECAD', blurb: 'Circuit boards from brief to order: a hub for the owner, and review that gets more rigorous each phase.', tabs: [
        { slug: '', title: 'Interactive', embed: 'embed/pcba/index.html', from: 'pcba/index.html' },
        { slug: 'process', title: 'Process', doc: 'pcba/PROCESS.md' },
        { slug: 'starter', title: 'Starter kit', doc: 'pcba/starter/README.md' },
        { slug: 'agent-guide', title: 'Agent guide', doc: 'pcba/starter/AGENT.md' } ] },
    ],
  },
  {
    slug: 'projects', title: 'Projects', icon: 'projects', blurb: 'Hardware in progress.',
    pages: [
      { slug: 'penny', title: 'Penny', blurb: 'A rideable swerve-drive robot.', tabs: [
        { slug: '', title: 'Overview', md: 'penny' } ] },
      { slug: 'knob', title: 'Knob', blurb: 'Coming soon.', tabs: [] },
      { slug: 'robot-arm', title: 'Robot arm', blurb: 'Coming soon.', tabs: [] },
    ],
  },
];

// RELEASED: the pages the public may read (owner, 2026-12-15: "The libraries are fine and the PCBA
// design process ... Everything else should be placeholders I let out one by one when I say so").
// Later that day: Workflows = Agentic MCAD (coming soon) and Agentic ECAD only; no Tools section;
// Projects = Penny, Knob, Robot arm (A0 is not shown anywhere).
// Any other page keeps its name in the sidebar but shows only a placeholder, and none of its files
// are rendered or copied. Release a page by adding "section/page" here, only on the owner's word.
export const RELEASED = new Set(['libraries/*', 'workflows/ecad']);
const released = (s: string, p: string) => RELEASED.has(`${s}/*`) || RELEASED.has(`${s}/${p}`);
const SOON: Tab[] = [{ slug: '', title: 'Overview', soon: true }];

// A tab is listed only if its source file is in this checkout (builds run from site/); a page with
// none left shows the 'Coming soon' placeholder, so work not yet pushed never shows up as an empty page.
const present = (t: Tab) =>
  t.doc ? existsSync(`../${t.doc}`) : t.from ? existsSync(`../${t.from}`)
  : t.embed?.startsWith('libraries/') ? existsSync(`../${t.embed}index.html`) : true;
export const SECTIONS: Section[] = ALL.map((s) => ({
  ...s,
  pages: s.pages.map((p) => {
    const tabs = released(s.slug, p.slug) ? p.tabs.filter(present) : [];
    return tabs.length ? { ...p, tabs } : { ...p, blurb: 'Coming soon.', tabs: SOON }; // unreleased, or released but not pushed yet
  })
    .map((p) => (p.tabs[0].slug ? { ...p, tabs: [{ ...p.tabs[0], slug: '' }, ...p.tabs.slice(1)] } : p)), // first tab is the page's own URL
}));

export const SITE_TITLE = 'Humble Bots';
export const SITE_DESCRIPTION = 'Robot hardware built by one person and a few AI agents: open part libraries, methods and notes.';
export const REPO = 'https://github.com/jgeating/humble-bots';

/** Prefix a site path with the base, so links work at any base path. */
export const url = (path = '') => import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, '');

export const pageUrl = (s: string, p: string, t = '') => url([s, p, t].filter(Boolean).join('/') + '/');

/** Every doc the site renders, repo path → site URL (used at build time to rewrite links between docs). */
export function docRoutes(base: string) {
  const b = base.replace(/\/$/, '');
  const map: Record<string, string> = {};
  for (const s of SECTIONS) for (const p of s.pages) for (const t of p.tabs)
    for (const f of [t.doc, t.from]) if (f) map[f] = `${b}/${[s.slug, p.slug, t.slug].filter(Boolean).join('/')}/`;
  // pages copied into the site as they are (copy-libraries.mjs EMBED_DIRS)
  if (existsSync('../pcba/hubs')) for (const f of readdirSync('../pcba/hubs')) if (f.endsWith('.html')) map[`pcba/hubs/${f}`] = `${b}/embed/pcba/hubs/${f}`;
  return map;
}
