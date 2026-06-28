# 📖 How to use this vault automation

A capture-once system: dump everything into one inbox, Claude sorts it into notes, calendar, and TODOs.

---

## 1. Capture (anytime, any device)
Open **`inbox.md`** and dump whatever you've got — one thing per line. Don't organize it.
- **Text:** just type.
- **Voice:** tap your phone keyboard's 🎤 mic and dictate.
- **Photo (whiteboard/slide/chat):** insert an image → it becomes `![[photo.jpg]]`.
- **Dates/events:** write them however you like.

**Tip:** for a photo, type the course/area name near the line so it files correctly. No hint = Claude guesses from the content, or parks it in `Captures/`.

## 2. Process
**On demand** — open a terminal in your vault folder and run `claude`, then type **`process inbox`**.
**Automatic** — if you set up the nightly timer (see project `SETUP.md`), it runs on its own.

## 3. What it does
- 📅 Dates → **Google Calendar** + a TODO checkbox
- 📸 Photos → summarized notes filed under the right area
- 💭 Thoughts → filed or kept as fleeting notes
- 🔗 Adds `[[links]]` + `#tags`, updates the MOC hubs (graph clusters)
- 🧹 Clears `inbox.md` (raw backup kept in `.inbox-archive/`)

## 4. After processing
- **Graph view** (`Ctrl+G`): notes cluster around their `[[Area]]` hubs.
- **`Captures/`**: anything `#needs-filing` is something Claude wasn't sure about — move it (1 drag).
- **`Captures/Inbox Log.md`**: what each run did.

## 5. Good habits
- Capture fast and messy — sorting is Claude's job.
- Don't run `process inbox` on two machines at once (it clears the inbox).
- New area? Just mention its name; Claude makes the folder + MOC automatically.
