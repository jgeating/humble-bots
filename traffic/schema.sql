-- Traffic for humblehustle.dev. One row per page view; no cookies, no IP addresses, nothing that names a person.
-- visitor: a hash of (day's secret salt, IP, browser string), so one person on one day counts once; the salt is
-- deleted after the day ends, so a hash cannot be linked to the next day or turned back into an address.
CREATE TABLE IF NOT EXISTS views (
  id TEXT PRIMARY KEY,        -- random, made by the browser, so the page can add its active time when it closes
  ts INTEGER NOT NULL,        -- unix ms, server time
  day TEXT NOT NULL,          -- YYYY-MM-DD, UTC
  path TEXT NOT NULL,         -- /libraries/fans/
  nav INTEGER NOT NULL,       -- 1: the page was opened; 0: a tab or view changed inside it (no new page view)
  view TEXT,                  -- the page's tab or view from its #address, e.g. table, machines
  title TEXT,
  ref TEXT,                   -- referring site's host name only, or a utm_source
  country TEXT,               -- two-letter code from Cloudflare
  device TEXT,                -- phone | tablet | desktop, from the window width
  browser TEXT,               -- Chrome | Safari | Firefox | Edge | other
  os TEXT,                    -- macOS | Windows | iOS | Android | Linux | other
  visitor TEXT NOT NULL,      -- daily hash, see above
  active_ms INTEGER DEFAULT 0,-- time the page was in front and the reader was doing something
  scroll INTEGER DEFAULT 0,   -- deepest scroll, percent
  owner INTEGER DEFAULT 0     -- 1: the site's owner (see owner_tokens), left out of the summary
);
CREATE INDEX IF NOT EXISTS views_day ON views(day);
CREATE INDEX IF NOT EXISTS views_path ON views(path, day);
-- clicks on links that leave the site (a datasheet, a vendor), by host
CREATE TABLE IF NOT EXISTS outbound (
  ts INTEGER NOT NULL, day TEXT NOT NULL, path TEXT NOT NULL, host TEXT NOT NULL, visitor TEXT NOT NULL, owner INTEGER DEFAULT 0
);
CREATE INDEX IF NOT EXISTS outbound_day ON outbound(day);
CREATE TABLE IF NOT EXISTS salts (day TEXT PRIMARY KEY, salt TEXT NOT NULL);
-- the owner: a random token in the cookie hh_owner, given only to a browser signed in to the lab (Cloudflare Access),
-- and the daily visitor hashes seen with it, so the owner's views without the cookie that day are marked too.
-- Existing databases: ALTER TABLE views ADD COLUMN owner INTEGER DEFAULT 0; ALTER TABLE outbound ADD COLUMN owner INTEGER DEFAULT 0;
CREATE TABLE IF NOT EXISTS owner_tokens (token TEXT PRIMARY KEY, made INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS owner_days (day TEXT NOT NULL, visitor TEXT NOT NULL, PRIMARY KEY (day, visitor));
