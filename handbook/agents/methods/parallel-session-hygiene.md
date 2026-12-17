---
owner: program-manager
status: working
last_reviewed: 2026-12-16
sources: [duplicate cleanup incident 2026-12-13]
---

# Parallel-session hygiene

**Use it when:** starting any task relayed from another session or agent ("the owner approved X").
**Result you get:** no two sessions doing the same work; no force-pushes over branches already in review.

## Steps

1. `git fetch origin`.
2. `git branch -r` for likely branch names; `git log origin/main` and the inbox/room for an approval or review on the same subject.
3. If someone already owns it, review or compare their work instead of redoing it.
4. Claim the work where others look (room post, branch name) before starting.
5. Publish from a side worktree when your local main has diverged from origin; never pull or merge into someone else's checkout.

## Known limits

- Cloud and local sessions don't see each other's uncommitted work; only pushed branches and room posts are visible.
