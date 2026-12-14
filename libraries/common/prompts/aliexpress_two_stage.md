# AliExpress, two stages: find the maker there, then go direct (every library)

Owner, 2026-12-14 (voice): the libraries are for the obscure overseas vendors, not McMaster or Misumi, and less
Amazon; AliExpress is the gateway to them. Approved plan: use AliExpress to find makers, then go to each maker
directly for the details.

## Stage 1: AliExpress search results (space `aliexpress`)

- Read AliExpress **search result pages** only. Item pages redirect to a login wall: do not sign in, do not retry
  them another way; one `blocked` line per drop is enough.
- From each in-scope listing keep: title, price as shown, the store name and store URL where the results show them,
  and any maker or brand named in the title (e.g. "DAMIAO", "Chalco", "RobStride").
- Before searching, read the library's `SEARCHED.md`: its query list and its **Makers found via AliExpress** table.
  Do not repeat a query; spend the night on new terms (Chinese titles, model numbers, result pages 2+).
- File a record only where the snippet gives enough for one (flag `summary_only`); put every maker or store in the
  drop's `makers` list, even with no record.

## Stage 2: each maker directly (space `aliexpress-makers`)

- Take makers marked *not chased* in SEARCHED.md (or found tonight). Find their own site, then their Alibaba,
  Made-in-China and 1688 pages. Read datasheets, dimensioned drawings, CAD downloads that need no account.
- File records from those pages (they are the source; the AliExpress listing stays as a price and buy route).
- Record the result for every maker you chased, found or not:

```jsonc
"makers": [{"name": "DAMIAO", "found_via": "aliexpress", "store": "DAMIAO Official Store",
            "listings": ["https://www.aliexpress.com/item/..."],
            "stage2": {"status": "done",            // done | partial | blocked | no_site | pending
                       "sites": ["https://www.damiaokeji.com/..."], "got": "datasheet, drawing",
                       "notes": "CAD behind login: blocked"}}]
```

- Sites that refuse (403, 429, login, captcha, account-only CAD) are `blocked`, never retried another way. Never
  contact a seller, open a chat or ask for a quote.

The builder folds `makers` and every record with an AliExpress source into SEARCHED.md, so the next run (Claude,
Gemini or ChatGPT) sees which makers were chased, how far, and which still wait.
