# Sinogar series rows filled with a size (library agent, 2026-12-16)

Four Sinogar rows came in from `claude_n_new-extruders_20261214` as series listings with no size, so their names end
"(series listing, size not stated)". The L0 fill (`claude_n_fill-l0_20261215`) then gave each the first row of the
size table printed in the listing's own picture (outer size, bore, corner holes, pitch). The name no longer fits.

| id | size filled from the listing's table | name fix |
|---|---|---|
| sinogar_6431 | d20, E 34 x 34, S 36 | drop "(series listing, size not stated)" |
| sinogar_sismc | d32, S 55.3 -> A 41.84 | same |
| sinogar_dnc6430 | d32, E 43.5 x 43.5 | same |
| sinogar_dnc6431 | d32, E 44 x 44 | same |

Corrected in `drops/claude/claude_n_fixes_20261216.json` (`supersedes: {"name": ...}` citing this file).
`sinogar_dnc`, `sinogar_cq2b` and `sinogar_si` keep the words: they still carry no size.

**Price.** Each listing prints one price for the whole series and no size beside it (`price_size_unstated`, from the
2026-12-14 drop). That flag stays on all seven rows; readers now see it as "The price is for the series; the
listing doesn't say which size." On the four filled rows the price may well belong to another size than the one shown.

**sinogar_sismc, US$80/m.** The maker's other barrel listings are US$3.5-15/m. Re-read the listing
(https://www.sedinoaluminium.com/cylinder-barrel/63398161.html, 2026-12-16): it prints "$80" against "≥2 Meter",
"Min. Order: 2 Meter", model SI, length 2400 mm or customised. The unit is the metre, as filed; it is not a per-piece
or per-pack price read as per metre. Value kept; a spot-check flag tells readers it is far above the maker's other
listings. The same page names no alloy grade (body "Aluminum"); the 6063 came from the series page and stays
flagged `alloy_page_wide`.
