import { url } from '../nav';
import { categories } from './posts';
/** Blog tabs: All, then one per category. */
export async function blogTabs(active: string) {
  return [{ href: url('blog/'), title: 'All', on: active === '' },
    ...(await categories()).map((t) => ({ href: url(`blog/category/${t}/`), title: t, on: active === t }))];
}
