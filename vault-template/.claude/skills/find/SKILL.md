---
name: find
description: Answer a natural-language question by searching the vault and citing the notes that contain the answer. Read-only — never creates or edits notes. Use when the user says "/find", "where did I write about…", "search my vault for…", or asks a question the vault would answer.
---

# Find (vault search)

Answer the user's question from their own notes. **Read-only**: never create, edit, or move notes.

## 1. Understand the question

- Pull out the key concepts, names, dates, and likely synonyms.
- If the question is too broad to search ("find everything"), ask for one detail to narrow it.

## 2. Search broadly, then read

- Use `Grep`/`Glob` (or `rg`/`grep` via Bash) across the vault for the key terms **and their
  synonyms** — match the user's language(s) per `CLAUDE.md`; don't translate their terms.
- Search note **titles/filenames** as well as body text.
- Open the most promising matches and read enough to actually answer — don't answer from the
  filename alone.
- Stop once you have a confident answer or have exhausted reasonable search angles.

## 3. Answer

Reply in chat (do not write to the vault):

- **Direct answer first** — 1–3 sentences that actually address the question.
- **Sources** — the notes it came from, as `[[wikilinks]]` (and the path), with a short quote
  or the relevant line from each.
- If several notes are relevant, list them most-relevant first.
- **If nothing matches:** say so plainly, list what you searched for, and suggest the closest
  notes or a better search term. Never invent an answer that isn't in the vault.

## Notes
- Prefer breadth of search terms over depth on one guess — people phrase things many ways.
- Respect the vault's language(s); search in each.
