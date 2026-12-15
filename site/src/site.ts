import { existsSync } from 'node:fs';

export const SITE_TITLE = 'Humble Bots';
export const SITE_DESCRIPTION = 'Robot hardware, open libraries and engineering notes.';
export const REPO = 'https://github.com/jgeating/humble-bots';

/** Prefix a site path with the base, so links work under /humble-bots/ and at the domain root. */
export const url = (path: string) => (import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + path.replace(/^\//, ''));

export const LIBRARIES = [
  { href: 'libraries/explorer/', title: 'Actuators and motors', blurb: 'Geared joints and frameless motors, with figures of merit.' },
  { href: 'libraries/arms/explorer/', title: 'Robot arms', blurb: 'Cobots, industrial, research and hobby arms.' },
  { href: 'libraries/extrusions/explorer/', title: 'Extrusions', blurb: 'Closed aluminium profiles.' },
  { href: 'libraries/dashboard/', title: 'Library dashboard', blurb: 'Records, coverage, fill rates and gaps for every library.' },
].filter((l) => existsSync(`../${l.href}index.html`)); // list only pages that exist in this checkout
