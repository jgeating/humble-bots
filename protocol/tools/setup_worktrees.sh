#!/usr/bin/env bash
# One git worktree per agent (protocol/SETUP.md). Idempotent. Run from the owner's checkout.
set -euo pipefail
ROOT="$(git rev-parse --show-toplevel)"
WT="${GEATS_WT:-$HOME/git/$(basename "$(git rev-parse --show-toplevel)")-wt}"
mkdir -p "$WT"
git -C "$ROOT" fetch origin
for agent in claude gemini chatgpt; do
  dir="$WT/$agent"
  branch="$agent/main"
  if [ -d "$dir" ]; then echo "exists: $dir"; continue; fi
  if git -C "$ROOT" show-ref --verify --quiet "refs/heads/$branch"; then
    git -C "$ROOT" worktree add "$dir" "$branch"
  else
    git -C "$ROOT" worktree add -b "$branch" "$dir" origin/main
  fi
  echo "created $dir on $branch"
done
git -C "$ROOT" worktree list
echo "Point Antigravity at $WT/gemini, Codex at $WT/chatgpt, Claude Code at $WT/claude. Topic work: git switch -c <agent>/<topic> origin/main"
