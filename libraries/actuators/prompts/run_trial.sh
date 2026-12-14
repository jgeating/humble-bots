#!/bin/bash
# Trial deep-search run for one external agent. usage: run_trial.sh <codex|gemini> <workdir> <limit_s>
# Owner asked for this trial in chat on 2026-11-26 ("do a trial CLI run to get ChatGPT and Gemini to do their own broad searches").
set -u
export PATH="/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"
who=$1; W=$2; LIMIT=${3:-2700}
C=/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex
cd "$W" || exit 2
if [ "$who" = codex ]; then
  "$C" --search exec -m gpt-6.2-astra -c 'model_reasoning_effort="high"' -s workspace-write -C "$W" --skip-git-repo-check -o "$W/last.txt" - < PROMPT.md > "$W/run.log" 2>&1 &
else
  gemini --skip-trust --approval-mode yolo -p "$(cat PROMPT.md)" < /dev/null > "$W/last.txt" 2> "$W/run.log" &
fi
pid=$!
( sleep "$LIMIT"; kill "$pid" 2>/dev/null ) >/dev/null 2>&1 & dog=$!
wait "$pid"; rc=$?
kill "$dog" 2>/dev/null
echo "exit $rc at $(date)" >> "$W/run.log"
