---
name: lifeos-inbox-system
description: "Tim's \"capture once, process in batches\" knowledge-automation system built on his Obsidian vault"
metadata: 
  node_type: memory
  type: project
  originSessionId: f1f4894e-0e8c-41ed-8206-3f8d361482e9
---

Tim is building a personal AI life-OS around his Obsidian vault at `/home/timsurreal/Documents/Obsidian Vault/` (synced across Arch, Windows, Android via the `google-drive-sync` plugin).

**Architecture (decided 2026-06-28):** capture is separate from processing.
- `inbox.md` (vault root) = single fast dump bucket: text, dictated voice (phone keyboard mic), and embedded `![[photos]]`.
- `process-inbox` skill (`<vault>/.claude/skills/process-inbox/SKILL.md`) sorts inbox → notes + Google Calendar events + TODO/2026/<Month>.md + links/tags, archives raw to `.inbox-archive/`, logs to `Captures/Inbox Log.md`, clears inbox. Uses `inbox.lock` to avoid double-runs across machines.
- `<vault>/CLAUDE.md` = house rules: WIB timezone, bilingual ID/EN (never translate), TODO format `- [ ] DD Mon DESC`, course notes at `BINUS/SEM2/<Course>/Kelas/Session N.md`.
- Nightly auto-run on Arch only via systemd user timer `process-inbox.timer` (21:30 WIB) → `~/.local/bin/process-inbox-run.sh` (scoped tools, not full bypass). On-demand from either machine by running `claude` in the vault and saying "process inbox".

**Decisions:** NotebookLM reserved for big-source digests/audio only, NOT the daily loop (no official API, fragile). Claude reads whiteboard photos directly via vision — NotebookLM not needed for capture. All-in-one app deferred until the skills prove out.

Photo course-inference: skill infers which course a photo belongs to via explicit hint → visual content → topic-match against existing course notes → recency tie-breaker; falls back to `Captures/#needs-filing` only when genuinely unsure.

**Graph/MOC structure (2026-06-28):** vault uses a hub-note tree split into two separate top-level domains — `[[University]]` (→ `[[BINUS]]` → `[[SEM 1]]`/`[[SEM 2]]` → course hubs; plus `[[BNCC]]`) and `[[Personal]]` (→ `[[TODO]]` → month files; journal; config). Every note links up its chain; never mix personal into University or vice-versa. Skill auto-maintains: new course/semester/month creates its hub and links up to its parent. A portable generalized copy of the whole system lives at `/home/timsurreal/Documents/projects/lifeOS/` (vault-template + automation + SETUP/README/AGENT_HANDOFF + memory copy).

**Verified 2026-06-28:** headless `claude -p` nightly run works AND reaches the Google Calendar connector (created a real event end-to-end).

**Open items:** (1) confirm `.claude/` dotfolder actually syncs to Windows via the Drive plugin — if not, copy SKILL.md manually. (2) `loginctl enable-linger` not yet set, so timer only runs while logged in.
