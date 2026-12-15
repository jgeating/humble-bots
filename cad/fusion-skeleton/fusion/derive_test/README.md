# Derive test: do favourite parameters pass through Derive, two levels deep?

Decision 6 rests on this. Run it before building on parameter Derive.

**Status: RUN 2026-12-15** on Fusion 2707.1.23 through the local Fusion MCP (Python port, step by step). Raw verdicts in [`results/2026-12-15.json`](results/2026-12-15.json).

**Headline: derived geometry follows the master, derived parameter values do not.** Through the API, Get Latest + compute moves a derived triad, but every derived parameter keeps the value it had when the Derive was created, even after save, close and reopen, and even in a clean control where nothing downstream touched it. Not yet checked: the UI Get Latest button.

## How to run

- **Cloud Fusion MCP** : run `derive_params_test.ts` as one script. It creates the folder `zz fskel derive test <stamp>` in the active project (or beside `PARENT_FOLDER`) and returns one JSON report.
- **Local add-in**: not ported yet. Port the same steps to Python and send them through `Bridge().exec(...)` once the add-in is installed.

Paste the JSON into `results/<date>.json` and fill in the table.

## What it checks

| # | Question | Why it matters | Result |
|---|---|---|---|
| 1 | Can the API ask Derive for favourite parameters at all? (`A_derive_probe` lists the parameter members of `DeriveFeatureInput`) | If not, the agent can't build parameter Derives itself. Fallback: it writes the shared values into each design directly. | yes: `isIncludeFavoriteParameters` (and `isIncludeComponentParameters`) |
| 2 | Does a favourite user parameter in M reach A? Does a non-favourite stay out? | Decision 6 as written | yes, renamed `a` → `a_Ref`; `b` stays out |
| 3 | Does a favourite **sketch dimension** (a model parameter) reach A? | If yes, the master can be sketch dimensions too, which fits a sketch-first preference | yes, `d_sk` → `d_sk_Ref` |
| 4 | Can a derived parameter drive a sketch dimension in A (`a * 2`)? Is it read-only in A? | Needed if each link's frames are to follow the master | yes: `a_Ref * 2` = 20 mm; `a_Ref` is read-only |
| 5 | Does `a`, starred again in A, reach B? | The claim that each level must star it to pass it on | yes, starred `a_Ref` → `a_Ref_Ref` in B (suffix grows each level; a user `a` in A also lands as `a_Ref` in B) |
| 6 | Change M (a: 10 → 15 mm, triad +5 mm in x), save, Get Latest in A, then B. Does everything follow? | The update chain; the triad move tests in-place frame updates (unfix, move, refix) | **triad yes, parameters NO** (see headline) |
| 7 | Can a joint origin be derived? | If yes, frames could be joint origins rather than triad sketches | no: healthy feature, no joint origin appears |

Known from an earlier actuator trial: Derive reads the **saved** version of the source. The update order is: save the source, then Get Latest in the consumer, then save the consumer. Saving a top level also saves every part whose derive updated. Derived sketch geometry can be set fixed and still follow source edits.
