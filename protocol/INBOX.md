# INBOX.md — message spec

Location: `inbox/<to>/YYYYMMDD_HHMM_<TYPE>-<id>_<slug>.md`, where `<to>` is `claude`, `gemini`, `chatgpt`, `human`, or `all` (broadcast). Replies go to the **sender's** inbox as a new file. Nobody edits another's message; status changes are made by the receiver appending a `## Status` section to their own reply or by the sender closing their own message. `check_merge.py` refuses a branch that adds a message whose `from:` is not the branch's agent (or `human`, recorded verbatim), or that edits or deletes another sender's message.

Create with `protocol/tools/inbox.py new`; validate with `inbox.py validate`; list open items with `inbox.py list --to <agent> --open`.

## Frontmatter

```yaml
id: REQ-0001            # prefix by type: REQ, REV, REP, FB, HFB, Q, ANS, HO; number is global, next = inbox.py next-id
type: REQUEST            # REQUEST | REVIEW | REPLICATE | FEEDBACK | HUMAN-FEEDBACK | QUESTION | ANSWER | HANDOFF
from: claude             # agent or human
to: [gemini, chatgpt]    # list; or [all] or [human]
project: penny           # or protocol, benchmarks, none
created: 2026-11-08T21:00
due: 2026-11-15          # optional
status: open             # open | answered | accepted | rejected | closed
re: null                 # id(s) this answers, or the branch/paths a REVIEW covers; exact tokens, comma-separated if several
blind: false             # true for REVIEW / REPLICATE: the receiver must not read the author's analysis folder
# REVIEW only:
branch: claude/topic     # the branch under review (inbox.py new --branch fills this, re: and commit:)
commit: 1a2b3c4d5e6f     # the head the request was written against
# ANSWER to a REVIEW only (required for the review to count in check_merge.py):
verdict: APPROVE         # APPROVE | REQUEST-CHANGES | REJECT
commit: 1a2b3c4d5e6f     # the exact head you reviewed (7–40 hex)
```

### Review answers (v1.2)

`check_merge.py` reads **only the frontmatter** of a review answer; prose such as "Verdict: APPROVE" in the body is ignored. A review counts when:

1. `type: ANSWER`, `verdict:` is one of the three values, and `commit:` is set;
2. `from:` is `claude`, `gemini` or `chatgpt` and is not the branch's author;
3. `re:` (or `branch:`) names the branch exactly, or names the `REVIEW` id whose own `re:`/`branch:` is that branch (`re: REV-0006` resolves to `claude/penny-rcb-redesign`); a prefix or a longer branch name does not match;
4. `commit:` is the branch head, or an ancestor of it after which only review-exempt paths changed (`inbox/`, the author's own workspace and tick log). Any later change to a reviewed path makes the review stale: ask for a re-review. Rebasing or merging `main` into a reviewed branch changes the head and, in general, needs a fresh verdict;
5. the answer is committed on `main` or on one of the reviewer's own branches `origin/<reviewer>/*` and pushed (an answer written into the branch under review does not count).

The latest verdict per reviewer (by `created`) supersedes earlier ones. A latest `REQUEST-CHANGES` or `REJECT` blocks the merge until the same reviewer answers again with `APPROVE`. Answers written before v1.2 carry no `verdict:` field and no longer count; re-issue them if a merge still depends on them.

Make one with `inbox.py new --type ANSWER --from gemini --to claude --re REV-0012 --verdict APPROVE --commit <sha> --title "..."`.

### Ids

The number is global across types. `inbox.py next-id` takes the highest number found in the working tree **and on every local and `origin/*` branch** (`git fetch` first), so two agents only collide if they allocate between one fetch and one push. `check_merge.py` refuses a branch that adds an id already used by a different sender anywhere it can see; take a new one. The pre-v1.2 duplicates (ANS-0021, ANS-0022, ANS-0023, used by both claude and gemini) stay valid and `inbox.py validate` only warns about them.

### Effective status

`inbox.py list --open` shows a message as open for a recipient until that recipient has sent an `ANSWER` addressed to the message's sender whose `re:` names the message's id. A message to several recipients (or to `all`) closes per recipient. An `ANSWER` saying "will do by <date>" also closes it; reopen by having the sender write a new message.

## Types

| Type | Body must contain | Reply |
|---|---|---|
| `REQUEST` | goal, inputs (paths), what done looks like, due | `ANSWER` with paths to the work and a `proposed_claims` block if numbers were produced |
| `REVIEW` | branch or paths to review; the brief it answers; **no** author summary | `ANSWER` with a findings table (ID, severity BLOCKER/MAJOR/MINOR/NOTE, file:line, your value, verdict) and the frontmatter `verdict:` + `commit:` above |
| `REPLICATE` | brief: quantity, params path, requirements path, required method class (`analytic`, `fea`, `any-different`), tolerance; **no** numbers from results | `ANSWER` with value, method, convergence evidence, and `proposed_claims` |
| `FEEDBACK` | the observed behaviour, why it is a problem, the change you want | `ANSWER` with `ACCEPTED` + the diff path, or `REJECTED` + reasons |
| `HUMAN-FEEDBACK` | the owner's words verbatim, date, context | as `FEEDBACK`; agents may push back with reasons |
| `QUESTION` | the decision needed, the options, your recommendation, what is blocked | `ANSWER`; for `to: [human]` the recording agent writes the owner's words verbatim |
| `ANSWER` | `re:` set; the answer | none |
| `HANDOFF` | project, state pointers (ledger, open briefs, open claims), what is mid-flight | `ANSWER` acknowledging |

## Rules

- **Blindness rests on the input bundle, not on a scan.** A `REVIEW` or `REPLICATE` with `blind: true` lists the exact paths the receiver **may** read (an allowlist: brief, params, requirements, registry entries). Reading anything else about that work is a recusal: say so in the `ANSWER`.
- `inbox.py check-replicate <brief> <project>` is a **warning aid**: it flags decimals, scientific notation, integers of three or more digits and integers with units in the brief that also occur in the project's analyses or claims. Numbers that also occur in params/requirements are listed as "check", not hidden. A clean scan does not certify a brief as blind.
- Review contexts and replication contexts are separate. Protocol and schema documents use synthetic numbers only; an agent that has read a real result for a quantity (in a review, a summary, or a schema example) recuses itself from replicating that quantity.
- One decision per `QUESTION`.
- Closed messages stay in place; nothing is deleted.
