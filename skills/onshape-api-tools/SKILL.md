---
name: onshape-api-tools
description: >-
  Use this skill when interacting with the Onshape REST API, managing API keys, running automation scripts, exporting CAD models (STEP/STL/Parasolid), inspecting document elements, or configuring Model Context Protocol (MCP) servers.
---

# Onshape REST API & Automation Skill

This skill guides the use and expansion of the Onshape REST API client, export utilities, and Model Context Protocol (MCP) integrations.

## Available Workspace Tools
- **Diagnostic Tool**: [diagnostic.py](../../../cad/tools/diagnostic.py)
  - Tests official Onshape Labs FeatureScript MCP connection and public gateway (`0` billable calls; unauthenticated `401` probe).
- **REST API Client**: [onshape_client.py](../../../cad/tools/api/onshape_client.py)
  - Zero-dependency HMAC-SHA256 authenticated Python client enforcing `allow_spend=True` (`ONSHAPE_ALLOW_SPEND=1`), `max_calls=10`, and `cad/config/.api_call_audit.log`.
- **CAD Geometry Exporter**: [export_tools.py](../../../cad/tools/api/export_tools.py)
  - Exports Part Studios and Assemblies to STEP, STL, or Parasolid via URL or IDs (requires explicit user approval; prefer `0`-call manual browser export).
- **Local MCP Server**: [local_onshape_mcp.py](../../../cad/tools/mcp/local_onshape_mcp.py)
  - Stdio JSON-RPC MCP server exposing session, documents, feature trees, and assemblies (locked by default unless `ONSHAPE_ALLOW_SPEND=1`).

## Procedures

### 1. Verifying Connectivity (`0` Billable Calls)
Note that `ONSHAPE_ACCESS_KEY` and `ONSHAPE_SECRET_KEY` in `cad/config/.env` are commented out by default as a quota lock. Run the unauthenticated gateway/MCP health diagnostic (`0` billable calls):
```bash
python3 cad/tools/diagnostic.py
```

### 2. Exporting Geometry (Prefer Manual Browser Export = `0` Calls)
Ask the user to export STEP/STL from the Onshape browser UI (`0` calls) whenever possible. Only run `export_tools.py` when the user explicitly authorizes REST API spend in the current turn:
```bash
ONSHAPE_ALLOW_SPEND=1 python3 cad/tools/api/export_tools.py --url "<ONSHAPE_URL>" -o output.step
```

### 3. Shared 2,500/yr Personal Quota Rule (`onshape-featurescript` AND `onshape_client.py` BOTH Cost Credits!)
- **CRITICAL QUOTA TRUTH (`< 480` calls remaining until `2027-03-01`, overage disabled):**
  - **BOTH** personal REST API keys (`onshape_client.py`, `export_tools.py`, `onshape-local`) **AND** the official OAuth2 FeatureScript MCP server (`onshape-featurescript` at `https://fs-mcp.labs.onshape.app/mcp`, `consumingFrom: "self"`) **deduct from the EXACT SAME `2,500/yr` personal API pool** (`~2,021 / 2,500` used as of `2026-11-01`). `fs-mcp` is **NOT** free!
  - **Hidden `fs-mcp` Multi-Call Multiplier:** A single `fs-mcp` tool call fires **multiple** billable Onshape REST requests under the hood:
    - `test_feature`: **~5–7 API calls per invocation** (writes code + trojan feature, fetches `featureSpecs`, mutates sandbox Part Studio, runs `/featurescript`, cleans up — burns 3+ calls even on syntax error). **STRICTLY BANNED** unless explicitly requested by the user.
    - `create_geometry`: **~6–10 API calls per invocation**. **STRICTLY BANNED**.
    - `test_featurescript`: **~2–4 API calls per invocation**. **BANNED for routine sweeps/debugging** — verify geometry locally in Python/CadQuery (`0` calls).
    - `put_featurescript`: **~2–3 API calls** (`GET` studio metadata + `POST` contents) — **use ONCE** only after user explicitly says **"push"**.
  - **Zero Unapproved Spend & No Key Scraping:**
    - Default to **`0` Onshape calls** (both REST and `fs-mcp`) while designing, rendering, and auditing locally.
    - **NEVER** read/scrape commented-out keys from `cad/config/.env` into inline `OnshapeClient(access_key=..., allow_spend=True)` scripts unless the user **in the current conversation turn** explicitly authorizes direct REST API spend and agrees to a hard `max_calls` cap.
    - **Never silently fall back** from `onshape-featurescript` to `onshape_client.py` if OAuth is expired (`401`); prepare `.fs` locally (`0` calls) and prompt the user to sign in via `[Onshape CAD & FeatureScript](customization://onshape)` or **Additional Options (`...`) > MCP Servers** (never `<plugin-card catalog-id="onshape">`).
    - Log **every** billable HTTP + `fs-mcp` call (including failed-feature `200 OK` calls) in [`cad/ONSHAPE.md`](../../../cad/ONSHAPE.md).
