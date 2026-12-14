# {{TITLE}}: record format

Made from `../common/template` on {{DATE}}. Drop envelope, sourcing rules, shared flags, coverage and tiers:
`../common/SCHEMA_COMMON.md`. This file holds only the scope and this library's fields. Metric only.

## Scope

In: TODO. Out: TODO (keep a borderline item with flag `out_of_scope:<why>`).

## One record (JSON; synthetic example)

```json
{"id": "examplemaker_model1", "vendor": "ExampleMaker", "name": "Model 1", "family": null, "country": "DE",
 "category": "a",                    // a | b | other  (CATEGORIES in build_{{LIB}}.py)
 "mass_kg": 1.2, "size_mm": 80, "price_usd": null, "price_route": "rfq",
 "sources": [{"url": "https://...", "kind": "datasheet", "accessed": "{{DATE}}"}], "field_src": {"mass_kg": 0, "size_mm": 0},
 "flags": [], "notes": ""}
```

## Fields (fill every number the maker publishes; null beats a guess)

| Group | Fields |
|---|---|
| Size, mass | `size_mm`, `mass_kg` |
| Commercial | `price_usd`, `price_route` (`card` / `rfq` / `distributor`), `price_orig`, `price_currency_orig`, `price_date` |

## Derived (computed by the builder, never entered)

| Quantity | Formula |
|---|---|
| `usd_per_kg` | price_usd / mass_kg |
