# Spending less on deeper searches

The owner asked on 2026-12-16 how the deeper searches (datasheets, CAD, filling gaps) can cost less, since
ChatGPT credits run out fast. Prices below were checked on the providers' own pricing pages that day, in USD per
million tokens (input / output).

## Where the money goes

A research agent pays mostly for **input**: every page and PDF it reads is fed back on each later turn. Writing
the JSON is cheap. So the savings come from four things:

1. **Don't use a model where a script will do.**
   - Downloading a known datasheet or CAD link: `common/tools/cache_files.py` does it with plain HTTP, free.
   - Reading vector fan curves from a PDF: `fans/tools/pq_vector.py`, free.
   - Checking links: `common/linkcheck.py`, free.
   - A model should only find what nobody links to yet, and read what a script can't.
2. **Fewer pages per model.**
   - Search at the maker level, not per product. One maker's CAD page usually covers hundreds of records.
   - The 2026-12-16 CAD pilot covered 60 makers and about 4,500 records in one pass.
3. **A small model for the bulk.** Keep big models for judgement: conflicts, odd drawings, review.
4. **Batch and cache.**
   - Each provider's batch API halves the price when nobody is waiting on the answer.
   - Cached input costs 1–10 % of fresh input. Keep the long brief as a fixed prefix, the same in every call.

## Models by job

| Job | Claude | ChatGPT / Codex | Gemini |
|---|---|---|---|
| Fetch known files, parse vector PDFs | script | script | script |
| Find a maker's datasheet / CAD page, fill a spec table from a clean page | Haiku 5.5 (0.10 / 0.50) | gpt-6-luna (0.10 / 0.50) | 2.5 or 3.1 Flash-Lite (0.10–0.25 / 0.40–1.50) |
| Read a messy datasheet, trace a chart, map files to models | Sonnet 5.5 (2 / 10) | gpt-6.1-terra (1 / 5) or gpt-6.2-sol (2 / 10) | 3 Flash (0.50 / 3) |
| Re-draw an extrusion section, settle a conflict, review | Opus 5.5 (4 / 20) | gpt-6.2-sol at high effort | Gemini 4 Hydrogen (1.50 / 7.50) |
| Top models: rarely, and only with the owner's say | Fable 5.2 (8 / 40) | gpt-6.3-astra (8 / 40) | Gemini 4 Carbon (4 / 20) |

- Haiku 5.5 costs 0.50 / 2.50 once a prompt passes 100 k tokens. Long PDFs should go to a script first, or be cut
  into pages.
- Web search costs about $10 per 1,000 calls on OpenAI and Anthropic, and $14 per 1,000 on Google after its free
  allowance. The tokens of the results cost more than the calls.

## ChatGPT / Codex in particular

On a ChatGPT plan, Codex counts usage against one allowance that resets every 5 hours. Model choice moves it most:

| Codex model | Credits per 1M tokens (in / out) | Local messages per 5 h on Plus |
|---|---|---|
| gpt-6.3-astra | 200 / 1,000 | 18–150 |
| gpt-6.2-sol | 50 / 250 | 17–180 |
| gpt-6.1-terra | 25 / 125 | 35–285 |
| gpt-6-luna | 2.5 / 12.5 | 350–3,000 |

So luna stretches the allowance about 20 times further than astra. A cheap profile for library sweeps:

```toml
# $CODEX_HOME/research.config.toml   ->   codex -p research exec "..."
model = "gpt-6-luna"
model_reasoning_effort = "low"
web_search = "live"
```

- Use a terra or sol profile only for the read-and-judge jobs in the table above.
- Fast mode uses the allowance 2 to 2.5 times faster: leave it off for sweeps.
- `--yolo` and full-access sandboxes turn live web search on by default: check that flag before blaming the model.

## Gemini

- The Gemini CLI gives 1,000 requests a day free (1,500 on AI Pro). Use `gemini -m flash-lite` for sweeps.
- The CLI was replaced by the Antigravity CLI on 2026-06-18. Its model flags were not checked here.
- Grounding with Google Search is free up to 5,000 a month on Gemini 3 and newer.

## Claude

- In Claude Code, subagents take a `model` (haiku / sonnet / opus).
- `claude --model haiku --effort low` suits a sweep.
- This library's search briefs should name the model tier they expect. A brief that fits a script says so.

## Pilot, 2026-12-16

The CAD/DXF search for 60 makers ran on Sonnet, not Opus. The datasheet downloads and the fan-curve extraction ran
as scripts, at no model cost. The test still to do: give Haiku / luna / Flash-Lite the same 20 records as Sonnet,
and compare their field-by-field agreement with the reviewed values. Make the small model the default for a job
only where it agrees at least 95 % of the time.
