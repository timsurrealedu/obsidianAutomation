---
name: weekly-review
description: Generate a weekly review note summarizing the past week — notes created, TODOs done and still open, ideas captured, and what's drifting. Use when the user says "weekly review", "/review", "review my week", or triggers it from the dashboard.
---

# Weekly Review

Produce a calm, useful weekly summary note so the user can see what happened and what's slipping.
Read `CLAUDE.md` first for timezone, TODO path/format, and folder structure.

## 1. Determine the window

- Use today's date from context. The window is the **last 7 days** (today − 6 … today), in the user's timezone.
- ISO week label: `<YYYY>-W<ww>` (e.g. `2026-W26`).

## 2. Gather (read-only — don't change source notes)

**Notes touched this week**
- Find `.md` files modified within the window (exclude `inbox.md`, `Home.md`, dotfolders, `.inbox-archive/`, and the Reviews folder itself).
- Group them by area/domain (per `CLAUDE.md` structure).

**TODOs**
- Read the current TODO file(s). Count: completed (`- [x]`) this week vs still open (`- [ ]`).
- Flag any open dated items whose date is **in the past** (overdue) and the next few upcoming.

**Ideas**
- List ideas in `Ideas/` created/modified this week, with their status and verdict.

**Inbox log**
- Skim `Captures/Inbox Log.md` for the week's entries to recall what was processed.

**Loose ends**
- Anything in `Captures/` still tagged `#needs-filing`.

## 3. Write the review note

Create `Reviews/<YYYY>-W<ww> Review.md` (create `Reviews/` if missing). If the file already
exists, **append** a new `## Re-run <YYYY-MM-DD HH:MM>` section rather than overwriting.

```markdown
# Week <YYYY>-W<ww> Review

**Span:** <start date> → <end date>
#review

→ [[Home]]

## 📈 At a glance
- Notes created/updated: **<n>** across <areas>
- TODOs done: **<n>** · still open: **<n>** · overdue: **<n>**
- Ideas captured: **<n>**
- Needs filing: **<n>**

## 📝 What you worked on
<Grouped by area, the notes touched — as [[links]]. One line of context each where useful.>

## ✅ Done this week
<Completed TODO items.>

## ⏳ Open & overdue
<Open items, overdue ones first and flagged ⚠️. Keep it honest but not nagging.>

## 💡 Ideas
<Ideas captured this week with their verdicts, as [[links]].>

## 🧹 Loose ends
<#needs-filing items and anything that needs a decision.>

## 🎯 Suggested focus for next week
<2–4 concrete suggestions drawn from what's overdue / drifting / promising. The user can ignore them.>
```

## 4. Link it up

- Add `[[<YYYY>-W<ww> Review]]` to a `Reviews/Reviews.md` MOC (create it if missing, link it `→ [[Home]]`).
- If `Home.md` exists, you may add the latest review link under a "Recent Notes" entry.

## 5. Report

Give the user the one-line "at a glance" numbers and the suggested focus, plus the file path.
