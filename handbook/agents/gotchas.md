---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [agent CLI trials 2026-11-10 to 2026-12-16]
---

# Working across models: gotchas

Traps and their workaround. Delete an entry once the trap is gone.

## Gemini CLI on a personal Google sign-in

**Symptom:** OAuth succeeds, then every headless call fails with `IneligibleTierError UNSUPPORTED_CLIENT`.
**Cause:** the free individual tier no longer serves the Gemini CLI; it points to Antigravity.
**Workaround:** use the Antigravity CLI (`agy`) signed in with the subscription, or an AI Studio API key. A file-only readiness check reports "ready" falsely: a real check makes one tiny model call.

## Gemini CLI free API key

**Symptom:** pro models 429; flash models 503 "high demand" while the CLI retries silently for minutes; Google Search grounding 429 and hangs; capped models die ~6 min into an agentic review.
**Cause:** free-tier quotas (pro quota is zero; ~20 requests/day on some models).
**Workaround:** free flash only for tiny routine reviews; real reviews and web research through Antigravity. Default model ids get retired for new keys: probe with one call and pin a current id.

## Headless Gemini CLI hangs

**Symptom:** `gemini -p` never returns.
**Cause:** it waits on stdin.
**Workaround:** close stdin (`< /dev/null`) and kill the whole process group on timeout.

## zsh `$m:g`

**Symptom:** a URL built as `$m:generateContent` comes out wrong in zsh.
**Cause:** `:g` is a zsh modifier.
**Workaround:** write `${m}:generateContent`.

## Codex sandbox and git

**Symptom:** Codex can't commit its work.
**Cause:** the workspace-write sandbox blocks `.git`.
**Workaround:** the calling agent commits afterwards, quoting the agent's final message.

## Reviewer bundle folders untrusted

**Symptom:** a reviewer CLI refuses to read a temp bundle folder.
**Cause:** the folder isn't in the tool's trusted list.
**Workaround:** pass the tool's skip-trust flag for that temp folder only.

## Antigravity desktop token

**Symptom:** the app's local `agentapi` works only inside its own sidecar.
**Cause:** it needs the running app's address and CSRF token.
**Workaround:** use `agy` or app automations; never scrape the token.

## Antigravity hook schema

**Symptom:** a PostToolUse hook can't add messages to context.
**Cause:** its PostToolUse only supports `overwriteResult`.
**Workaround:** use `PreInvocation` with `injectSteps`; it fires before every model call in a turn.

## Codex budget guard

**Symptom:** the wrapper exits with its "deferred" code.
**Cause:** the weekly meter is over pace.
**Workaround:** stop and report; never retry, call the raw binary or switch accounts.
