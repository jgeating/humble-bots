# Brief: resolve directory-only shops (stage 2)

You get a JSON list of machine shops near Boston that came from directories: name, town, maybe an address,
usually no website. For each one, in order:
1. Find its own website. Guess likely domains first and fetch them (name without spaces/Inc/LLC + .com,
   initials + machine.com, etc.; check the page names the shop and its town). Use web search only when guessing
   fails; the search budget is shared and small, so keep searches to about 1 per 3 shops.
2. On its own site read the Equipment / Capabilities / Facility page and the Industries / Markets page. Record
   every machine (make, model, type, count, travels in mm, stated text), industries served, processes, certs,
   street address, employees, quoting method, a <=35-word blurb, as in
   libraries/shops/SCHEMA.md (in the humble-hustle checkout).
3. If you can find no site, or it is closed/moved/acquired, still write the shop with what you learned and set
   "status": "closed" | "acquired:<by whom>" | "not_found" | "no_site" plus a note on the evidence.
Keep the shop's `name` exactly as given (the builder matches on it), and add "resolves": "<id>".
Set kind to job_shop, finisher, captive_proto, or lead (still unknown). lat/lon: from a street address only if you
have a geocode from public data you fetched; else leave null (the builder uses the town centre).
Rules: cite a page; null beats a guess; metric (keep inch text in `stated`); never log in, never submit forms,
never accept terms. Write results to the given drop path early and rewrite as you go, and validate it parses.
Report: how many resolved with a site, how many with machine lists, how many closed/not found, the 5 best
shops for robot parts with one line each.
