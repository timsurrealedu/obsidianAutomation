# Setup — lifeOS inbox automation

A "capture once, process in batches" system for any Obsidian vault. You dump everything into
one `inbox.md`; Claude Code sorts it into notes, Google Calendar events, TODOs, and a linked
graph. Works across machines because the vault is the source of truth.

## Prerequisites
- An Obsidian vault (any folder of `.md` files).
- [Claude Code](https://claude.com/claude-code) installed (`which claude`).
- Google Calendar connected in Claude (for auto-events). Optional but recommended.
- A way to sync the vault across your devices (Obsidian Sync, a Drive/Dropbox plugin, Syncthing…).

## 1. Drop the pipeline into your vault
Copy the contents of `vault-template/` into your vault root:
```
cp -r vault-template/. "/path/to/Your Vault/"
```
This adds: `inbox.md`, `Home.md`, `CLAUDE.md`, `README - How to use.md`, `Ideas/`, and all
four Claude skills under `.claude/skills/`.
Then create two helper folders:
```
cd "/path/to/Your Vault" && mkdir -p Captures .inbox-archive
```

## 2. Configure CLAUDE.md

**Option A (recommended):** open a terminal in the vault and run `claude`, then type `/setup`.
Claude will ask you a few questions and fill in every placeholder automatically.

**Option B:** open `CLAUDE.md` and replace every `__PLACEHOLDER__` manually — your timezone,
language(s), folder structure, and TODO path/format.

## 3. Try it
Open a terminal **in the vault folder** and run:
```
claude
```
Put a test line in `inbox.md` (e.g. `meeting friday 3pm`), then tell Claude: **`process inbox`**.
Check it created a calendar event + TODO and cleared the inbox.

Try the idea skill: **`/idea an app that reminds you to drink water`** and watch Claude research it.
Run **`refresh home`** to see the `Home.md` dashboard update with live vault state.

## 4. (Recommended) Web dashboard — no terminal needed
So you don't have to open a TTY and type `process inbox` every time, run the local web UI:
```
cd frontend
cp config.example.json config.json     # then edit: set "vault" to your vault folder
node server.js                          # needs Node 18+
```
Open **http://127.0.0.1:4242**. You get buttons for capture, process inbox, research idea,
weekly review, and find — with live output. To keep it always running, install the systemd
user service (`frontend/dashboard.service`). Full details in **[frontend/README.md](frontend/README.md)**.

## 5. (Optional) Nightly auto-run — Linux/systemd
Cloud schedules can't see a local vault, so automate locally on the machine that's on most.
1. Edit `automation/process-inbox-run.sh` — set `VAULT` and `CLAUDE` paths. `chmod +x` it.
2. Edit `automation/process-inbox.service` — set the `ExecStart` path to that script.
3. Install the user timer:
   ```
   cp automation/process-inbox.{service,timer} ~/.config/systemd/user/
   systemctl --user daemon-reload
   systemctl --user enable --now process-inbox.timer
   systemctl --user list-timers process-inbox.timer
   ```
4. To run even while logged out: `sudo loginctl enable-linger $USER`.

**macOS:** use a `launchd` plist instead. **Windows:** use Task Scheduler to run the same
`claude -p "process inbox"` command in the vault dir (or just run it manually).

## Notes / gotchas
- The skill lives in `.claude/` (a dotfolder). Some sync tools skip dotfiles — verify it
  reached your other devices; copy `SKILL.md` manually once if needed.
- Don't run `process inbox` on two machines simultaneously (it clears the inbox; an
  `inbox.lock` guards against overlap but don't fight it).
- Unattended runs are scoped to specific tools on purpose — a captured image could contain
  injected text, so the nightly job is not given blanket permissions.
