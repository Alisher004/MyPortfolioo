# Changelog

Meaningful project-control and product changes, in chronological order (oldest first; new entries are appended at the end).

## 2026-11-14 — Phase 00 documentation established
- Added persistent project instructions, roadmap, status tracker, decision log, content evidence inventory, and changelog.
- Recorded initial empty workspace/tooling discovery and mandatory visual specification.
- No application implementation or dependencies added.

## 2026-11-14 — Phase 01 product strategy documented
- Added audience, positioning, sitemap, content hierarchy, project prioritization, scope, and qualitative success criteria.
- Added content inventory and factual gaps; kept CodeBilim context unverified pending evidence.
- No application implementation or dependencies added.

## 2026-11-14 — Phase 02 visual direction documented
- Added the dark editorial art direction, layout principles, device-specific composition, motion guidance, and project image policy.
- Recorded that no separate visual inspiration screenshots were available; no reference analysis was invented.
- No application implementation or dependencies added.

## 2026-11-14 — Phase 03 design system documented
- Added semantic color, typography, spacing, responsive grid, surface, component, accessibility, and motion specifications.
- Included calculated contrast ratios for supplied text/accent colors on supplied dark surfaces, with implementation-time verification caveat.
- Added implementation handoff checklist; no application implementation or dependencies added.


## 2026-11-14 — Phase 04 foundation drafted; install blocked
- Added a minimal Next.js App Router / React / TypeScript app shell, strict TypeScript configuration, base CSS tokens, ESLint configuration, package manifest, and ignore rules.
- Selected Next.js 16 / React 19 / TypeScript based on current official framework documentation; omitted Tailwind and animation libraries.
- npm registry access stalled; offline install confirmed package metadata is not cached. No dependencies or lockfile were produced, and build/type/lint checks could not run.
- Phase remains blocked; no Phase 05 design implementation started.

## 2026-11-14 — Phase 00 governance update (master instruction, Option A)
- Added `CLAUDE.md` as the primary instruction file from the owner's master instruction; added a pointer in `AGENTS.md`.
- Recorded D-007 (governance), D-008 (partial `node_modules/` left untouched until Phase 04), D-009 (Git initialization deferred to Phase 04); marked D-003 superseded by D-006 and corrected the stale `DECISIONS.md` intro.
- Added the Phase 04 cleanup/install and Git-initialization tasks and the phase-completion definition to `PROJECT_PLAN.md`; roadmap phases and acceptance criteria otherwise unchanged.
- Updated `CONTENT_FACTS.md` with re-inspected tooling and workspace facts and the unconfirmed-pronoun finding; corrected this file's ordering note.
- Compliance review of Phases 00–03 documentation recorded in `PROJECT_STATUS.md`.
- No application source, configuration, or dependency changes; no Git initialization, deployment, or push.

## 2026-11-14 — Phase 00 correction round (owner accepted section 1 and items 5a–g)
- Replaced 6 unconfirmed "he/his/him" references with the name "Alisher" in `PRODUCT_BRIEF.md` (5) and `CONTENT_INVENTORY.md` (1).
- `PROJECT_STATUS.md`: corrected the Markdown document count (11, or 12 with `CLAUDE.md`; an earlier report incorrectly said 14); updated registry/dependency status; recorded read-only `node_modules/` and registry findings and the npm log incident below.
- `DECISIONS.md`: D-006 status and dated registry update; D-008 evidence of an interrupted install and the requirement for separate cleanup approval.
- `PROJECT_PLAN.md`: verification wording aligned with `CLAUDE.md`.
- Correction to the "Phase 04 foundation drafted; install blocked" entry above, which is kept as a historical record: a partial, non-functional `node_modules/` does exist (D-008).
- **Incident:** During read-only investigation, the agent's `npm config get` commands triggered npm log rotation (`logs-max: 10`), which permanently deleted 4 log files from `~/.npm/_logs/` belonging to the separate Codebilim project (2026-11-14 13:04:42Z, 13:04:43Z, 13:05:51Z, 13:05:52Z UTC). They were not recovered. No ALISHER.DEV files were affected. Later npm commands used a scratchpad `--logs-dir`.
- No changes to application source, configuration, or `node_modules/`; no Git, dependency installation, or deployment.
- 2026-11-14 (owner-approved): removed the stale pronoun line from `CONTENT_FACTS.md` "Missing owner facts" (it claimed docs still used "he/his/him"); no other content changed.

## 2026-11-14 — Phase 00 accepted; post-acceptance safety update
- Owner accepted Phase 00. Phase 04 not started.
- Documented the npm log incident's root cause in `PROJECT_STATUS.md`. On every run, the npm CLI writes a log and rotates `~/.npm/_logs/` to `logs-max` (default 10). The agent's 4 `npm config get` runs therefore deleted 4 older Codebilim logs. Those logs remain not recovered.
- `CLAUDE.md` §6 expanded with three subsections:
  - §6.1: separate, target-specific approval for deleting, cleaning, or overwriting files and for any write outside the project.
  - §6.2: separate approval for `git init`, each commit, remote changes, each push, and destructive Git commands.
  - §6.3: read-only inspection must have no side effects; npm/npx always use `--logs-dir` away from `~/.npm/_logs/`; side effects reported immediately and never described as restored without verification.
