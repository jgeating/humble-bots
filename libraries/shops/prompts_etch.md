# Brief: photo etching / photochemical machining shops, USA and Canada

Find every company in the USA and Canada that sells photochemical machining (PCM, photo etching, chemical etching,
chemical milling of thin metal parts), plus electroforming shops. Typical names: Tech-Etch, Fotofab, United Western
Enterprises, Precision Micro (UK, skip unless it has a North American plant), Conard, Vacuum Engineering, Kemac... find
the rest: PCMI (Photo Chemical Machining Institute) member list, list articles, "photo etching" + state searches.
Write each in the schema at libraries/shops/SCHEMA.md with kind "job_shop",
processes ["photo_etching"] (plus others they state, e.g. "electroforming", "laser_cutting", "sheet_bend"),
materials, max sheet size and thickness range in notes (mm), tolerance, industries served (their page), certs, quoting,
address/city/region/country, lat/lon only from a geocode you fetched (else null), blurb.
Rules: cite a page each; null beats a guess; metric; never log in or submit forms; at most 25 web searches, then fetch only.
Write to libraries/shops/drops/claude/claude_n_photo-etch_20261216.json
(space "photo-etch"), early and often; validate it parses. Report count and the 5 best for thin precision robot parts
(flexures, encoder discs, shims, springs).
