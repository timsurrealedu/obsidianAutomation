# Obsidian Automation — capture-once knowledge automation for Obsidian

Turn a single inbox into an organized, self-maintaining second brain. You dump anything —
typed notes, dictated voice, whiteboard/slide photos, dates — into one `inbox.md`. Claude Code
processes it in batches: summarizes photos into notes, files them by course/area, pushes
deadlines to Google Calendar, adds `[[links]]` + `#tags`, and maintains "Map of Content" hub
notes so your Obsidian graph forms clean clusters.

## Why it's built this way
- **Capture ≠ processing.** Capture must be instant; sorting happens later, in batches. So a
  fleeting thought never needs you to open an AI session — you just dump it.
- **The vault is the memory; sessions are disposable.** State lives in files, not in a
  long-running chat. Every run reads what it needs and writes back. No context bloat.
- **NotebookLM is optional.** Claude reads photos directly (vision) and writes markdown
  straight into the vault, so NotebookLM is only worth it for digesting *large* sources or
  audio overviews — not the daily loop.

## What's in here
```
vault-template/        → copy into your Obsidian vault
  CLAUDE.md            → house rules (fill in the placeholders)
  inbox.md             → the dump bucket
  README - How to use.md
  .claude/skills/process-inbox/SKILL.md   → the sorter skill
automation/            → optional nightly auto-run (systemd templates)
SETUP.md               → step-by-step install
AGENT_HANDOFF.md       → project state for a Claude agent continuing this work
memory/                → raw project-memory files (portable)
```

## Quick start
See **[SETUP.md](SETUP.md)**. TL;DR: copy `vault-template/` into your vault, fill in
`CLAUDE.md`, run `claude` in the vault, say `process inbox`.

## Status
Working and field-tested (capture → sort → calendar → graph, on-demand and nightly).
See `AGENT_HANDOFF.md` for the full design, decisions, and open items.
