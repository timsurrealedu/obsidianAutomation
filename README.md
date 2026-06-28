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
- **Standing rules live in `CLAUDE.md`, not the inbox.** The inbox is wiped after every run, so
  an instruction left there lasts one run. To change ongoing behavior — e.g. "new course
  material now belongs to SEM 3" — put it in `CLAUDE.md`. You can do this hands-free: drop a line
  like `set rule: new material is SEM 3 from now on` in `inbox.md` and the skill (case D) promotes
  it into `CLAUDE.md` instead of filing it. A `Current term` line there is what stops new material
  from defaulting into last semester's folder.

## What's in here
```
skills/process-inbox/SKILL.md   → the sorter skill — CANONICAL, edit only this
sync-skill.sh          → pushes the canonical skill to every consumer copy
vault-template/        → copy into your Obsidian vault
  CLAUDE.md            → house rules (fill in the placeholders)
  inbox.md             → the dump bucket
  README - How to use.md
  .claude/skills/process-inbox/SKILL.md   → generated copy (do not edit; run sync-skill.sh)
automation/            → optional nightly auto-run (systemd templates)
SETUP.md               → step-by-step install
AGENT_HANDOFF.md       → project state for a Claude agent continuing this work
memory/                → raw project-memory files (portable)
```

The `process-inbox` skill lives in **one** place (`skills/process-inbox/SKILL.md`) and is
copied to all consumers (this template, `~/.claude`, your live vault, the lifeOS app) by
`./sync-skill.sh`. Per-vault specifics (semester, areas, language) go in each `CLAUDE.md`,
not the skill — so one generic skill fits every vault. Never hand-edit a generated copy.

## Quick start
See **[SETUP.md](SETUP.md)**. TL;DR: copy `vault-template/` into your vault, fill in
`CLAUDE.md`, run `claude` in the vault, say `process inbox`.

## Status
Working and field-tested (capture → sort → calendar → graph, on-demand and nightly).
See `AGENT_HANDOFF.md` for the full design, decisions, and open items.
