# Decisions

Record important product, design, and technical decisions with context and status. Application foundation decisions are recorded in D-006; dependency installation remains unverified (see D-008).

## D-001 — Follow the explicit dark editorial design specification
- **Status:** Accepted
- **Context:** Owner supplied mandatory design direction and exact color tokens.
- **Decision:** Use the Dark Premium editorial system, Manrope/Inter/JetBrains Mono roles, editorial grid, restrained lime, and purposeful motion throughout the portfolio.
- **Consequences:** Generic portfolio patterns, fake evidence, excessive gradients, and unnecessary glassmorphism are out of scope. Preserve all exact token values.

## D-002 — Treat supplied project context as unverified until checked
- **Status:** Accepted
- **Context:** The CodeBilim brief names technologies and capabilities but also warns that some flows and security/deployment details may be incomplete.
- **Decision:** Verify source and deployed behavior before making project claims. Mark uncertainty and limitations explicitly.
- **Consequences:** No claim that all listed functionality is live or tests pass without evidence.

## D-003 — Defer framework and dependency selection
- **Status:** Superseded by D-006 (recorded 2026-11-14 during the Phase 00 governance update)
- **Context:** Next.js/React/TypeScript/Tailwind/Framer Motion are recommendations, not requirements. Workspace has no app.
- **Decision:** Evaluate fit and current project constraints in the approved technical-foundation phase before selecting or installing dependencies.
- **Consequences:** Phase 00 adds no application dependencies.

## D-004 — Derive the visual direction from the owner's mandatory specification
- **Status:** Accepted
- **Context:** The owner supplied detailed visual rules but no separate inspiration screenshots were present in the workspace.
- **Decision:** Art direct ALISHER.DEV as a dark editorial engineering journal using the exact palette and font roles, disciplined grid, spacious typography, genuine project screenshots, restrained lime, and purposeful motion. Record section-level layout concepts, desktop/tablet/mobile composition principles, and motion guidance in `VISUAL_DIRECTION.md`.
- **Consequences:** Do not claim screenshot reference analysis. Use neutral clearly labeled placeholders when genuine project imagery is unavailable; avoid generic cards, fake interfaces, excessive gradients, and ornamental effects.

## D-005 — Define one practical design token and component system
- **Status:** Accepted
- **Context:** The approved direction needs consistent responsive and accessible rules before implementation.
- **Decision:** Use the exact palette, specified font roles, a 4px base spacing rhythm, fluid type scale, editorial grid, compact corner radii, restrained borders, and brief reduced-motion-aware transitions documented in `DESIGN_SYSTEM.md`.
- **Consequences:** Treat breakpoints as fluid layout changes; avoid default card/shadow styling. Implement actual tokens only in a later approved phase and verify rendered contrast/focus behavior then.


## D-006 — Use Next.js App Router with React, TypeScript, and plain CSS
- **Status:** Accepted; dependencies not installed (see D-008)
- **Context:** Portfolio needs accessible case-study routes and search metadata, with no backend requirements established. The approved visual system is custom and can be expressed with CSS.
- **Decision:** Use Next.js 16 App Router and React 19 with TypeScript, CSS tokens, and ESLint. Avoid Tailwind and Framer Motion initially; neither is required for the foundation. Use a minimal server-rendered shell and add portfolio sections only in Phase 05.
- **Evidence:** Official Next.js docs describe App Router setup, Node.js 20.9+ requirement and TypeScript support; the Next.js support policy lists 16.x as Active LTS. React's official version page lists 19.3 as latest.
- **Consequence / limitation:** `npm install` could not reach the registry in this environment and offline package metadata is absent. Package versions in `package.json` are selected from official release/support information but could not be resolved to installed lockfile versions. Do not treat this foundation as build-verified until registry access is available.
- **Update 2026-11-14 (Phase 00 correction round):** The registry is now reachable (`curl` HTTP 200; `npm view` works). All `package.json` ranges resolve (e.g. `next` 16.4.6, `react`/`react-dom` 19.3.1, `eslint-config-next` 16.4.6, `typescript` 5.9.3, `eslint` 9.39.5). No install has been attempted in Phase 04; the foundation remains unverified.

