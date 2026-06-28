---
name: idea
description: Quickly capture and research an idea. Creates a structured note in Ideas/, then researches whether the idea already exists, its feasibility, pros/cons, and market landscape. Use when the user says "/idea", "I have an idea", "jot down idea", or "research my idea".
---

# Idea Capture & Research

Capture the user's idea, research it on the web, and produce a complete idea note in `Ideas/`.

## 1. Extract the idea

- Pull the core idea from the user's message.
- If too vague, ask: **"What's the idea? One sentence — what it does and who it's for."**
- Derive a short title (3–6 words, title-case) and a one-sentence summary.

## 2. Prepare the Ideas folder

- If `Ideas/` doesn't exist, create it.
- If `Ideas/Ideas.md` doesn't exist, create it using this template:

```
# Ideas

A running bank of raw, explored, and shipped ideas.
→ [[Home]]

## Active

## Archived / Shipped
```

## 3. Research (web search — report only what you actually find)

Run these searches in sequence. Do not fabricate results. If a search returns nothing useful, say so.

**a) Already exists?**
- `"<title>" site:producthunt.com`
- `"<title>" OR "<core concept>" existing app tool`
- `<problem the idea solves> solution 2024 2025`
- List any direct competitors or near-identical products (name + URL). If none found, say so.

**b) Market signal**
- `<idea> demand reddit OR "hacker news"`
- `<idea> market size OR people want`
- Note: evidence of demand (upvotes, thread activity, search interest) or clear lack of it.

**c) Feasibility**
- `<idea> how to build OR open source`
- `<idea> technical challenges OR problems`
- Note: what's hard, what's already solved, obvious blockers.

**d) Community sentiment**
- Skim the top Reddit / HN threads found above.
- Quote briefly: are people frustrated with existing solutions? Is the idea praised, dismissed, or already being built?

## 4. Write the idea note

Create `Ideas/<YYYY-MM-DD> <Title>.md`:

```markdown
# <Title>

**Status:** #idea/raw
**Date:** <YYYY-MM-DD>
**Tags:** #idea <add 2–4 relevant tags>

→ [[Ideas]]

---

## The Idea

<User's original idea verbatim, or lightly cleaned for clarity. Never rewrite the intent.>

## One-Line Summary

<One sentence: what it is, who it's for, what problem it solves.>

---

## Research

### Already Taken?

<Direct competitors or near-misses with names + URLs. Quote the most relevant one.
If nothing was found: "No direct match found as of <date>. Closest alternatives: <list>.">

### Market Signal

<Evidence of demand: search volume indicators, Reddit/HN thread activity, ProductHunt traction, or lack thereof. Be specific — link threads.>

### Feasibility

<Technical or logistical notes. What's solved by existing tools? What's genuinely hard? Any open-source building blocks?>

### Community Sentiment

<What people say. Brief quotes or paraphrases from threads. Frustrations with existing tools? Objections to the idea?>

---

## Verdict

> **<One of: Strong signal / Needs validation / Already solved / Novel but niche / Too early to tell>**

<2–3 sentences: is this worth pursuing? Biggest risk? What would the smallest first experiment look like?>

---

## Next Steps

- [ ] <Most obvious first action — validate, prototype, or research further>
- [ ] <Second action>
- [ ] <Optional: who to talk to or what to read>

---

## Sources

<Bulleted list of all URLs consulted. Include searches that returned nothing (note "no results for X").>
```

## 5. Update the Ideas MOC

Add `[[<YYYY-MM-DD> <Title>]]` under `## Active` in `Ideas/Ideas.md`. Append — don't reorder existing entries.

## 6. Report to the user

Tell them:
- File path created
- Verdict in one line
- Top competitor or biggest finding worth knowing immediately
- Suggested first next step
