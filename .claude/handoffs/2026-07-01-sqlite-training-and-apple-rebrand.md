# Session Handoff: SQLite Training Env, Rebrand to Softsquare Rental, Apple-style CI

**Date:** 2026-07-01
**Project:** D:\workspace\softsquare\dad\dad-rental-portal (branch `feature/training`)
**Session Duration:** ~full day

## Current State

**Task:** Set up a SQLite-based Training environment, rebrand the demo screens from "ศูนย์ราชการ พารวย" to "Softsquare Rental", write CLAUDE.md/README.md, and apply a design-system reskin.
**Phase:** Implementation — mostly done, verified by user in-browser.
**Progress:** SQLite training lane works end-to-end (list/search confirmed with correct data). Apple-inspired CI applied and pushed. Some polish items still open (see Next Steps).

## ⚠️ First thing every future session must do

**Read `CLAUDE.md` at repo root before doing anything else.** It documents the mandatory dev workflow (spec → clarify unclear points → write `spec.md` → generate test cases → TDD red → implement → TDD green → `/scrutinize` → push to `develop`), the CQRS/MediatR architecture, and the dual-provider (Postgres/SQLite) persistence pattern established this session. Do not skip steps in that workflow for new feature work.

## What We Did

1. Pushed local repo to new remote `ssh://git@git.softsquaregroup.com:2222/nuttachai_i/si-training-claude.git` (SSH key had to be generated and registered manually by the user).
2. Added a SQLite "Training" environment alongside the existing Postgres setup — no code duplication, same `PortalDbContext`, gated by config flags.
3. Blanked committed DB credentials in `appsettings.json` / `appsettings.Development.json` (one was a **real leaked credential already in git history** — team still needs to rotate that Postgres password; blanking the file did not remove it from history).
4. Wrote root `CLAUDE.md` and `README.md` (neither existed before). Fixed two long-standing doc bugs: `features/` → `feature/` (CONTRIBUTING.md) and `app-inputnumber` → `app-number` (DesignWeb.md).
5. Rebranded demo screens: "ศูนย์ราชการ พารวย" → "Softsquare Rental"; replaced the real Government Complex Chaeng Watthana address with the user's given Pathum Thani address.
6. **Design system: two attempts.**
   - First tried a Voltagent-inspired near-black + electric-green dark theme. User rejected it after testing ("สีไม่ได้เลย") — full reasoning in Decisions below. **Fully reverted.**
   - Second attempt: Apple-inspired light theme (white/parchment canvas, single Action Blue `#0066cc` accent, Inter font, pill CTAs, no gradients). User approved this one; iterated to remove all decorative gradients (header, sidebar portal card, two demo cards) per user feedback. This is what's currently live and pushed.
7. Found and fixed two real Postgres-only raw-SQL bugs that only surface when running the demo screens against SQLite:
   - `ILIKE` (Postgres-only) in `Application/Features/Demo/DEMO01/List.cs` → now `context.LikeOperator` (new prop on `ICleanDbContext`, resolves to `ILIKE` on Npgsql / `LIKE` elsewhere).
   - `OFFSET n ROWS FETCH NEXT m ROWS ONLY` in `PortalDbContext.GetPage` (shared pagination helper, used by **every** list/search screen) → changed to `LIMIT m OFFSET n`, portable across both providers, zero behavior change on Postgres.
8. Added first-boot seed data for `demo_tmp` in Training mode (`Web/Program.cs`) so the list screen isn't empty. **First seed attempt used made-up status/service-type codes that don't exist in the real enum** (`APPROVED`/`REJECTED`/`RENTAL`/`SERVICE`) — caught by the user via screenshot (all badges rendered yellow/English because they fell through to the default case). Fixed to use the real codes (`PENDING`/`IN_PROGRESS`/`COMPLETED`/`CANCELLED`, `MAINTENANCE`/`DOCUMENT`/`INQUIRY`/`COMPLAINT`).
9. Committed and pushed 4 times total this session (`afa43d7`, `afa254e`, `380db11`, `c9bc1c7`) to `feature/training`.

## Decisions Made

