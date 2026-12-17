#!/bin/bash
# Run ONE external reviewer on its own copy of a /crosscheck bundle.
# Called only from the crosscheck skill, which only the owner can start. The overnight runner
# (claude/routines/overnight_runner.sh) is separate and is not used or changed here.
#
#   run_reviewer.sh <codex|gemini> <bundle_dir> <out_file.md>
#
# The bundle must hold PROMPT.md. The reviewer works in a temp copy: it cannot see the repo or the
# other reviewer's reply. Codex runs sandboxed (writes inside the copy only, no network).
# Exit: 0 reply written, 2 usage, 3 CLI not installed, 4 failed or empty reply, 5 timed out.
set -u
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
CODEX="${CODEX:-/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex}"
LIMIT="${CROSSCHECK_LIMIT_S:-1500}"

usage() { echo "usage: run_reviewer.sh <codex|gemini> <bundle_dir> <out_file.md>  (bundle needs PROMPT.md)" >&2; exit 2; }
who="${1:-}"; bundle="${2:-}"; out="${3:-}"
[ -n "$who" ] && [ -n "$out" ] && [ -d "$bundle" ] && [ -f "$bundle/PROMPT.md" ] || usage
case "$out" in /*) ;; *) out="$PWD/$out" ;; esac
log="${out%.md}.log"

case "$who" in
  codex)  [ -x "$CODEX" ] || { echo "Codex CLI not found at $CODEX; reviewer unavailable" >&2; exit 3; } ;;
  gemini) command -v gemini >/dev/null || { echo "Gemini CLI not installed (npm install -g @google/gemini-cli, then sign in); reviewer unavailable" >&2; exit 3; } ;;
  *) usage ;;
esac

work="$(mktemp -d "${TMPDIR:-/tmp}/crosscheck_${who}.XXXXXX")/bundle"
cp -R "$bundle" "$work" || exit 4
mkdir -p "$(dirname "$out")"; : > "$log"; rm -f "$out"

if [ "$who" = codex ]; then
  ( cd "$work" && exec "$CODEX" exec -s workspace-write -C "$work" --skip-git-repo-check -o "$out" - < "$work/PROMPT.md" ) >>"$log" 2>&1 &
else
  ( cd "$work" && exec gemini --sandbox --skip-trust --approval-mode yolo -p "$(cat "$work/PROMPT.md")" < /dev/null ) >"$out" 2>>"$log" &
fi
pid=$!
( sleep "$LIMIT"; kill "$pid" 2>/dev/null ) >/dev/null 2>&1 &
dog=$!
wait "$pid"; rc=$?
pkill -P "$dog" 2>/dev/null; kill "$dog" 2>/dev/null

[ "$rc" -eq 143 ] && { echo "$who timed out after ${LIMIT}s; see $log" >&2; exit 5; }
[ "$rc" -eq 0 ] && [ -s "$out" ] || { echo "$who failed (exit $rc) or wrote no reply; see $log" >&2; exit 4; }
echo "$who reply: $out  (work copy: $work)"
