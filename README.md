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
- **No terminal required.** A zero-dependency local **web dashboard** (`frontend/`) drives the
  whole thing with buttons — capture, process, research ideas, search — so day-to-day you never
  open a TTY.

## Features
- **Inbox → organized vault** — photos/notes/dates sorted into notes, Google Calendar, TODOs.
- **`/idea`** — capture an idea; Claude web-researches it (already taken? demand? feasible?) and
  writes a complete note with a verdict into `Ideas/`.
- **`weekly review`** — a calm weekly summary note (done, open/overdue, ideas, suggested focus).
- **`find`** — natural-language, read-only search that answers from your own notes with citations.
- **`Home.md` dashboard + `refresh home`** — a welcome note that shows live pending state.
- **`/setup`** — interactive wizard that fills in `CLAUDE.md` for a new vault.
- **Web dashboard** — local browser UI for all of the above (`frontend/`).

## What's in here
```
vault-template/        → copy into your Obsidian vault
  CLAUDE.md            → house rules (fill in the placeholders, or run /setup)
  Home.md              → welcome dashboard (run "refresh home" to update it)
  inbox.md             → the dump bucket
  README - How to use.md
  Ideas/
    Ideas.md           → MOC hub for all ideas
  .claude/skills/
    process-inbox/     → sorts inbox into notes + calendar
    idea/              → /idea: captures + researches an idea
    weekly-review/     → "weekly review": summarizes your week into Reviews/
    find/              → "find …": read-only natural-language vault search
    refresh-home/      → "refresh home": updates the Home.md dashboard
    setup/             → /setup: first-time wizard to fill in CLAUDE.md
frontend/              → zero-dependency local web dashboard (no terminal needed)
  server.js, public/   → run `node server.js` → http://127.0.0.1:4242
automation/            → optional nightly auto-run (systemd templates)
SETUP.md               → step-by-step install
AGENT_HANDOFF.md       → project state for a Claude agent continuing this work
memory/                → raw project-memory files (portable)
```

## Quick start
See **[SETUP.md](SETUP.md)**. TL;DR: copy `vault-template/` into your vault, run `claude` in the
vault, say `/setup` to configure it, then `process inbox` to test it. For a button-driven UI,
point `frontend/config.json` at your vault and run `node frontend/server.js`.

## Status
Working and field-tested (capture → sort → calendar → graph, on-demand and nightly).
See `AGENT_HANDOFF.md` for the full design, decisions, and open items.
