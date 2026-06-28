#!/usr/bin/env bash
# Nightly unattended "process inbox" run for an Obsidian vault.
# Scoped to only the tools the task needs (not a blanket permission bypass),
# to limit blast radius if a captured image/screenshot contains injected text.
#
# EDIT THESE TWO PATHS for your machine, then `chmod +x` this file.
set -euo pipefail

VAULT="__ABSOLUTE_PATH_TO_YOUR_VAULT__"     # e.g. /home/you/Documents/Obsidian Vault
CLAUDE="__ABSOLUTE_PATH_TO_claude_BINARY__" # find with: which claude
LOG="$VAULT/Captures/cron-run.log"

cd "$VAULT"

{
  echo "===== $(date -Iseconds) starting process-inbox ====="
  "$CLAUDE" -p "Run the process-inbox skill on this vault. This is an automated nightly run with no user present: when unsure where something belongs, file it to Captures/ with #needs-filing rather than asking or guessing." \
    --permission-mode acceptEdits \
    --allowedTools "Edit" "Write" "Read" "Bash" "mcp__claude_ai_Google_Calendar__create_event" \
    2>&1
  echo "===== $(date -Iseconds) finished (exit $?) ====="
  echo ""
} >> "$LOG" 2>&1
