# Brief: local job shop sweep (Greater Boston, ~80 km)

The owner, a robotics hardware maker in Greater Boston, wants every conventional machine shop / job shop in
your region that could make robot parts: CNC milled and turned aluminium and steel parts, 5-axis, Swiss,
sheet metal, waterjet, EDM, welding/fab, plus finishing (anodize) shops. Read and follow
libraries/shops/SCHEMA.md (in the humble-hustle checkout) exactly.

What matters most, in order:
1. **Finding them all** in your region (aim for every shop with a web presence). Sources: Thomasnet
   category pages for your towns, MassMEP / NH MEP / Polaris MEP (RI) directories, state "made in" directories,
   NTMA / PMPA member lists, chamber of commerce lists, industrial park tenant lists, Manta, list articles,
   reddit (r/boston, r/machinists, r/AskEngineers threads asking "machine shop near Boston"), MIT/Harvard/
   Northeastern makerspace or lab vendor lists, and each shop's own site.
2. **The machine list** for each job shop: open its Equipment / Capabilities / Machinery / Facility page
   (also PDF equipment lists, and capability brochures), record every machine with make, model, type, count,
   axes and travels in mm (keep the stated inch text in `stated`). If no list is public say so
   (`machine_list_status: none_public`). Do not invent machines.
3. **Industries served** as the shop itself markets them (Industries / Markets page): `industries` ids plus
   `industries_stated` and `industries_url`.
4. Address (street, town, state), lat/lon (geocode the street address from public data where you can, else
   town centre, and set `geo_basis`), employees if stated, certifications, processes, materials, tolerance,
   quoting method, a <=35-word blurb from their own pages.

Rules: cite a page for every shop (`source`); null beats a guess; metric; never log in, never create
accounts, never accept terms, never submit an RFQ/contact form. Web fetch only. List blocked sites in `blocked`.
Skip shops clearly outside your region; if you find one in a neighbouring region, include it anyway (the
builder dedupes). Include network partners if a shop says it is one (note it). Prototype shops at companies
(captive, not taking outside work) are `captive_proto` only if they do take outside work; else skip.

Write your drop as JSON to the path you were given, and validate it parses
(`python3 -c 'import json;json.load(open(PATH))'`). Write partial results early and rewrite as you go so
nothing is lost. Report back: shop count, how many have a full or partial machine list, the 5 most
capable shops for robot parts with one line each, and what was blocked.
