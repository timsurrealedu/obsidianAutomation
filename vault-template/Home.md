# 🏠 Home

Welcome to your vault. Capture fast — let Claude handle the sorting.

Drop anything into [[inbox]] and run `process inbox` when you're ready to sort.

---

## Quick Capture

Open [[inbox]] → paste anything (text, voice-to-text, `![[photo.jpg]]`). One thing per line.
Don't organize it — that's Claude's job.

---

## Your Vault at a Glance

| Where | What's there |
|---|---|
| [[inbox]] | The dump bucket — everything starts here |
| [[Ideas]] | Idea bank with web research |
| `Captures/` | Fleeting notes and `#needs-filing` items |
| `TODO/` | Checkboxes synced from inbox dates |

---

## Commands

| Say... | Claude does... |
|---|---|
| `process inbox` | Sorts inbox → notes, calendar, TODOs, clears it |
| `/idea <your idea>` | Captures + fully researches an idea, saves to Ideas/ |
| `weekly review` | Summarizes your week into `Reviews/` |
| `find <question>` | Searches the vault and answers (read-only) |
| `refresh home` | Updates the Pending section below with live vault state |
| `/setup` | Walks you through filling in CLAUDE.md (first-time setup) |

> 💻 **Don't want to use a terminal?** Run the **web dashboard** instead — from the project's
> `frontend/` folder: `node server.js`, then open http://127.0.0.1:4242. Capture, process the
> inbox, research ideas, and search — all with buttons. See `frontend/README.md`.

---

## Pending

<!-- Claude fills this in when you run "refresh home" -->

**Inbox items:** —
**Needs filing:** —
**Upcoming (next 3):** —

_Last refreshed: never — run `refresh home` to update_

---

## Recent Notes

<!-- Claude fills this in when you run "refresh home" -->

_Run `refresh home` to see recently created or modified notes._

---

## Getting Started

1. Fill in `CLAUDE.md` (or run `/setup` and let Claude ask you the questions).
2. Put a test line in [[inbox]]: `meeting friday 3pm` or just `random thought`.
3. Run `process inbox`.
4. Check `Captures/Inbox Log.md` to see what happened.
5. Explore the graph view (`Ctrl+G`) — notes cluster around their area hubs.
