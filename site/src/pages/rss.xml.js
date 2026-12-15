import rss from '@astrojs/rss';
import { posts } from '../posts';
import { SITE_TITLE, SITE_DESCRIPTION } from '../site';

export async function GET(context) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: new URL(base + '/', context.site).href,
    items: (await posts()).map((p) => ({
      title: p.data.title, description: p.data.description, pubDate: p.data.date, link: `${base}/blog/${p.id}/`,
    })),
  });
}
