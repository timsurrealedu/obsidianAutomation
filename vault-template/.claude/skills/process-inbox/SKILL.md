---
name: process-inbox
description: Sort everything dumped into the vault's inbox.md — photos, dictated/typed notes, dates, and fleeting thoughts — into proper Obsidian notes, push deadlines/events to Google Calendar, add links/tags, then clear the inbox. Use when the user says "process inbox", "sort my inbox", "process my notes", or on a scheduled nightly run.
---

# Process Inbox

Turn the raw dump in `inbox.md` into an organized vault + up-to-date calendar.
Read `CLAUDE.md` in the vault root first — it defines this user's timezone, language(s),
folder structure, and TODO format. Follow those, not any examples baked in here.

## 0. Lock (prevent double-processing across machines)
1. Check for `inbox.lock` in the vault root. If it exists and is newer than ~30 min, **stop** and tell the user another run may be in progress.
2. Otherwise create `inbox.lock` containing the current timestamp + machine hostname.
3. Always delete `inbox.lock` at the very end (even on early exit).

## 1. Read the inbox
- Read `inbox.md`. The capturable items are the bullet lines under `## Unprocessed`.
- If there's nothing but the empty `- ` placeholder, report "inbox empty, nothing to do" and stop (after releasing the lock).
- Copy the raw unprocessed text into `.inbox-archive/<YYYY-MM-DD>.md` (append if it exists) **before** changing anything — this is the safety net.

## 2. Classify each item
Go line by line. An item is one of:

**A) Event / deadline / date** — contains a date, time, or scheduling words (exam, deadline, due, meeting, a day name, etc., in any of the user's languages).
  → Create a **Google Calendar** event using the timezone from `CLAUDE.md`. Use the stated time, or an all-day event if only a date is given. Title = the short description; extra detail → event description.
  → **Also** add a checkbox to the user's TODO file (path + format defined in `CLAUDE.md`). Create the month/period file if missing.
  → Resolve relative dates against today's date from context.

**B) Photo embed** — a line with `![[something.jpg/png/...]]`.
  → Resolve and **read the image** (whiteboard/slide/screenshot). Summarize into clean notes following the vault's writing style from `CLAUDE.md`.
  → If the photo is a screenshot of a chat mentioning a date, treat the date like case A instead.

  **Inferring which course/area a photo belongs to** (in order, stop at first confident match):
  1. **Explicit hint** — the same line or the line just above names/abbreviates an area. Trust it.
  2. **Visual content** — read text on the board/slide: a title, code, lecturer name, or footer.
  3. **Topic matching** — list the area folders in the vault, skim their recent notes, and match the subject to the area whose notes clearly cover this topic.
  4. **Recency tie-breaker** — if two areas fit, prefer the one with the most recently modified note.

  **Confidence rule:**
  - **Confident** → file into that area's notes folder (per the structure in `CLAUDE.md`), as the next session/dated note. State *why* you chose it in the report.
  - **Unsure** → create `Captures/<YYYY-MM-DD> <short-title>.md`, tag `#needs-filing`, and note your best guess so the user fixes it in one move. Never guess into an area you're not confident about.
  - On a scheduled/automated run, same rule — infer when confident, fall back to `Captures/` when not; do not ask.

**C) Thought / idea / note**
  → If actionable ("email X", "buy Y"), add to the TODO file (no date → an "## Undated" section).
  → If a keepable idea tied to a topic, append to the relevant note with a `[[link]]`, or create a short note in `Captures/`.
  → If vague/fleeting, append to `Captures/Fleeting.md` under today's date heading.

When genuinely unsure where something goes:
- **On-demand run (user present):** ask the user.
- **Scheduled/automated run:** file into `Captures/` with `#needs-filing` and move on.

## 3. Enrich
- Add `[[wikilinks]]` to related notes and `#tags`. Link liberally; a link to a not-yet-existing note is fine.

### Maintain the MOC (Map of Content) hubs
Each course/area should have a hub note **named exactly after the area** (so `[[Area Name]]` resolves to it) that drives the graph view. Whenever you create/update a note in an area:
1. Add a `[[link]]` to the new note under the right section of its MOC. Append, don't reorder.
2. Make the note link **back** to its MOC (e.g. footer `→ [[Area Name]]`) so the graph clusters.
3. If the area has **no MOC yet**, create one named after the area, then link it.
- Always prefer linking to the hub name so clusters stay tight.

## 4. Log + clear
- Append a one-line summary per item to `Captures/Inbox Log.md` under a `## <YYYY-MM-DD>` heading.
- Reset `inbox.md` to its empty template (header + an empty `- ` under `## Unprocessed`).

## 5. Release lock + report
- Delete `inbox.lock`.
- Give a concise summary: item count, what went to the calendar, notes created/updated, and anything `#needs-filing`.

## Notes
- **Preserve the user's original language(s) — never translate.**
- Never overwrite an existing note; append or create.
- Calendar events use the user's connected Google account and work from any machine.
