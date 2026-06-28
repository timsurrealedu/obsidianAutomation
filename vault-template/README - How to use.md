# 📖 How to use this vault automation

A capture-once system: dump everything into one inbox, Claude sorts it into notes, calendar, and TODOs.

---

## 1. First-time setup

Open a terminal in your vault folder, run `claude`, and type **`/setup`**.
Claude will ask you a few questions (name, timezone, folder structure, writing style) and fill in `CLAUDE.md` for you. Takes about 2 minutes.

Or fill in `CLAUDE.md` manually — replace every `__PLACEHOLDER__` before first use.

## 2. Capture (anytime, any device)
Open **`inbox.md`** and dump whatever you've got — one thing per line. Don't organize it.
- **Text:** just type.
- **Voice:** tap your phone keyboard's 🎤 mic and dictate.
- **Photo (whiteboard/slide/chat):** insert an image → it becomes `![[photo.jpg]]`.
- **Dates/events:** write them however you like.

**Tip:** for a photo, type the course/area name near the line so it files correctly. No hint = Claude guesses from the content, or parks it in `Captures/`.

## 3. Process inbox
**On demand** — open a terminal in your vault folder and run `claude`, then type **`process inbox`**.
**Automatic** — if you set up the nightly timer (see project `SETUP.md`), it runs on its own.

What it does:
- 📅 Dates → **Google Calendar** + a TODO checkbox
- 📸 Photos → summarized notes filed under the right area
- 💭 Thoughts → filed or kept as fleeting notes
- 🔗 Adds `[[links]]` + `#tags`, updates the MOC hubs (graph clusters)
- 🧹 Clears `inbox.md` (raw backup kept in `.inbox-archive/`)

## 4. Capture ideas with `/idea`

Got a quick idea? Run `claude` in the vault and type **`/idea <your idea>`**.

Claude will:
1. Create a structured note in `Ideas/`
2. Search the web — is it already built? Is there demand? What do people say?
3. Write a complete research note with competitors, feasibility, market signal, and a verdict
4. Give you a first next step

Example: `/idea an app that automatically tags your Obsidian notes using AI`

## 5. After processing
- **Graph view** (`Ctrl+G`): notes cluster around their `[[Area]]` hubs.
- **`Captures/`**: anything `#needs-filing` is something Claude wasn't sure about — move it (1 drag).
- **`Captures/Inbox Log.md`**: what each run did.
- **`Home.md`**: your dashboard — run `refresh home` to update it with live vault state.

## 6. Good habits
- Capture fast and messy — sorting is Claude's job.
- Don't run `process inbox` on two machines at once (it clears the inbox).
- New area? Just mention its name; Claude makes the folder + MOC automatically.
- Run `refresh home` occasionally to see what's pending and what's been filed.
