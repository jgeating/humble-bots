# traffic

Who reads humblehustle.dev, what they look at and for how long, shown on the lab's Traffic page
(https://lab.humblehustle.dev/traffic/). Free tiers only: a Cloudflare Worker and a D1 database.

- [`../site/public/traffic.js`](../site/public/traffic.js): the counter. It runs on humblehustle.dev only, on every
  page (the site's layout and, through `copy-libraries.mjs`, every library page). It sends a page view, the tab or
  view a page is on (its `#address`), active time (page in front and the reader did something in the last 30 s),
  scroll depth and clicks on links that leave the site. A library page inside the site's frame passes its activity
  to the page around it, so each visit counts once.
- [`src/worker.js`](src/worker.js): stores them at `traffic.humblehustle.dev`, and answers
  `lab.humblehustle.dev/api/traffic?days=N` with the summary. That address is behind the lab's Cloudflare Access
  sign-in, and the Worker checks Access's signed token as well.
- [`schema.sql`](schema.sql): two tables and the daily salts.

Privacy: no cookies and nothing stored in the reader's browser. IP addresses are never stored. A visitor is a hash
of the day's random salt, the address and the browser string, and each salt is deleted after its day, so visitors
can't be followed from one day to the next. Readers who send Do Not Track or Global Privacy Control aren't counted,
and neither are known bots. Rows older than 400 days are deleted by a daily cron.

The owner's own visits are kept apart. Each lab page, once a day, calls `lab.humblehustle.dev/api/traffic/me`
(behind Access), which gives that browser the cookie `hh_owner` on `.humblehustle.dev` and marks the day's views from
that browser and network as the owner's. The counter sends the cookie with its requests, so the owner's views are
stored with `owner = 1` and left out of every number on the Traffic page, which says how much it left out and can
show them again. Only the signed-in owner ever gets a cookie; readers get none.

```bash
npm install
npm run db:remote     # tables, once
npm run deploy        # needs `npx wrangler login` once
```
