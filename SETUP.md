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
This adds: `inbox.md`, `CLAUDE.md`, `README - How to use.md`, and `.claude/skills/process-inbox/`.
Then create two helper folders:
```
cd "/path/to/Your Vault" && mkdir -p Captures .inbox-archive
```

## 2. Fill in CLAUDE.md
Open `CLAUDE.md` in the vault and replace every `__PLACEHOLDER__`: your timezone, language(s),
folder structure, and TODO path/format. This is what makes the skill match *your* vault.

## 3. Try it
Open a terminal **in the vault folder** and run:
```
claude
```
Put a test line in `inbox.md` (e.g. `meeting friday 3pm`), then tell Claude: **`process inbox`**.
Check it created a calendar event + TODO and cleared the inbox.

## 4. (Optional) Nightly auto-run — Linux/systemd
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
