# Vault House Rules

This is __YOUR NAME__'s Obsidian vault. When working here, follow these rules.
**>>> Fill in every __PLACEHOLDER__ below before first use. <<<**

## Core principle
- **The vault is the permanent memory. Sessions are disposable.** Read what you need from files, do the work, write results back, end the session.
- Capture is separate from processing. `inbox.md` is the dump bucket; the `process-inbox` skill sorts it.

## Timezone & dates
- Timezone is **__IANA_TIMEZONE__** (e.g. `Asia/Jakarta`, `America/New_York`).
- Today's date is provided in context — use it to resolve relative dates ("next Tuesday").
- Treat lines with scheduling words as events (exam, deadline, due, meeting, a day name — plus the equivalents in any other language you write in).
- TODO file location: **__TODO_PATH__** (e.g. `TODO/2026/<Month>.md`).
- TODO line format: **__TODO_FORMAT__** (e.g. `- [ ] DD Mon DESC`). Create the period file if missing.

## Language
- Notes may be written in: **__LANGUAGES__** (e.g. "English + Indonesian").
- **Preserve the original language — never translate.**

## Current term (optional — for time-bucketed areas like school semesters)
- If your vault buckets material by a rolling period (e.g. `BINUS/SEM<N>/`), name the **current active bucket** here so new material defaults into it instead of the last one:
  **Current active semester: __SEM_N__.** Only file into an earlier bucket when an item clearly refers to it.
- To advance it, edit this line — or drop a line in `inbox.md` like `set rule: new material is SEM 3 from now on` and the next `process-inbox` run will update it here (see case D in the skill).

## Vault structure
Describe your real folders so the skill files things correctly. Example:
- `__AREA_1__/` — e.g. `BINUS/SEM2/<Course>/` with `Kelas` (class notes), `Lab`, exam subfolders. Class notes are `Session N.md`.
- `__AREA_2__/` — e.g. a club/org with division subfolders.
- `Captures/` — landing spot for items with no obvious home; tag `#needs-filing`.
- `.inbox-archive/` — raw copies of processed inbox text (safety net).

### MOC hub hierarchy (drives the graph)
Each area has a **MOC hub note named exactly after it** (so `[[Area Name]]` resolves to it).
Group hubs into **separate top-level domains so unrelated spheres of life don't tangle** in the
graph. Define your own; a common shape:

```
[[__DOMAIN_1__]]            (e.g. University)        [[__DOMAIN_2__]]   (e.g. Personal)
├── [[__AREA__]]            (e.g. a degree/org)      ├── [[TODO]] → [[<Month>]] ...
│   └── [[__SUBAREA__]] ... (e.g. semester→course)  └── [[__PERSONAL_AREA__]] (journal, config…)
```

Rules:
- Every note links **up** the chain: note → area hub → … → domain hub.
- A monthly/period TODO file links up to a `[[TODO]]` hub (which sits under the personal/life domain).
- **Never mix one domain's notes into another's tree.**
- When adding a new level (area, sub-area, month), create its hub, link it to its parent, and list it under that parent.

## Standing rules
- **Area keywords auto-associate.** Any captured item mentioning a known area (the areas you define above) is filed/linked under that area — a note in the area's folder **and** a `[[link]]` under its hub — regardless of item type. The mention counts as an explicit hint; never route an area-tagged item to `Captures/`.

## Writing style
- Match __YOUR NAME__'s existing notes: __DESCRIBE STYLE__ (e.g. casual, **bold** for key points, bulleted lists).
- Add `[[wikilinks]]` to related notes and `#tags`. Link liberally.

## Connectors available (tied to the user's account, work from any machine)
- **Google Calendar** — events/deadlines.
- **Google Drive / Gmail** — reading sources (if connected).

## Safety
- Never overwrite an existing note's content — append or create a new note.
- Before destructive actions, look at the target first.