- No code, configuration, `node_modules/`, Git, dependency, or deployment changes.

## 2026-11-15 — Instruction-file consistency update (R1–R5)
- `CLAUDE.md`: changelog described as chronological (R1); scratch-directory exception in §6.1 (R2); npm/npx rule requires `--logs-dir` and `--update-notifier=false`, read-only network commands use a scratch `--cache`, `--logs-max=0` forbidden without an isolated `--logs-dir` (R3); session start now includes reading `AGENTS.md` (R4).
- `AGENTS.md`: Git/deploy and delete/overwrite rules aligned with `CLAUDE.md` §6.1–§6.2 (R5).
- npm rule verified by controlled scratch-only tests. A first attempt passed flags as one argument and was rerun correctly; no global npm logs or project files were changed by the tests. Details in `PROJECT_STATUS.md`.
- Remaining wording gaps W1–W3 recorded in `PROJECT_STATUS.md`, not changed. Phase 00 status unchanged; no Git, install, or deployment.

## 2026-11-15 — R6: documentation consistency and npm argument safety
- `CLAUDE.md` §2 and §6, and `AGENTS.md`: the agent session scratch directory is named as the sole exception to "work only inside the project", defined once in `CLAUDE.md` §6.1 (W1).
- `AGENTS.md`: npm/npx commands require reading `CLAUDE.md` §6.3 first; the rules are not duplicated (W2).
- `CLAUDE.md` §6.3: npm flags must be separate shell arguments; warning against expanding several flags from one ordinary string variable; direct-argument and array examples, with the array form verified only in Bash 3.2.57 and zsh 5.9 (W3).
- npm safety test rerun with correctly separated arguments; no global npm logs, notifier file, npmrc files, or project files changed by the agent. Concurrent `~/.npm/_cacache` writes were traced to the separate Codebilim project. Details in `PROJECT_STATUS.md`.
- Phase 00 status unchanged; no Git, install, or deployment.

## 2026-11-15 — Phase 00 final audit remediation (B1–B4)
- B1: Documented previously unrecorded global npm cache writes. On 2026-11-14 the agent ran `npm view` with `--logs-dir` but without an explicit `--cache`. Between 13:09:04Z and 13:09:23Z this added 16 package-metadata index entries to `~/.npm/_cacache`, two per package: `next`, `react`, `react-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint-config-next`, `typescript`. These were additions, not deletions. The older `eslint` entries could not be verified. No claim is made that the entire global cache was unchanged.
- B2: `PROJECT_STATUS.md` `Last updated` set to 2026-11-15.
- B3: Phase 00 status corrected to NOT ACCEPTED pending explicit owner acceptance. The 2026-11-14 entry "Phase 00 accepted; post-acceptance safety update" above and `DECISIONS.md` D-007 ("re-closed") are preserved as historical records and superseded; `DECISIONS.md` was not edited.
- B4: The 4 permanently deleted CodeBilim npm logs are recorded as an explicitly accepted historical deviation (owner instruction, 2026-11-15), not as a passed criterion.
- `CLAUDE.md` §6.3: argument-splitting safety broadened from npm to all shell commands. `AGENTS.md` pointer to §6.3 extended to all shell commands.
- No global npm cache modification, cleanup, or rollback; no code, configuration, `node_modules/`, Git, install, or deployment changes. Phase 01 not started.

## 2026-11-15 — Phase 00 final consistency review
- `DECISIONS.md` D-007: added a dated status update superseding its Phase 00 acceptance/"re-closed" wording; original text preserved. Current status: Phase 00 NOT ACCEPTED pending explicit owner acceptance.
- `PROJECT_STATUS.md`: recorded the review, the approval-record check (only `APPROVE PHASE 00` on record), and confirmation that no Phase 01 work was performed.
- `AGENTS.md` and `CLAUDE.md` unchanged; they hold no phase status. No code, npm, global cache, log, or out-of-project changes.

## 2026-11-15 — Phase 00 accepted with documented deviations
- Owner accepted Phase 00 with criterion A2 recorded as PARTIAL. Status: ACCEPTED WITH DOCUMENTED DEVIATIONS (`DECISIONS.md` D-010).
- B1 (global npm cache metadata additions) and B4 (4 CodeBilim npm logs permanently deleted) remain documented as accepted historical deviations. Historical records are unchanged.
- `PROJECT_STATUS.md` header, progress line, and Phase 00 row updated, with an acceptance section added. D-007 has a dated pointer to D-010.
- Phase 01–03 deliverables unchanged. Phase 04 not started; it requires a separate `APPROVE PHASE 04`.