## D-007 — Adopt the owner's master instruction and CLAUDE.md as primary governance
- **Status:** Accepted (owner: `APPROVE PHASE 00`, Option A, 2026-11-14)
- **Context:** A new owner master instruction was issued after Phases 00–03 had been documented and Phase 04 had been drafted. It requires `CLAUDE.md`, which did not exist; `AGENTS.md` had served as the instruction file.
- **Decision:** Create `CLAUDE.md` as the primary instruction file reflecting the master instruction (roles, exact approval commands, five-part phase-completion definition, safety rules, session-start procedure). Keep `AGENTS.md` with a pointer to `CLAUDE.md`. Under Option A, Phases 00–03 are accepted as completed work after a compliance review against the master instruction; existing planning and design documents and the roadmap are preserved.
- **Consequences:** Phase 00 is re-closed as a governance update. Phase 04 remains BLOCKED and resumes only on `APPROVE PHASE 04`. Compliance-review findings are recorded in `PROJECT_STATUS.md`.
- **Status update 2026-11-15 (final consistency review):** The Phase 00 statements above are superseded: "Phases 00–03 are accepted" as it applies to Phase 00, and "Phase 00 is re-closed". The original text is kept as the historical record. Current status: Phase 00 is **NOT ACCEPTED** and remains open until the owner explicitly accepts it (see `PROJECT_STATUS.md`, "Phase 00 final audit remediation"). Still in force: `CLAUDE.md` as primary governance; Option A (Phases 01–03 treated as completed work); Phase 04 BLOCKED pending `APPROVE PHASE 04`.
- **Status update 2026-11-15 (owner acceptance):** Phase 00 accepted with documented deviations; see D-010. The NOT ACCEPTED status in the line above is superseded and kept as history.

## D-008 — Leave the partial `node_modules/` untouched until Phase 04
- **Status:** Accepted (owner instruction, 2026-11-14)
- **Context:** Session inspection on 2026-11-14 found an undocumented, incomplete `node_modules/` (278 top-level entries, ~8.3 MB, 1,277 files; timestamped 19:00, after the last documentation update at 17:15). Key packages (`next`, `react`, `react-dom`, `typescript`, `eslint`, `eslint-config-next`, `@types/react`, `@types/node`) are empty directories. No `package-lock.json` exists.
- **Evidence (read-only investigation, 2026-11-14):** 262 package directories, 222 empty and 40 populated; all file timestamps 19:00:06–19:00:22; no `node_modules/.package-lock.json` (written by npm only after a successful install); 1 zero-byte file; populated packages (e.g. `@typescript-eslint/*@8.72.2`) belong to this `package.json`'s dependency tree. Conclusion: an `npm install` for this project started at 19:00:06 and was interrupted after ~16 s. The exact command, error, and who ran it remain unconfirmed: no npm log for that run was retained.
- **Decision:** Do not install, delete, or repair dependencies during Phase 00. The partial directory cannot be reliably repaired; replace it with a clean install within Phase 04, only after `APPROVE PHASE 04` and a separate explicit owner approval of the cleanup/deletion.
- **Consequences:** The app cannot be run or built until Phase 04 resolves this. No claim is made that any dependency is installed.

## D-009 — Initialize Git during Phase 04, not Phase 00
- **Status:** Accepted (owner instruction, 2026-11-14)
- **Context:** The workspace is not a Git repository. The owner chose to defer initialization until the project state is inspected in Phase 04.
- **Decision:** Add Git initialization to Phase 04 tasks, performed only after inspection and within the approved phase. Commits, remotes, and pushes still require separate explicit approval.
- **Consequences:** No version history exists until Phase 04; documentation and checksums are the change record for Phase 00.

## D-010 — Accept Phase 00 with documented deviations
- **Status:** Accepted (owner decision, 2026-11-15)
- **Context:** The final acceptance checklist showed every Phase 00 criterion passing except A2 ("no unrelated files modified"). A2 was met inside the project but not outside it, because of two agent-caused side effects on 2026-11-14: B1 (16 global npm cache metadata entries added) and B4 (4 CodeBilim npm logs permanently deleted).
- **Decision:** Phase 00 is ACCEPTED WITH DOCUMENTED DEVIATIONS. A2 is recorded as PARTIAL. B1 and B4 remain documented as accepted historical deviations; they are not resolved, hidden, or removed.
- **Consequences:** Historical records are preserved, including D-007 and the earlier "accepted" and "NOT ACCEPTED" entries. Phases 01–03 remain DONE under Option A, and their deliverables are unchanged. Phase 04 is next on the roadmap but requires a separate explicit `APPROVE PHASE 04`; this acceptance does not authorize it.
