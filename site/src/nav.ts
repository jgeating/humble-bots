// The site map: sections (sidebar) → pages (sidebar children) → tabs (top of the page).
// Every page on the site comes from here; add a page or tab by adding a line.
//
// A tab shows one of:
//   doc:   a Markdown file of this repository, path from the repo root (rendered in the site)
//   embed: a static page copied into the site (library explorers, interactive figures), shown full-height
//   md:    a Markdown file in site/src/content/projects/
import { existsSync, readdirSync } from 'node:fs';

export type Tab = { slug: string; title: string; doc?: string; embed?: string; from?: string; md?: string; soon?: boolean }; // from: repo file an embed is copied from; soon: placeholder
export type Page = { slug: string; title: string; blurb: string; tabs: Tab[] };
export type Section = { slug: string; title: string; icon: string; blurb: string; pages: Page[] };

const ALL: Section[] = [
  { slug: 'blog', title: 'Blog', icon: 'blog', blurb: 'Engineering notes, builds and whatever I am chewing on.', pages: [] }, // pages filled from posts
  {
    slug: 'libraries', title: 'Libraries', icon: 'libraries', blurb: 'Open benchmark libraries of bought robot parts, each with an explorer.',
    pages: [
      { slug: 'actuators', title: 'Actuators', blurb: 'Geared and direct-drive robot joints, with figures of merit.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/explorer/' },
        { slug: 'schema', title: 'Schema', doc: 'libraries/actuators/SCHEMA.md' } ] },
      { slug: 'motors', title: 'Motors', blurb: 'Frameless and housed motors for robot joints: size, torque, Km, price.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/motors/explorer/' },
        { slug: 'notes', title: 'Notes', doc: 'libraries/motors/README.md' } ] },
      { slug: 'arms', title: 'Robot arms', blurb: 'Cobots, industrial, research and hobby arms.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/arms/explorer/' },
        { slug: 'notes', title: 'Notes', doc: 'libraries/arms/README.md' },
        { slug: 'schema', title: 'Schema', doc: 'libraries/arms/SCHEMA.md' } ] },
      { slug: 'extrusions', title: 'Extrusions', blurb: 'Closed aluminium profiles.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/extrusions/explorer/' },
        { slug: 'notes', title: 'Notes', doc: 'libraries/extrusions/README.md' },
        { slug: 'schema', title: 'Schema', doc: 'libraries/extrusions/SCHEMA.md' } ] },
      { slug: 'fans', title: 'Fans', blurb: 'Axial fans and blowers: airflow, pressure, noise and P-Q curves.', tabs: [
        { slug: '', title: 'Explorer', embed: 'libraries/fans/explorer/' },
        { slug: 'notes', title: 'Notes', doc: 'libraries/fans/README.md' },
        { slug: 'schema', title: 'Schema', doc: 'libraries/fans/SCHEMA.md' } ] },
      { slug: 'dashboard', title: 'Dashboard', blurb: 'Records, coverage, fill rates and gaps for every library.', tabs: [
        { slug: '', title: 'Dashboard', embed: 'libraries/dashboard/' } ] },
    ],
  },
  {
    slug: 'workflows', title: 'Workflows', icon: 'workflows', blurb: 'How one person and a few AI agents build hardware together.',
    pages: [
      { slug: 'agentic-cad', title: 'Agentic CAD', blurb: 'Skeleton-first CAD in Fusion, drawn by an agent and finished by hand.', tabs: [
        { slug: '', title: 'Overview', doc: 'cad/WORKFLOWS.md' },
        { slug: 'interactive', title: 'Interactive', embed: 'embed/cad-workflows.html', from: 'cad/workflows.html' },
        { slug: 'method', title: 'Method', doc: 'cad/METHOD.md' },
        { slug: 'fusion-gotchas', title: 'Fusion gotchas', doc: 'cad/FUSION_GOTCHAS.md' },
        { slug: 'onshape-gotchas', title: 'Onshape gotchas', doc: 'cad/ONSHAPE_GOTCHAS.md' } ] },
      { slug: 'pcba', title: 'PCBAs', blurb: 'Circuit boards from brief to order: a hub for the owner, and review that gets more rigorous each phase.', tabs: [
        { slug: '', title: 'Interactive', embed: 'embed/pcba/index.html', from: 'pcba/index.html' },
        { slug: 'process', title: 'Process', doc: 'pcba/PROCESS.md' },
        { slug: 'starter', title: 'Starter kit', doc: 'pcba/starter/README.md' },
        { slug: 'agent-guide', title: 'Agent guide', doc: 'pcba/starter/AGENT.md' } ] },
      { slug: 'agent-protocol', title: 'Agent protocol', blurb: 'Several agents, one git repository: worktrees, tiers, claims, inbox.', tabs: [
        { slug: '', title: 'Protocol', doc: 'protocol/PROTOCOL.md' },
        { slug: 'tiers', title: 'Evidence tiers', doc: 'protocol/TIERS.md' },
        { slug: 'roles', title: 'Roles', doc: 'protocol/ROLES.md' },
        { slug: 'inbox', title: 'Inbox', doc: 'protocol/INBOX.md' },
        { slug: 'tick', title: 'Tick', doc: 'protocol/TICK.md' },
        { slug: 'setup', title: 'Setup', doc: 'protocol/SETUP.md' } ] },
      { slug: 'engineering', title: 'Engineering', blurb: 'Deep modules, data continuity and one gate per phase.', tabs: [
        { slug: '', title: 'Extended workflows', doc: 'docs/EXTENDED_ENGINEERING_WORKFLOWS.md' } ] },
    ],
  },
  {
    slug: 'projects', title: 'Projects', icon: 'projects', blurb: 'Hardware in progress.',
    pages: [
      { slug: 'a0', title: 'A0 actuator', blurb: 'Axial-flux motor, encoder and cycloid in one joint.', tabs: [
        { slug: '', title: 'Overview', md: 'a0' } ] },
      { slug: 'penny', title: 'Penny', blurb: 'A rideable swerve-drive robot.', tabs: [
        { slug: '', title: 'Overview', md: 'penny' } ] },
    ],
  },
  {
    slug: 'tools', title: 'Tools', icon: 'tools', blurb: 'The scripts and checkers behind the work.',
    pages: [
      { slug: 'cad', title: 'CAD', blurb: 'Onshape and build123d helpers, settings and assessments.', tabs: [
        { slug: '', title: 'Overview', doc: 'tools/cad/README.md' } ] },
      { slug: 'pcb', title: 'PCB', blurb: 'KiCad review method and JLCPCB manufacturability checks.', tabs: [
        { slug: '', title: 'Overview', doc: 'tools/pcba/README.md' },
        { slug: 'review', title: 'Design and review', doc: 'tools/pcba/DESIGN_AND_REVIEW_METHODOLOGY.md' },
        { slug: 'jlcpcb', title: 'JLCPCB checks', doc: 'tools/pcba/JLCPCB_MANUFACTURABILITY.md' } ] },
      { slug: 'sim', title: 'Simulation', blurb: 'A CLI that sends FEA jobs to a Slurm workstation.', tabs: [
        { slug: '', title: 'Overview', doc: 'tools/sim/README.md' },
        { slug: 'job-spec', title: 'Job spec', doc: 'tools/sim/JOB_SPEC.md' } ] },
      { slug: 'knowledge', title: 'Knowledge', blurb: 'First principles as small tested models.', tabs: [
        { slug: '', title: 'Overview', doc: 'knowledge/README.md' },
        { slug: 'domains', title: 'Domains', doc: 'knowledge/DOMAINS.md' },
        { slug: 'lessons', title: 'Lessons', doc: 'knowledge/LESSONS.md' } ] },
      { slug: 'benchmarks', title: 'Benchmarks', blurb: 'Problems with known answers, for checking agents and solvers.', tabs: [
        { slug: '', title: 'Overview', doc: 'benchmarks/README.md' } ] },
      { slug: 'toolbox', title: 'Toolbox', blurb: 'Small utilities.', tabs: [
        { slug: '', title: 'Overview', doc: 'tools/toolbox/README.md' } ] },
    ],
  },
];

