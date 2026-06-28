---
name: refresh-home
description: Refresh the Home.md dashboard with live vault state — inbox count, needs-filing items, upcoming TODOs, and recently modified notes. Use when the user says "refresh home", "update dashboard", or "update home".
---

# Refresh Home Dashboard

Read the current vault state and update the `## Pending` and `## Recent Notes` sections of `Home.md`.

## 1. Gather vault state

**Inbox items:**
- Read `inbox.md`. Count non-empty bullet lines under `## Unprocessed`.
- Result: a number, or "empty".

**Needs filing:**
- List files in `Captures/` that contain `#needs-filing`.
- Result: count + titles (max 5), or "none".

**Upcoming (next 3):**
- Read the current TODO file (path defined in `CLAUDE.md`).
- Extract the next 3 unchecked items that have dates, sorted by date.
- Result: list of `[ ] DD Mon description`, or "none".

**Recent notes:**
- Find the 5 most recently modified `.md` files in the vault (exclude `inbox.md`, `Home.md`, dotfiles, `Captures/Inbox Log.md`, `.inbox-archive/`).
- For each: note title (H1 or filename), relative path, and modified date.

## 2. Update Home.md

Replace the `## Pending` block content (between the `<!-- Claude fills this in... -->` comment and the `_Last refreshed:` line) with live data:

```markdown
**Inbox items:** <N items / empty>
**Needs filing:** <N items: [[Title1]], [[Title2]], … / none>
**Upcoming (next 3):**
- <item 1>
- <item 2>
- <item 3>

_Last refreshed: <YYYY-MM-DD HH:MM>_
```

Replace the `## Recent Notes` block content (between its comment and end of section) with:

```markdown
| Note | Last modified |
|---|---|
| [[Note Title]] | <YYYY-MM-DD> |
| ... | ... |
```

## 3. Report

Tell the user what was updated: inbox count, needs-filing count, whether anything upcoming is close.
