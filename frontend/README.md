# 🧠 Vault Dashboard (frontend)

A tiny **local web UI** so you never have to open a terminal to run your vault automation.
Capture, process the inbox, research ideas, run a weekly review, and search the vault — all
from the browser. It just shells out to the `claude` CLI for the AI work, so the vault stays
the single source of truth.

**Zero dependencies.** Pure Node.js built-ins — no `npm install`, no build step.

---

## What you get

- **⚡ Quick Capture** — type anything, it appends to `inbox.md` (no AI needed, instant).
- **📥 Process Inbox** — one button runs the `process-inbox` skill; output streams live.
- **💡 Research an Idea** — runs the `idea` skill (web research → note in `Ideas/`).
- **🔎 Find** — ask a question, Claude searches the vault and answers (read-only).
- **📅 Weekly review** / **🏠 Refresh Home note** — one-click skill runs.
- **Live panels** — inbox count, `#needs-filing` items, idea bank with verdicts, recent activity.
- **Setup banner** — warns if `CLAUDE.md` still has unfilled placeholders.

## Prerequisites

- [Node.js](https://nodejs.org) 18+ (`node --version`).
- The `claude` CLI installed and logged in (`which claude`).
- Your vault already set up (the `vault-template/` files copied in; ideally `/setup` run).

## Run it

1. Copy the config and point it at your vault:
   ```bash
   cd frontend
   cp config.example.json config.json
   # edit config.json: set "vault" to your vault folder, and "claudeBin" if claude isn't on PATH
   ```
2. Start the server:
   ```bash
   node server.js
   ```
3. Open the printed URL: **http://127.0.0.1:4242**

You can also configure via env vars instead of `config.json`:
```bash
VAULT="/path/to/vault" CLAUDE_BIN="$(which claude)" PORT=4242 node server.js
```

## Keep it running (Linux/systemd, optional)

So the dashboard is always up on the machine you use most:

1. Edit `dashboard.service` — set the `WorkingDirectory`, `ExecStart` node path, and the
   `VAULT` / `CLAUDE_BIN` environment values.
2. Install the user service:
   ```bash
   cp dashboard.service ~/.config/systemd/user/vault-dashboard.service
   systemctl --user daemon-reload
   systemctl --user enable --now vault-dashboard.service
   ```
3. Visit http://127.0.0.1:4242 anytime. `journalctl --user -u vault-dashboard -f` for logs.

> **Tip — open it like an app:** in your browser, "Install" / "Create shortcut" for the page,
> or just bookmark it. On a phone on the same network you can set `"host": "0.0.0.0"` and reach
> it at `http://<your-computer-ip>:4242` — only do this on a trusted network, since anyone on it
> could then trigger AI runs.

## Security notes

- Binds to **127.0.0.1** by default (local machine only).
- AI runs are **tool-scoped** (e.g. process-inbox gets Edit/Write/Read/Bash + calendar create;
  Find is read-only). This mirrors `automation/process-inbox-run.sh` — a captured image could
  carry injected text, so we don't hand any run blanket permissions.
- One AI run at a time (prevents two runs racing on the same files / double-clearing the inbox).
- `config.json` holds an absolute path to your vault and is **gitignored** — keep it local.