// RELEASED: the pages the public may read (owner, 2026-12-15: "The libraries are fine and the PCBA
// design process ... Everything else should be placeholders I let out one by one when I say so").
// Any other page keeps its name in the sidebar but shows only a placeholder, and none of its files
// are rendered or copied. Release a page by adding "section/page" here, only on the owner's word.
export const RELEASED = new Set(['libraries/*', 'workflows/pcba']);
const released = (s: string, p: string) => RELEASED.has(`${s}/*`) || RELEASED.has(`${s}/${p}`);
const SOON: Tab[] = [{ slug: '', title: 'Overview', soon: true }];

// A tab is listed only if its source file is in this checkout (builds run from site/), and a page
// only if it keeps a tab, so work not yet pushed never shows up as an empty page.
const present = (t: Tab) =>
  t.doc ? existsSync(`../${t.doc}`) : t.from ? existsSync(`../${t.from}`)
  : t.embed?.startsWith('libraries/') ? existsSync(`../${t.embed}index.html`) : true;
export const SECTIONS: Section[] = ALL.map((s) => ({
  ...s,
  pages: s.pages.map((p) => (released(s.slug, p.slug) ? { ...p, tabs: p.tabs.filter(present) } : { ...p, blurb: 'Coming soon.', tabs: SOON }))
    .filter((p) => p.tabs.length > 0)
    .map((p) => (p.tabs[0].slug ? { ...p, tabs: [{ ...p.tabs[0], slug: '' }, ...p.tabs.slice(1)] } : p)), // first tab is the page's own URL
}));

export const SITE_TITLE = 'Humble Bots';
export const SITE_DESCRIPTION = 'Robot hardware built by one person and a few AI agents: open part libraries, methods, tools and notes.';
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
