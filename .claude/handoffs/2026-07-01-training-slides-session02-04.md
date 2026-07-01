# Session Handoff: Training Slides Session 02-04 + Planted Demo Bugs

**Date:** 2026-07-01
**Project:** d:\workspace\softsquare\dad\dad-rental-portal
**Session Duration:** long, continuation of `.claude/handoffs/2026-07-01-training-slides-session01.md`

## Current State

**Task:** Continuing the page-by-page slide-writing workflow from Session 01, now through Sessions 02–04 of the workshop, plus two project skills and two intentionally-planted demo bugs.
**Phase:** Implementation — content + code both landed for 02, 03, 04.
**Progress:** Sessions 01–04 slides done (`Training/Slides/01..04-*.md`). Sessions 05–10 not started. **Next requested: Session 05 (Lab 2 Documentation Review).**

## What We Did

Kept the same brainstorming-driven, one-page-at-a-time flow as Session 01 (see prior handoff). Wrote Session 02 (Claude Code Skills Intro, 4 pages) and Session 03 (Lab 1, 1 page) and Session 04 (Demo End-to-End, 5 pages). Created two real project skills used as live demo material, and — per explicit user request — planted two real bugs in `DEMO01` so Session 04's "find bug from production log" demo has something genuine to hunt, since no real production log exists yet.

Mid-session discovered `Application/Features/Demo/DEMO01/SaveValidator.cs` already existed (added by prior commit `de1f8bb`, already on this branch before this session started) — this invalidated the first draft of the Lab 1 (Session 03) exercise, which assumed DEMO01 had zero validation. Corrected it: Lab 1 now targets only the still-open gap (`ServiceType` is free text, not restricted to a fixed set), not `TitleTh`/`RequestStatus` (already validated).

## Decisions Made

- **Session 02–04 follow the same slide conventions as Session 01** — see `.claude/handoffs/2026-07-01-training-slides-session01.md` for the full list (plain markdown, 1 slide = 1 page, no em-dash in body text, draft→approve→write per page). All still apply.
- **`.claude/commands/hello.md`** — real project skill created as Session 02's live demo. User edited it once directly (not through me) to add a no-`$ARGUMENTS` fallback path (introduce-the-project mode) — current file has both branches; don't overwrite that edit.
- **`.claude/commands/spec.md`** — created for Lab 1's step 1 ("รับ spec"): reads `$ARGUMENTS`, must ask clarifying questions before writing `spec.md`, mirrors CLAUDE.md workflow step 1.
- **`.claude/commands/scrutinize.md`** — created for Lab 1's step 5, a lightweight project-local review checklist (simpler than the global `superpowers:scrutinize` skill, meant to be usable without that plugin installed).
- **Lab 1 (Session 03) final exercise: add `ServiceType` allow-list validation to `DEMO01/Save.cs`** — chosen after discovering `SaveValidator.cs` already covers `TitleTh`/`RequestStatus`. Deliverables asked of participants: SPEC, Unit Test, test run output (green), passed `/scrutinize`.
- **Two bugs intentionally planted in `DEMO01` for Session 04's "find bug from production log" demo**, since there's no real prod log to use:
  - `Application/Features/Demo/DEMO01/List.cs:50` — removed the `@ServiceType IS NULL OR` guard, so any List call without an explicit ServiceType filter returns zero rows. Reproduces on every unfiltered list load.
  - `Application/Features/Demo/DEMO01/Detail.cs` — WHERE clause compares `dt.id = @Uuid` instead of `dt.uuid = @Uuid`, so every detail lookup 404s regardless of the record existing.
  - **These are real regressions on `feature/training`, not committed yet.** They must NOT reach `develop` — revert before merging this branch, or keep this branch training-only.
- **`ISSUE_LOG.md`** (project root) — fake production log written to describe both bugs (ISSUE-041, ISSUE-042) in a support-ticket style, for participants to paste into Claude Code during the Session 04 demo (mirrors the vault's "paste real production log" step).

## Code Changes

**Files modified:**

- `Application/Features/Demo/DEMO01/List.cs:50` — planted bug (see above). **Not committed.**
- `Application/Features/Demo/DEMO01/Detail.cs` — planted bug (see above). **Not committed.**

**Files created (not committed):**

- `ISSUE_LOG.md` — fake production log for Session 04 demo.
- `.claude/commands/scrutinize.md` — Lab 1 step-5 skill.
- `Training/Slides/03-lab1.md` — Session 03, 1 page.
- `Training/Slides/04-demo-end-to-end.md` — Session 04, 5 pages.

**Files created and already committed (commit `996ea41`):**

- `.claude/commands/hello.md`, `.claude/commands/spec.md`
- `Training/Slides/01-kickoff-mindset.md`, `Training/Slides/02-claude-code-skills.md`

**Key code context:** `DEMO01` (`Application/Features/Demo/DEMO01/`) is the training/demo CRUD feature reused across multiple sessions as the common exercise codebase — Lab 1 uses it for validation, Session 04 uses it for bug-hunting. Any further training exercises should probably keep reusing it rather than introducing a new module, per the "use real codebase examples" decision from Session 01.

## Open Questions

- [ ] Should `List.cs`/`Detail.cs` bugs be committed to `feature/training` now, or left as uncommitted working-tree changes until closer to the actual training date (safer against accidental push/merge)?
- [ ] Same open questions as before from Session 01's handoff (em-dash-in-headings scope, Session 06 cut not yet applied to vault agenda docs, final render format) — still unresolved.

## Context to Remember

- Everything from `.claude/handoffs/2026-07-01-training-slides-session01.md` still applies (workshop name, 4 pillars, ponytail mode, one-page-at-a-time collaborative style).
- Working on branch `feature/training` — this is the correct place for these intentional-bug commits; do not let them leak into `develop`.
- User reviews and edits files directly outside of my tool calls sometimes (e.g. `hello.md`) — always re-read a file before assuming its content matches what I last wrote, if there's any chance time has passed.

## Next Steps

1. [ ] **Session 05 (Lab 2: Documentation Review)** — read `Training/Obsidian-Vault/01-Sessions/05 Lab2 Documentation Review.md`, brainstorm page-by-page as usual.
2. [ ] Decide whether to commit the two planted bugs + `ISSUE_LOG.md` + `scrutinize.md` + Session 03/04 slides now, or wait.
3. [ ] Continue through Sessions 06–10 afterward (Session 06 content already merged into Session 01 — confirm with user whether to skip it entirely when reached).

## Files to Review on Resume

- `Training/Slides/03-lab1.md`, `Training/Slides/04-demo-end-to-end.md` — latest slide files.
- `ISSUE_LOG.md` — the planted-bug production log.
- `Application/Features/Demo/DEMO01/List.cs` and `Detail.cs` — contain uncommitted intentional bugs, verify still present before running the Session 04 demo live.
- `Training/Obsidian-Vault/01-Sessions/05 Lab2 Documentation Review.md` — next session to plan.
