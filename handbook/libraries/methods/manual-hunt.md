---
owner: hh-site
status: working
last_reviewed: 2026-12-16
sources: [owner feedback 2026-12-09]
---

# Manual hunt

**Use it when:** a library record lacks motor constants (R, Kt, Ke, pole pairs, currents) or inertia, or you are shown a spec image without its source.
**Result you get:** the maker's user manual, cited, with Km and inertia filled for a whole family (one manual usually covers it).

## Steps

1. Search before asking anyone: the document title or a table header + "user manual pdf".
2. Native-language queries (e.g. 用户手册, 产品手册, 规格书 for Chinese makers).
3. Shop CDNs (`/cdn/shop/files/` on Shopify stores reselling the part) often host maker manuals, and answer even when the store page is rate-limited.
4. Trade-show exhibitor PDFs and makers' GitHub datasheet repos.
5. If the maker's site is down, a Wayback snapshot of its documents page can reveal the storage-bucket URLs.
6. Read the motor table and the module table; tables as images are rendered (~220 dpi) and read by eye.
7. Sanity-check, flag, never fix: Kt against Ke (Kt ≈ √3 · Ke[V/krpm] · 60 / (2π · 1000)) and against Tmax / Imax. Inertia side unstated: decide by magnitude and flag.
8. File a drop that cites the manual URL and access date for every value.

## Check it worked

Km (from published Kt and R) and inertia now plot for the family; the spot-check finds every number on the cited page.

## Known limits

- One worked example took two searches for a 78-page manual; others are behind logins: those go to the login queue for the owner.
