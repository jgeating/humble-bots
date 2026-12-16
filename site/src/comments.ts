// Comments (owner, 2026-12-15): anyone, no login, moderated by email. Service: ../comments/.
// Shown under blog posts and as a "Comments" tab on released pages, once `enabled` is true.
// COMMENTS_ENDPOINT / COMMENTS_SITEKEY override for local testing (wrangler dev + Turnstile test key).
export const COMMENTS = {
  enabled: true || !!process.env.COMMENTS_ENDPOINT,
  endpoint: process.env.COMMENTS_ENDPOINT || 'https://comments.humblehustle.dev',
  sitekey: process.env.COMMENTS_SITEKEY || '0x4AAAAAAGxclIW4y1hSnsE4', // public site key of the Turnstile widget "humble-hustle comments"
};

/** Released pages get a Comments tab (placeholders do not); the thread belongs to the page, not a tab. */
export function withComments<T extends { soon?: boolean }>(tabs: T[], bare = false): (T | { slug: string; title: string; comments: true })[] {
  return COMMENTS.enabled && !bare && !tabs[0]?.soon ? [...tabs, { slug: 'comments', title: 'Comments', comments: true as const }] : tabs;
}
