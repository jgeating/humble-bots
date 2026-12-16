-- Comments for humblehustle.dev. Pending until the owner approves by email.
CREATE TABLE IF NOT EXISTS comments (
  id       TEXT PRIMARY KEY,            -- 'c' + random, also the anchor #comment-<id>
  page     TEXT NOT NULL,               -- site path, e.g. /blog/some-post/
  parent   TEXT,                        -- id of the comment this replies to, or NULL
  name     TEXT NOT NULL DEFAULT '',    -- empty shows as "Anonymous"
  body     TEXT NOT NULL,
  email    TEXT,                        -- optional, only to tell them about replies; never shown
  status   TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created  INTEGER NOT NULL,            -- unix seconds
  decided  INTEGER,
  ip_hash  TEXT                         -- salted hash, for rate limiting only
);
CREATE INDEX IF NOT EXISTS comments_page ON comments (page, status, created);
CREATE INDEX IF NOT EXISTS comments_ip ON comments (ip_hash, created);

-- Addresses that asked not to get reply emails (stored as a salted hash, not the address).
CREATE TABLE IF NOT EXISTS unsubscribed (email_hash TEXT PRIMARY KEY, at INTEGER NOT NULL);
