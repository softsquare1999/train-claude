# Session Handoff: Training Slides from Obsidian Vault

**Date:** 2026-07-01
**Project:** d:\workspace\softsquare\dad\dad-rental-portal
**Session Duration:** ~long, spans multiple exchanges

## Current State

**Task:** Turning `Training/Obsidian-Vault/01-Sessions/*.md` (the Claude Code workshop content) into teaching slides for the facilitator.
**Phase:** Implementation — page-by-page content brainstorming + writing.
**Progress:** Session 01 "Kickoff Mindset" complete (7 pages). Sessions 02–10 not started.

## What We Did

First attempt was a single self-contained reveal.js `index.html` deck covering all 10 sessions, generated in one shot by condensing the vault docs. User rejected this twice: first because it read as a direct verbatim dump of the vault docs rather than slide-native writing, then again because they wanted to slow down and co-design content page-by-page instead of getting a full deck at once. That file was deleted (`Training/Slides/index.html` and the `Slides/` folder — recreated since).

Restarted with `superpowers:brainstorming` skill, working through Session 01 one slide/page at a time: propose draft → user approves or edits → write to file. Ended up expanding Session 01 significantly by merging Session 06 (Prompt Engineering) content into it (see decisions below).

## Decisions Made

- **Output format: plain Markdown, one file per session** (`Training/Slides/<NN>-<slug>.md`), not reveal.js/HTML this time — reveal.js may still be the final render target later, but content is being drafted as plain markdown first while co-designing page-by-page.
- **Unit of planning = 1 slide = 1 page** — confirmed explicitly by user over the alternative ("1 session = 1 page with full vertical stack").
- **Content must be slide-native, not transplanted vault prose** — short taglines/fragments, not the vault's full sentences. Prompt examples that get typed live on stage stay verbatim in code fences (those must be exact).
- **Workflow per page:** draft in chat → user says "OK" (or edits) → then write to file with Edit/Write. Don't write to file before approval.
- **No em-dash (—) in slide body text** — user explicitly rejected it once and asked for "เว้นวรรค/ขึ้นประโยคใหม่" instead. NOTE: em-dashes still appear in page/section headings in the file (e.g. `## หน้า 1 — Claude คืออะไร`) and weren't flagged — unclear if the rule is body-prose-only or should be applied everywhere. Ask if it comes up again.
- **Session 06 "Prompt Engineering" content was merged wholesale into Session 01** as new pages 4–7 (สูตร 4 คำ / Markdown structuring / Chain of Thought / Live Fix), and the user's stated intent is to **cut Session 06 from the day's agenda entirely**, freeing that time slot for another lab. This has NOT yet been applied to `Training/Obsidian-Vault/00-Overview/Workshop Overview.md` or `Facilitator Guide.md` (agenda tables, timings) — still pending.
- **XML tags vs Markdown headers for structuring prompts:** discussed that Anthropic recommends XML tags for Claude specifically (trained to parse them reliably), but user prefers Markdown headers in practice and prefers instructing Claude to structure the prompt itself rather than hand-typing structure. Went with Markdown-header approach in the slide content (page 5).
- **Use real codebase examples, not generic/invented ones** — page 7's live-prompt demo was changed to use the actual `DemoTmp` entity (`Application/Features/Demo/DEMO01`) which already has fields resembling a "service request" (`RequestNo`, `TitleTh`, `ServiceType`, `RequestStatus`, `RefRequestNo`, `Detail`), confirmed via an Explore subagent search of the repo (no dedicated request/petition feature exists yet — DemoTmp is the closest real match).

## Code Changes

**Files modified/created:**

- `Training/Slides/01-kickoff-mindset.md` — new. Full 7-page slide content for Session 01 (see below).
- `Training/Slides/index.html` — created, then deleted (old reveal.js attempt, superseded).

**Session 01 page map (all approved and written):**

1. Claude คืออะไร — Claude (model) vs Claude Code (tool) comparison table.
2. Context Window & System Prompt — includes a `CLAUDE.md` create/use example, plus a callout answering "AI ฉลาดอยู่แล้ว ทำไมต้องบอก?" (user trimmed this callout down to one line themselves after I wrote it fuller — don't re-expand it).
3. Mindset: Pair Programmer — "Claude ไม่ใช่..." table (Search Engine / Copilot / Oracle) + closing line.
4. สูตร 4 คำ — Context / Goal / Constraints / Format (pulled from old Session 06).
5. เขียนงานให้ละเอียดก่อน แล้วให้ Claude จัดโครง — Markdown-header structuring example (replaced an XML-tags draft per user preference).
6. Chain of Thought — single example prompt.
7. Live Fix (closing exercise) — bad vs good prompt, good prompt uses the real `DemoTmp`/DEMO01 seed-data example.

**Key code context:** No app code was touched this session — all changes are in `Training/Slides/` and this handoff doc. Markdown lint warnings (MD022/MD031/MD032/MD036/MD001/MD060 — blank lines around headings/fences/lists, emphasis-as-heading, heading-increment, table spacing) came up twice during editing and were fixed inline each time; keep an eye out for the same categories in future sessions' files.

## Open Questions

- [ ] Is the em-dash ban body-text-only, or should headings (`## หน้า N — ...`) also lose the em-dash?
- [ ] Should `Training/Obsidian-Vault/00-Overview/Workshop Overview.md` and `Facilitator Guide.md` be updated now to reflect cutting Session 06 and reassigning its time slot, or wait until all sessions are re-planned?
- [ ] Final render target for the slides — staying as plain `.md` notes, or eventually converting to reveal.js/Marp/PPTX once content is locked? (First reveal.js attempt was rejected for process reasons, not necessarily as a format choice.)

## Context to Remember

- Workshop: "ใช้ Claude Code แบบ Ultra Smooth" (formerly "มาใช้ Claude ช่วยลดงานแบบจริงจังกันเถอะ") — 1-day, 6hr, 30 developers, Softsquare International. Full source material lives in `Training/Obsidian-Vault/` (00-Overview, 01-Sessions, 02-Labs, 03-Skills-Templates, 04-Resources).
- 4 pillars mental model used throughout: 🚀 เริ่มง่าย, ⚡ ไร้สะดุด, 🤝 ไร้รอยต่อ Trust, 👥 Skills/SOP ของทีม.
- User is planning content collaboratively and carefully — expect continued one-page-at-a-time iteration for remaining sessions, not bulk generation.
- Ponytail mode (full) is active for this whole workspace per CLAUDE.md/session config — keep output lean, no unrequested scaffolding.

## Next Steps

1. [ ] Ask user which session to brainstorm next (Session 02 Claude Code Skills Intro is the natural next one, but Session 06 is now redundant/cut — confirm before touching it).
2. [ ] Resolve the em-dash-in-headings question if/when it comes up again.
3. [ ] Once more sessions are drafted, revisit whether/how to update the vault's agenda docs for the Session 06 cut.
4. [ ] Decide final slide-rendering format when content is closer to done.

## Files to Review on Resume

- `Training/Slides/01-kickoff-mindset.md` — the only slide file produced so far; read this first.
- `Training/Obsidian-Vault/01-Sessions/02 Claude Code Skills Intro.md` — likely next session to plan.
- `Training/Obsidian-Vault/00-Overview/Workshop Overview.md` — agenda table that will need editing once Session 06 is formally cut.
