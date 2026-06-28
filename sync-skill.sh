#!/usr/bin/env bash
# Single source of truth for the process-inbox skill.
# Edit ONLY the canonical copy, then run this to push it to every consumer:
#   canonical -> obsidianAutomation/skills/process-inbox/SKILL.md
# Per-vault specifics (semester, areas, language, TODO path) live in each
# vault's CLAUDE.md, NOT in the skill — so one generic skill fits every consumer.
set -euo pipefail

OA="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
CANON="$OA/skills/process-inbox/SKILL.md"
[ -f "$CANON" ] || { echo "canonical not found: $CANON" >&2; exit 1; }

# Injected into every generated copy (right after the YAML frontmatter so it
# doesn't break skill parsing) to warn against hand-editing throwaway copies.
HDR='<!-- GENERATED COPY — do not edit here. Edit obsidianAutomation/skills/process-inbox/SKILL.md, then run sync-skill.sh. -->'

# Consumers that vendor the engine skill:
TARGETS=(
  "$OA/vault-template/.claude/skills/process-inbox/SKILL.md"                      # fresh-install template
  "$HOME/.claude/skills/process-inbox/SKILL.md"                                   # machine-level (nightly/manual runs)
  "$HOME/Documents/Obsidian Vault/.claude/skills/process-inbox/SKILL.md"          # Tim's live vault
  "$HOME/Documents/projects/lifeOS/vault/.claude/skills/process-inbox/SKILL.md"   # lifeOS app vault
  "$HOME/Documents/projects/lifeOS/server/templates/SKILL.md"                      # lifeOS scaffolds new vaults from this
)

n=0
for t in "${TARGETS[@]}"; do
  mkdir -p "$(dirname "$t")"
  # Copy canonical, inserting HDR right after the closing frontmatter `---`.
  awk -v hdr="$HDR" '{print} /^---$/{c++; if(c==2) print hdr}' "$CANON" > "$t" \
    && { echo "synced -> $t"; n=$((n+1)); }
done
echo "done. $n consumers updated from canonical ($CANON)."
