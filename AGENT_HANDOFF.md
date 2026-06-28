# Agent Handoff — lifeOS

Context for a Claude agent picking up this project. Read this + `memory/` before changing things.

## What this project is
A "capture once, process in batches" automation layer for an Obsidian vault. Single `inbox.md`
dump bucket → a `process-inbox` skill sorts entries into notes, Google Calendar events, TODOs,
`[[links]]`/`#tags`, and MOC hub notes that drive the graph view. This repo (`lifeOS/`) is the
**portable, generalized** version; it was extracted from a working personal setup.

## Architecture (the load-bearing ideas — don't undo these)
1. **Capture is separate from processing.** Capture is instant and dumb (`inbox.md`, editable
   from phone). Processing is batched (the skill). This is what makes it usable day-to-day.
2. **Vault = permanent memory, sessions = disposable.** All state is in files. Every run reads
   what it needs, writes back, exits. Avoids context bloat and "messy sessions".
3. **NotebookLM is NOT in the daily loop.** No official API (fragile), and Claude reads photos
   directly via vision. Reserve NotebookLM for large-source digests / audio overviews only.
4. **Unattended runs are tool-scoped, not permission-bypassed.** A captured image could carry
   injected text, so the nightly job only gets Edit/Write/Read/Bash + calendar create.

## What's built
- `vault-template/` — drop-in for any vault: `CLAUDE.md` (templated house rules), `inbox.md`,
  `README - How to use.md`, and `.claude/skills/process-inbox/SKILL.md` (generalized; reads all
  user specifics from `CLAUDE.md`).
- `automation/` — systemd user service+timer + scoped wrapper script for a nightly local run.
- `SETUP.md`, `README.md` — install + overview.

## Key decisions (and why)
- **Inbox medium:** chosen per-user; a plain file in the vault (or Google Doc) beats Google Keep
  because Keep has no clean API for personal accounts.
- **Photo course-inference:** explicit hint → visual text → topic-match vs existing notes →
  recency tie-break; fall back to `Captures/#needs-filing` only when truly unsure (never guess
  into the wrong area).
- **MOC hubs:** one note named exactly after each area, so `[[Area]]` resolves to it; the skill
  links new notes both into the MOC and back, forming graph clusters.
- **Hub hierarchy + domain separation:** hubs nest into a tree and roll up into separate
  top-level **domains** (e.g. University vs Personal) so unrelated life-spheres don't tangle in
  the graph. Monthly TODO files link up to a `[[TODO]]` hub. Skill maintains the chain (note →
  area → … → domain) and creates missing hubs at any level. Never mix domains.
- **Scheduling is local, not cloud:** cloud agents can't see a local vault.

## Verified
- End-to-end on-demand run (photo→note, date→calendar+TODO, clear inbox).
- Headless `claude -p` nightly run works AND reaches the Google Calendar connector.

## Open items / next ideas
1. Confirm `.claude/` dotfolder actually syncs across the user's devices (some sync tools skip
   dotfiles) — if not, copy `SKILL.md` manually.
2. macOS (`launchd`) and Windows (Task Scheduler) automation templates not yet written —
   only systemd is provided.
3. Possible future `revise` skill: push an area's notes into NotebookLM for an exam audio
   overview.
4. An "all-in-one app" was discussed but deliberately deferred until the skill proves what's
   actually needed.

## How to continue
- Generalize, don't hardcode: anything user-specific belongs in the vault's `CLAUDE.md`, not in
  the skill.
- The original personal instance lives in a separate Obsidian vault (not in this repo); this
  repo is the shareable template.