- **SQLite via `UseSqlite` config flag + `Database.EnsureCreated()`, not EF migrations** — Training is throwaway/local; maintaining a second migration history per provider is unjustified overhead. Postgres path is completely untouched (sequences/`nextval()`/`gen_random_uuid()` gated behind `Database.IsNpgsql()` in `PortalDbContext.OnModelCreating`).
- **Voltagent (near-black) theme rejected, reverted entirely** — Why: this app was originally authored *light-mode-first* with ~150+ hardcoded light-gray hex literals scattered across `styles.scss` and individual component `styles: [...]` blocks (not routed through the root CSS variables). Inverting to dark required touching each one individually (found via screenshots: cards, PrimeNG theme preset, `CardComponent`, sidebar flyout all needed separate manual fixes) and even after significant effort, coverage was incomplete and inconsistent. User's verdict: "ไม่ได้เลย หา design ใหม่ก่อน".
- **Apple (light) theme adopted instead** — Why: pivoting to *another light theme* is far lower risk for this specific codebase, because the existing light-mode-authored CSS is already close to compatible (e.g. old `on-surface` `#191c21` vs Apple's `ink` `#1d1d1f` — nearly identical). Confirmed by screenshot: looked coherent immediately with just token-level changes (Tailwind config + root CSS vars + PrimeNG preset), unlike the dark attempt.
- **Pill buttons scoped to `p-button[appAction]` only, not global `.p-button`** — Why: Apple's spec reserves the pill shape for primary user actions; blanket-applying it to every `.p-button` would also pill-ify small icon-only table-row action buttons, which looks wrong and isn't what the spec intends. `appAction` (`ButtonActionDirective`) is the existing semantic hook for "this is a primary action" already used project-wide (add/save/export/cancel/etc.).
- **All decorative gradients removed, not just the header** — User only pointed at the header screenshot, but the identical gradient pattern existed in the sidebar portal card and two demo showcase cards; left as gradient there would have looked inconsistent/half-done against the flattened header, and Apple's spec explicitly bans decorative gradients everywhere.
- **Semantic colors (success/error/warning/status badges) deliberately left untouched** in both theme attempts — these are functional state indicators, not brand identity, and the Apple/Voltagent specs both explicitly say their semantic palette is out of scope / "reserved for in-product use."
- **Kept `Web/ClientApp/public/images/logo.png` and `Web/Properties/launchSettings.json` out of every commit** — logo.png was modified by something other than this session (unknown intent, not touched); launchSettings.json kept getting silently flipped to `"ASPNETCORE_ENVIRONMENT": "Training"` by the user's own local runs/IDE (not intentional edits by Claude) — reverted each time rather than committed, since changing the shared default dev profile for the whole team wasn't requested.

## Code Changes

**Files modified (committed):**
- `Persistense/DependencyInjection.cs` — added `UseSqlite` branch alongside `UseInMemoryDb`/Npgsql.
- `Persistense/PortalDbContext.cs` — Postgres-only model config gated behind `Database.IsNpgsql()`; added `LikeOperator` property; fixed `GetPage` pagination to `LIMIT/OFFSET`.
- `Persistense/Configurations/{AttachmentConfiguration,DemoTmpConfiguration,BaseConfiguration}.cs` — removed hardcoded `nextval()`/`gen_random_uuid()` defaults (moved to the Postgres-only branch above).
- `Persistense/Persistense.csproj` — added `Microsoft.EntityFrameworkCore.Sqlite` + pinned `SQLitePCLRaw.bundle_e_sqlite3` 3.0.3 (fixes a transitive vulnerability warning).
- `Application/Interfaces/ICleanDbContext.cs` / `Application/Features/Demo/DEMO01/List.cs` — `LikeOperator` abstraction, see above.
- `Web/Program.cs` — `EnsureCreated()` + seed data for Training mode.
- `Web/appsettings.json`, `Web/appsettings.Development.json` — `ConnectionStrings:SQL` blanked (was a real leaked Postgres credential in Development).
- `Web/appsettings.Training.json` — new file, `UseSqlite: true`, `Data Source=training.db`.
- `CLAUDE.md`, `README.md` — new files (see workflow note above).
- `CONTRIBUTING.md`, `DesignWeb.md` — doc bug fixes (`feature/` naming, `app-number` selector).
- Rebrand: `header.component.ts`, `dashboard-tab.component.ts`, `card-design-tab.component.html`, `others-tab.component.ts`, `map-detail.component.ts` — "ศูนย์ราชการ พารวย" → "Softsquare Rental", address swap.
- Apple CI: `tailwind.config.js`, `styles.scss`, `app.config.ts` (PrimeNG `definePreset`), `card.component.ts`, `sidebar.component.ts`, `card-design-tab.component.html` (added product-tile-style listing cards + configurator-chip-style filter chips demo sections).
- `.gitignore` — added `*.db`, `*.db-shm`, `*.db-wal`.

**Key code context:**
- Color/typography/spacing tokens live in `Web/ClientApp/tailwind.config.js` **and** duplicated as CSS custom properties in `Web/ClientApp/src/styles.scss` `:root` (`--dad-*`). Both must be updated together for any future re-theme — the CSS vars drive ~130 `var(--dad-*)` usages scattered through `styles.scss`, while the Tailwind config drives utility classes in templates.
- `context.LikeOperator` (on `ICleanDbContext`) is the pattern to follow for any *other* Postgres-specific raw SQL found later — do not hardcode `ILIKE`, Postgres-only functions, or `OFFSET...FETCH NEXT...ROWS ONLY` in new Dapper queries if they need to also run on SQLite.
- Verification approach used for frontend changes (no chromium-cli/playwright available in this sandbox): launch `ng serve` in background, launch system Chrome with `--headless=new --remote-debugging-port=9333`, drive it via a small dependency-free Node script using built-in `fetch`/`WebSocket` (CDP) — script was thrown away but the pattern works if needed again (Node 22+, `Page.navigate` → `Runtime.evaluate` to click by text → `Page.captureScreenshot`).

## Open Questions

- [ ] Should the leaked Postgres credential (formerly in `appsettings.Development.json`, host `172.16.0.45`, user `dadere`) be rotated? Team needs to be told — it's still in git history.
- [ ] Loading-overlay radial gradients (`dad-loading-overlay.component.ts`) were flagged as still present (Apple spec bans all gradients) but left alone as low-priority/low-visibility. User hasn't said whether to remove them.
- [ ] `Web/ClientApp/public/images/logo.png` has been sitting modified/uncommitted the entire session — never established what changed it or whether it should be committed.

## Blockers / Issues

- None currently blocking. The SQLite/status-badge mismatch (mock data using non-existent enum codes) is fixed and confirmed working by the user via screenshot on the "Table" demo section; DEMO01 list screen specifically needs the user to delete `Web/training.db*` and restart `dotnet run` once more to pick up the corrected seed data (last message in the session — not yet confirmed fixed on their end).

## Context to Remember

- User is Thai-speaking, prefers responses in Thai for this project. Runs Windows/PowerShell.
- Ponytail (lazy/minimal-diff) mode was active all session — keep diffs small, avoid speculative abstraction, prefer editing existing tokens over inventing new systems.
- User caught two real correctness bugs via testing (wrong enum codes, ILIKE/pagination) that static review missed — testing in the actual running app, not just build success, is essential on this project before declaring something done.
- `dotnet run --project Web` locks the output DLLs while running; `dotnet build` from another shell will fail with file-copy errors (not real compile errors) while the user's own server is up — don't mistake that for a broken build.

## Next Steps

1. [ ] Confirm with the user that the DEMO01 list screen now shows correct Thai status labels + colors after they delete `training.db*` and restart.
2. [ ] Ask whether to remove the remaining loading-overlay gradients for full Apple-spec compliance.
3. [ ] Flag the leaked Postgres credential to the team / confirm rotation.
4. [ ] Decide what to do with the still-uncommitted `logo.png` change.
5. [ ] If more CRUD features get added, follow the `CLAUDE.md` workflow (spec.md → test cases → TDD red/green → `/scrutinize`) — this session did NOT follow that workflow (it was config/theming/bugfix work, not new feature work), so it hasn't been exercised yet this project.

## Files to Review on Resume

- `CLAUDE.md` — mandatory reading, see top of this doc.
- `Web/Program.cs` — Training-mode bootstrap + seed data.
- `Persistense/PortalDbContext.cs` — dual-provider pattern + `LikeOperator` + `GetPage`.
- `Web/ClientApp/tailwind.config.js` + `Web/ClientApp/src/styles.scss` (`:root` block) — current Apple-style token set.
- `Web/ClientApp/src/app/feature/demo/tabs/card-design/card-design-tab.component.html` — reference gallery for all card/button/chip patterns in the new CI.
