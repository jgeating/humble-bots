# Completeness sweep brief (owner 2026-11-26)

Owner: "Make sure you collect all the info you can regardless of whether it is plotted. Go for
completeness in quantitative information."

You get a list of actuators already in the benchmark (vendor, name, the source URLs we have, and the
fields still missing). For EACH row, find the maker's datasheet / manual / product page (start from the
listed sources, then the maker's download centre, then official store and distributor pages) and fill
**every** number it publishes from the field list in SCHEMA.md section "Full quantitative field list"
(read libraries/actuators/SCHEMA.md, relative to the repository root, first). Anything
numeric that has no field goes in `specs_extra`. Also re-read fields we already have: if the datasheet
disagrees, put the datasheet value in your record (the builder flags the conflict; never average).

Rules:
- Copy the maker's number and basis exactly (rated vs peak, A rms vs A peak, line-line vs phase,
  output vs motor side). Unknown = omit or null. Doubts in `flags`. Never estimate or derive.
- Every number needs `field_src` pointing at the source that states it (index into your `sources`).
  Source kinds: datasheet / manual / store / forum / teardown. Access date 2026-11-26.
- `vendor` and `name` must be copied EXACTLY from the list so your record merges onto the row.
- PDFs: download with curl into the scratch folder given below (never into the repo), read them
  (pdftotext if available, or the Read tool), and cite the PDF URL.
- If a site refuses you (403, 429, login, captcha), add it to `blocked` and move on. Do not retry it
  with another tool, client or endpoint (curl, API/JSON URLs, other user agents). No contacting sellers.
- New variants you find that are not in the list: add them as full new records (they are welcome).
- Do not open the other agents' drop folders (gemini/actuator_research/, chatgpt/actuator_research/): the builder
  merges their drops itself, and a record copied from one would count the same source twice as corroboration.
  What has been searched, by anyone, is in SEARCHED.md.

Output: ONE JSON file at the path given below:
{"drop": "<name>", "author": "claude-subagent", "date": "2026-11-26", "kind": "records",
 "searched": [...], "blocked": [...], "leads": [...], "records": [ ... ]}
Validate: python3 -c "import json,sys;json.load(open(sys.argv[1]))" <path>
Finish with 4 lines: rows filled, average numbers added per row, fields never published by these
makers, anything suspicious.
