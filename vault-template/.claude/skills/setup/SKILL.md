---
name: setup
description: Interactive first-time setup wizard. Asks the user questions and fills in all __PLACEHOLDER__ values in CLAUDE.md so the vault is ready to use. Use when the user says "/setup", "setup the vault", "configure vault", "fill in CLAUDE.md", or when CLAUDE.md still has unfilled placeholders.
---

# Vault Setup Wizard

Walk the user through filling in every `__PLACEHOLDER__` in `CLAUDE.md`. Ask questions conversationally, one group at a time. Then write all answers back at once.

## 0. Check current state

Read `CLAUDE.md`. Count how many `__PLACEHOLDER__` strings remain.
- If zero: tell the user "CLAUDE.md is already configured — nothing to fill in." and stop.
- If any remain: proceed.

## 1. Ask questions (one group at a time — wait for answers before moving on)

**Group A — Identity**
> "What's your name? (This goes into CLAUDE.md as the vault owner.)"

**Group B — Time**
> "What's your timezone? (IANA format, e.g. `Asia/Jakarta`, `America/New_York`, `Europe/London`)"
> "Where do you keep your TODO files, and what format do you use for TODO lines?
> Example path: `TODO/2026/June.md`
> Example line format: `- [ ] DD Mon description`"

**Group C — Languages**
> "What language(s) do you write your notes in? (e.g. English, English + Indonesian)"

**Group D — Vault structure**
Explain briefly:
> "Now I need to know your vault's folder structure so notes get filed correctly. Tell me your main areas — the top-level folders you use. For example:
> - `BINUS/` — university notes, organized by semester and course
> - `Work/` — projects and meetings
> - `Personal/` — journal, reading notes
>
> How is yours organized?"

After they describe it, ask:
> "And how do you want the knowledge graph organized? Your areas can group into separate 'domains' so unrelated parts of your life don't tangle. For example: University domain → BINUS → Sem2 → Courses. Personal domain → Journal, Config, etc. What are your top-level domains, and which areas sit under each?"

**Group E — Writing style**
> "How do you write your notes? (e.g. casual, bullet points, **bold** for key terms, full sentences, mixed?)"

## 2. Confirm before writing

Summarize all answers in a table and ask:
> "Ready to write these into CLAUDE.md? (yes / change something)"

If they want to change something, ask what and loop back.

## 3. Write CLAUDE.md

Open `CLAUDE.md` and replace each `__PLACEHOLDER__` with the appropriate answer:

| Placeholder | Replace with |
|---|---|
| `__YOUR NAME__` | User's name |
| `__IANA_TIMEZONE__` | Timezone string |
| `__TODO_PATH__` | TODO file path pattern |
| `__TODO_FORMAT__` | TODO line format |
| `__LANGUAGES__` | Language(s) string |
| `__AREA_1__`, `__AREA_2__` | First two area names from vault structure |
| `__DESCRIBE STYLE__` | Writing style description |
| `__DOMAIN_1__`, `__DOMAIN_2__` | Domain names |
| `__AREA__`, `__SUBAREA__` | Area / sub-area examples from their structure |
| `__PERSONAL_AREA__` | Personal area name |

For vault structure and MOC hierarchy: rewrite the relevant sections of `CLAUDE.md` to match their actual folder structure rather than replacing placeholders literally — use the examples they gave.

## 4. Final check

After writing, re-read `CLAUDE.md` and count remaining `__PLACEHOLDER__` strings.
- If any remain: flag them to the user and ask for the missing values.
- If zero: confirm "CLAUDE.md is fully configured. Run `process inbox` to test."

## 5. Link Home to setup complete

If `Home.md` exists, update the "Getting Started" section: strike through step 1 (fill in CLAUDE.md) to mark it done.
