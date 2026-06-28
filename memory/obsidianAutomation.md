---
name: obsidianAutomation
description: "Tim's \"capture once, process in batches\" knowledge automation — the skill + vault-template + cron glue (this repo). NOT the lifeOS superapp."
metadata:
  node_type: memory
  type: project
  originSessionId: f1f4894e-0e8c-41ed-8206-3f8d361482e9
---

**Two distinct projects — don't conflate them:**
- **obsidianAutomation** (`/home/timsurreal/Documents/projects/obsidianAutomation/`, THIS repo) = the portable, generalized system: `vault-template/` (CLAUDE.md + inbox.md + the `process-inbox` skill), `automation/` (systemd nightly-run templates), SETUP/README/AGENT_HANDOFF. You copy it into a vault and run `claude` there. No app, no server.
- **lifeOS** (`/home/timsurreal/Documents/projects/lifeOS/`) = a SEPARATE mobile-first **superapp** (PWA + Node server) that wraps the same capture→process→browse loop into one app; it bundles its own `vault/` as the source of truth and launches headless `claude -p "process inbox"` from a button. Front-end over a vault, not this repo. When asked to "add to the folder", default to obsidianAutomation unless lifeOS is named.

Tim's real, live vault is at `/home/timsurreal/Documents/Obsidian Vault/` (driven by obsidianAutomation: skill at `<vault>/.claude/skills/process-inbox/SKILL.md` + an identical machine-level copy at `~/.claude/skills/...` — keep both in sync).

**Architecture (decided 2026-06-28):** capture is separate from processing.
- `inbox.md` (vault root) = single fast dump bucket: text, dictated voice (phone keyboard mic), embedded `![[photos]]`.
- `process-inbox` skill sorts inbox → notes + Google Calendar events + `TODO/2026/<Month>.md` + links/tags, archives raw to `.inbox-archive/`, logs to `Captures/Inbox Log.md`, clears inbox. `inbox.lock` prevents double-runs across machines.
- `<vault>/CLAUDE.md` = house rules: WIB timezone, bilingual ID/EN (never translate), TODO format `- [ ] DD Mon DESC`, course notes at `BINUS/SEM<N>/<Course>/Kelas/Session N.md`.
- Nightly auto-run on Arch via systemd user timer `process-inbox.timer` (21:30 WIB) → `~/.local/bin/process-inbox-run.sh` (scoped tools, not full bypass). On-demand from any machine by running `claude` in the vault and saying "process inbox".

**Current-semester defaulting + standing rules (added 2026-06-28):** vault `CLAUDE.md` has a `## Current term` section naming the active semester (currently SEM 2); new BINUS material defaults into `BINUS/SEM<N>/`. The skill reads CLAUDE.md first and no longer hardcodes SEM2. The skill's **case D** recognizes standing-rule inbox lines ("set rule:", "from now on", "going forward", "until further notice", e.g. `set rule: new material is SEM 3 from now on`) and persists them into CLAUDE.md instead of filing/clearing them — because inbox.md is wiped each run. Same capability ported into the lifeOS vault.

**Decisions:** NotebookLM reserved for big-source digests/audio only, NOT the daily loop (no official API, fragile). Claude reads whiteboard photos directly via vision. All-in-one app = lifeOS, tracked separately.

Photo course-inference order: explicit hint → visual content → topic-match against existing course notes → recency tie-breaker; falls back to `Captures/#needs-filing` only when genuinely unsure.

**Graph/MOC structure:** hub-note tree split into two separate top-level domains — `[[University]]` (→ `[[BINUS]]` → `[[SEM 1]]`/`[[SEM 2]]` → course hubs; plus `[[BNCC]]`) and `[[Personal]]` (→ `[[TODO]]` → month files; journal; config). Every note links up its chain; never mix personal into University or vice-versa. Skill auto-creates missing hubs and links up to parents.

**Verified 2026-06-28:** headless `claude -p` nightly run works AND reaches the Google Calendar connector (real event created end-to-end).

**Open items:** (1) Syncthing-over-Tailscale sync migration is the active task (see the auto-memory copy for the exact blocker). (2) Install Syncthing + the skill on the Windows college machine. (3) `loginctl enable-linger` not set, so the nightly timer only runs while logged in.
