# Project Status

- **Project:** ALISHER.DEV
- **Workspace:** `/Users/macintosh/Desktop/ALISHER.DEV`
- **Governing instructions:** `CLAUDE.md` (D-007)
- **Current phase:** 04 — Application Foundation: **IN PROGRESS** (approved with `APPROVE PHASE 04` on 2026-11-15, 16:02 Asia/Bishkek). **Not complete.** Remaining: S20b-dev in the project (not run), G11 (commit), S24 (completion report). See "Phase 04 — execution log" below.
- **Previous header (kept as history, superseded 2026-11-18):** "Current phase: 00 … ACCEPTED WITH DOCUMENTED DEVIATIONS … Phase 04 is next on the roadmap and requires a separate `APPROVE PHASE 04`" and "Next phase on the roadmap: 04 — Application Foundation: BLOCKED … Resumes only on `APPROVE PHASE 04`." Phase 00 remains ACCEPTED WITH DOCUMENTED DEVIATIONS (2026-11-15).
- **Progress:** Phases 01–03 treated as completed work under Option A; Phase 00 accepted with documented deviations (2026-11-15); Phase 04 in progress; no overall percentage claimed.
- **Last updated:** 2026-11-18 (Asia/Bishkek)

## Discovery
- Workspace was empty at initial inspection.
- Node.js `v24.13.0`, npm `11.6.2`, Git `2.50.1 (Apple Git-155)` available.
- pnpm, Yarn, and Bun unavailable.
- Workspace is not currently a Git repository.
- No application files, screenshots, project repository checkout, or personal-content evidence were present.

## Session re-inspection — 2026-11-14 (Phase 00 governance update)
- Workspace is **not** empty: 11 Markdown docs before this update (12 with `CLAUDE.md`), draft app shell in `src/app/` (3 files), and config files (`package.json`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `.gitignore`, `.env.example`).
- `CLAUDE.md` was missing; created in this update.
- `node_modules/` exists but is a partial, non-functional install that earlier docs did not record: 278 top-level entries, 1,277 files, ~8.3 MB, created 19:00 (after the last doc update at 17:15). `next`, `react`, `react-dom`, `typescript`, `eslint`, `eslint-config-next`, `@types/react`, `@types/node` are empty directories. No `package-lock.json`, no `.next/`. Left untouched (D-008).
- Not a Git repository (initialization deferred to Phase 04, D-009). `gh` and Vercel CLI not installed. Homebrew 7.0.4 and Python 3.14.3 available.

## Phase 00–03 compliance review against the master instruction
| Check | Result |
|---|---|
| Exact palette (8 values) in plan, agents, visual direction, design system | Consistent: verified by text search (see Phase 00 governance report) |
| Font roles Manrope / Inter / JetBrains Mono | Consistent in `AGENTS.md`, `PROJECT_PLAN.md`, `DECISIONS.md`, `VISUAL_DIRECTION.md`, `DESIGN_SYSTEM.md` |
| `DESIGN_SYSTEM.md` contrast ratios | Recomputed with WCAG relative-luminance formula; all 12 documented values match |
| Approval command format `APPROVE PHASE NN`; praise ≠ approval | Present in `PROJECT_PLAN.md` and `AGENTS.md`; now also `CLAUDE.md` |
| No requirement for unrelated inspiration screenshots | Compliant: `VISUAL_DIRECTION.md` records their absence honestly |
| No invented features/metrics/screenshots | Compliant: CodeBilim kept unverified; gaps recorded |
| Required docs: CLAUDE.md, PROJECT_PLAN, PROJECT_STATUS, DECISIONS, CONTENT_FACTS, CHANGELOG | `CLAUDE.md` was missing; now created. Others present |
| Phase-completion definition (5 conditions) | Was implicit; now explicit in `CLAUDE.md` and `PROJECT_PLAN.md` |
| Roles list from master instruction | Was absent; now in `CLAUDE.md` |

**Findings corrected in this update:** stale `DECISIONS.md` intro and D-003 still "Pending" (now superseded by D-006); `CHANGELOG.md` header claimed newest-first order while entries were oldest-first (header corrected); missing `CLAUDE.md`.

**Unconfirmed pronouns:** `PRODUCT_BRIEF.md` and `CONTENT_INVENTORY.md` referred to the owner as "he/his/him", which the owner never stated. Resolved in the correction round below: 6 lines now use the name "Alisher" (owner-approved).

## Phase 00 correction round — 2026-11-14 (owner accepted section 1 and items 5a–g)
### Read-only investigation results
- **`node_modules/` cause (evidence-based, origin unconfirmed):** 262 package directories, 222 empty and 40 populated; all file timestamps 19:00:06–19:00:22; no `node_modules/.package-lock.json` (npm writes it only after a successful install); 1 zero-byte file; populated packages (e.g. `@typescript-eslint/*@8.72.2`) belong to this `package.json`'s dependency tree. Conclusion: an `npm install` for this project started at 19:00:06 and was interrupted after ~16 s. The command, error, and who ran it cannot be confirmed: no npm log for it was retained. Left untouched (D-008).
  - **Correction 2026-11-18 (G10):** the counts "262 package directories, 222 empty and 40 populated" are wrong and are kept above as history. The counting loop skipped all scoped packages. The G-A0 re-inventory (2026-11-15) of the same, unchanged `node_modules/` counted **328 package directories** (262 unscoped + 66 scoped in 16 scopes): **46 with files** (44 with a `package.json`), **11 with only empty subfolders**, and **271 completely empty**. See the D-008 correction in `DECISIONS.md`.
- **Registry:** `curl https://registry.npmjs.org/` → HTTP 200; `npm view` works; registry `https://registry.npmjs.org/`, no proxy, no `.npmrc`, offline mode off.
- **Version ranges:** all resolve: `next` ^16.3.0 → 16.4.6; `react`/`react-dom` ^19.3.0 → 19.3.1; `eslint-config-next` ^16.3.0 → 16.4.6; `@types/react`/`@types/react-dom` ^19.0.0 → 19.3.0; `eslint` ^9.0.0 → 9.39.5 (latest 10.15.0); `typescript` ^5.9.0 → 5.9.3 (latest 7.0.2); `@types/node` ^24.0.0 → 24.19.2 (latest 26.6.6). Next 16 requires Node ≥ 20.9.0 (v24.13.0 present); `eslint-config-next@16.4.6` peers `eslint >=9.0.0`, `typescript >=3.3.1`, both satisfied.

### Incident: npm log rotation deleted 4 log files outside the project
- During the read-only investigation the agent ran `npm config get registry|proxy|https-proxy|offline` (2026-11-14 ~19:08, Asia/Bishkek). Each npm run applies npm's log rotation (`logs-max: 10`) to `~/.npm/_logs/`, and these runs **permanently deleted the 4 oldest log files** there. They belonged to the separate Codebilim project, timestamped 2026-11-14 13:04:42Z, 13:04:43Z, 13:05:51Z, and 13:05:52Z (UTC). Before deletion, the agent did not read them.
- The deleted logs were **not recovered** and cannot be restored by the agent. No ALISHER.DEV project files were affected.
- Mitigation: all later npm commands used `--logs-dir` pointing to the session scratchpad; `~/.npm/_logs` file count stayed at 12 afterwards. Future npm commands in this project should pass a project- or scratchpad-local `--logs-dir` to avoid rotating the user's global logs.
- The agent's earlier Phase 00 report also stated "14 documents"; the correct count was 11 (12 with `CLAUDE.md`). Corrected above.

### Correction checklist
- [x] Section 1: replace 6 unconfirmed pronoun references with "Alisher" in `PRODUCT_BRIEF.md` (5) and `CONTENT_INVENTORY.md` (1)
- [x] 5a: correct Markdown document count
- [x] 5b: correct blocker text on dependencies/registry
- [x] 5c: update registry status in the header and the Phase 04 row
- [x] 5d: D-006 status and dated note
- [x] 5e: D-008 evidence
- [x] 5f: `PROJECT_PLAN.md` verification wording aligned with `CLAUDE.md`
- [x] 5g: `CHANGELOG.md` historical entry kept; correction entry added
- [x] npm log incident recorded here and in `CHANGELOG.md`
- [x] Post-edit consistency check (results in the owner's final Phase 00 report)

## Post-acceptance safety update — 2026-11-14 (owner request before any Phase 04 approval)
### Root cause of the npm log incident
- On **every** run, including read-only ones such as `npm config get`, the npm CLI writes a debug log to its log directory (default `~/.npm/_logs/`). It then deletes the oldest files so that at most `logs-max` remain. The default `logs-max` is 10; confirmed by `npm config get logs-max` → `10`.
- The agent's 4 `npm config get` runs each created one log and each recorded `logfile start cleaning logs, removing 1 files`. Together they deleted 4 older logs belonging to the separate Codebilim project.
- The agent assumed `npm config get` had no side effects and did not redirect npm's logs. It also did not check whether the command writes outside the project.
- **Context, not mitigation:** other npm activity on this machine (Codebilim project) keeps rotating the same folder. By 19:21 the agent's own 4 logs from 19:08 had also been rotated out. The deleted Codebilim logs remain **not recovered**.

### Rules added to `CLAUDE.md`
- §6.1: separate, target-specific approval for deleting, cleaning, or overwriting files, and for any write outside the project. A phase approval does not grant it.
- §6.2: `git init`, each commit, remote changes, each push, and destructive Git commands are each separately approved.
- §6.3: read-only inspection must have no side effects anywhere. npm/npx always run with `--logs-dir` pointed away from `~/.npm/_logs/`. Side effects are reported immediately and never described as restored without verification.

### Checklist
- [x] Root cause documented with evidence
- [x] `CLAUDE.md` safety sections 6.1–6.3 added (other sections unchanged)
- [x] `PROJECT_STATUS.md` and `CHANGELOG.md` updated
- [x] No code, configuration, `node_modules/`, Git, dependency, or deployment changes

## Instruction-file consistency update (R1–R5) — 2026-11-15
Owner approved R1–R5 only. Phase 00 status unchanged; Phase 01 and Phase 04 not started; no Git, install, or deployment.

### Changes
| Ref | File | Change |
|---|---|---|
| R1 | `CLAUDE.md` §7 | `CHANGELOG.md` described as chronological (oldest first); previously "newest first", which contradicted `CHANGELOG.md` |
| R2 | `CLAUDE.md` §6.1 | Explicit exception: agent session scratch directory may hold temporary files and redirected tool logs/caches |
| R3 | `CLAUDE.md` §6.3 | npm/npx must pass `--logs-dir=…` and `--update-notifier=false`; read-only network commands also pass `--cache=<scratch>`; `--logs-max=0` forbidden without an isolated `--logs-dir` |
| R4 | `CLAUDE.md` §1 | New step 5: read `AGENTS.md` (Claude Code auto-loads `CLAUDE.md` only) |
| R5 | `AGENTS.md` (Accuracy and safety) | Git/deploy rule now covers `git init`, commits, remotes, and pushes, each separately approved; deletion/cleaning/overwriting needs separate target-specific approval; cross-references `CLAUDE.md` §6.1/§6.2 |

### npm rule verification (evidence)
- Official syntax (npm 11.6.2 bundled `docs/content/using-npm/config.md`): `logs-dir` is a Path, defaulting to `_logs` inside the cache. `--foo bar` and `--foo=bar` both set config `foo`. Source: `lib/npm.js:412-413` resolves one log directory for all commands; `lib/utils/log-file.js` limits cleanup to that directory; `completion` writes no log.
- Test 1 (6 commands, scratch-only): `--logs-dir=`, `--logs-dir <path>`, and `npm_config_logs_dir` all redirected `npm config get` logs. `npm --version` wrote no log. `--logs-max=3` rotation stayed inside the scratch folder. `npm view` with `--cache=<scratch>` wrote its cache there. `~/.npm` had 0 files newer than the test marker; the project had 0.
- Test 2 (rule exactly as written): the first attempt was flawed. Flags were held in one unquoted zsh variable and reached npm as a single argument, so `--update-notifier=false` did not apply and an `npm notice` appeared. Its 3 logs went to a scratch folder named `logs --update-notifier=false`. The notifier wrote `_update-notifier-last-checked` into the scratch `--cache` folder, not `~/.npm`. The 11 new global logs during that window were all created by concurrent Codebilim processes; 0 referenced this project or the test.
- Rerun with flags passed as separate arguments (bash array): `update-notifier` = `false`; no npm notice; 3 logs in the scratch folder; 0 global logs created by the test; 0 files outside `~/.npm/_logs` changed; `~/.npm/_update-notifier-last-checked` unchanged (2026-11-12 21:54:41); 0 project files changed.
- Refinement of earlier wording: `PROJECT_STATUS.md` (root-cause section) and `CHANGELOG.md` (2026-11-14 safety entry) say npm logs "on every run". More precisely, it logs on each logging run; `npm --version` and `completion` write no log. Those historical lines were left unchanged.

### AGENTS.md ↔ CLAUDE.md audit after R1–R5
- Resolved: C1 (changelog order), C2 (scratch exception, inside `CLAUDE.md`), C3 (delete/overwrite approval), C4 (Git operations). Precedence statement present in both files; `CLAUDE.md` now instructs reading `AGENTS.md`.
- Remaining wording gaps (not changed; outside R1–R5):
  - W1: `AGENTS.md` ("Keep changes inside this project root") and `CLAUDE.md` §2/§6 ("Work only inside…") do not mention the scratch exception stated in §6.1. They are stricter, not looser.
  - W2: `AGENTS.md` has no npm rule; agents reading only `AGENTS.md` rely on its pointer to `CLAUDE.md`.
  - W3: §6.3 does not warn that npm flags must be passed as separate shell arguments; Test 2 showed this failure mode.

### Checklist
- [x] R1–R5 applied to `CLAUDE.md` and `AGENTS.md` only
- [x] Cross-document impact checked before editing (only historical wording affected; reported, not edited)
- [x] npm rule verified by controlled test, including the flawed attempt and corrected rerun
- [x] Post-edit audit and checksum comparison

## R6 — Documentation consistency and npm argument safety — 2026-11-15
Resolves W1–W3 from the R1–R5 audit. Phase 00 status unchanged; no new phase started; no Git, install, or deployment.

### Changes
| Ref | File | Change |
|---|---|---|
| R6.1 (W1) | `CLAUDE.md` §2, §6; `AGENTS.md` | "Work only inside…" / "Keep changes inside…" now name the agent session scratch directory as the sole exception and point to `CLAUDE.md` §6.1, the single definition. No restriction removed. |
| R6.2 (W2) | `AGENTS.md` | New rule: before any npm/npx command, read and follow `CLAUDE.md` §6.3, where npm rules are defined only. Not duplicated. |
| R6.3 (W3) | `CLAUDE.md` §6.3 | Pass each npm flag as its own argument; never expand several flags from one ordinary string variable. Safe forms: direct arguments or an array. Array form verified only in Bash 3.2.57 and zsh 5.9 on this machine; not claimed portable. |

### Verification
- Shell behaviour (no npm): an unquoted string variable `F="--a=1 --b=2"` reaches the command as **1** argument in zsh 5.9 and 2 in Bash 3.2.57 (Bash also glob-expands the pieces). Arrays `"${F[@]}"` give 2 separate arguments in both shells.
- npm test (scratch-only): zsh direct arguments → `update-notifier` = `false`, 2 logs in the scratch folder. Bash array → `false`, `npm view next version` = 16.4.6 with scratch `--cache`, 2 logs in the scratch folder. No mis-named scratch directories, no `npm notice`. 0 of 2 new global logs were created by the test (both from concurrent Codebilim commands). `~/.npm/_update-notifier-last-checked` unchanged (2026-11-12 21:54:41). npmrc presence fingerprint unchanged. 0 project files changed.
- `~/.npm/_cacache` received 70 file writes (33 index entries) during the test window. Attribution: concurrent Codebilim `npm install eslint@10.15.0` (12:18:37) and `npm audit` (12:18:47) matched the 12:18:38–12:18:49 write times. All 33 index keys are Codebilim dependencies; 0 are the `next` packument requested by the test, which was written only to the scratch cache.
- Agent process note: one of the agent's own read-only analysis commands also hit the zsh non-splitting behaviour (`for f in $L`), producing an invalid count. It was discarded and redone with `find -exec`; the corrected result is the one recorded above.

### Checklist
- [x] W1, W2, W3 resolved in `CLAUDE.md` and `AGENTS.md`
- [x] npm safety test rerun with correctly separated arguments
- [x] Global npm state, project files, and dependencies verified unchanged by the agent
- [x] Checksums compared; historical records preserved

## Phase 00 final audit remediation — 2026-11-15
The read-only final audit (2026-11-15) returned NOT READY with blockers B1–B4. This section resolves B1–B3 and records B4. Earlier sections are kept unchanged as historical records.

### B1 — Global npm cache writes by the agent on 2026-11-14 (previously undocumented)
- On 2026-11-14, the agent ran `npm view` commands for version checks with `--logs-dir` but **without** an explicit `--cache` argument. npm therefore used the default global cache `~/.npm/_cacache`.
- Between **13:09:04Z and 13:09:23Z**, **16 package-metadata index entries** were added, **two per package**, for: `next`, `react`, `react-dom`, `@types/node`, `@types/react`, `@types/react-dom`, `eslint-config-next`, `typescript`.
- These were metadata **additions**, not deletions.
- The `eslint` cache index currently shows no entries from that window. Its older entries **could not be verified**.
- No claim is made that the entire global npm cache was unchanged. The cache was not modified, cleaned, or rolled back as part of this remediation.

### B2 — Date
- `Last updated` set to 2026-11-15.

### B3 — Phase 00 status correction
- Phase 00 is **NOT ACCEPTED** and remains open until the owner explicitly accepts it.
- History: on 2026-11-14 this file recorded Phase 00 as "DONE, accepted by owner", and `CHANGELOG.md` has an entry titled "Phase 00 accepted". On 2026-11-15 the owner stated Phase 00 is not yet closed. Those earlier records are preserved as written and are **superseded** by this section; they are not current status.
- `DECISIONS.md` D-007 ("Phase 00 is re-closed as a governance update") is likewise superseded. That file was not edited in this remediation; the owner may decide whether to annotate it.

### B4 — Recorded deviation (not a passed criterion)
- Acceptance criterion "no unrelated files modified" is **not fully met outside the project**. On 2026-11-14 the agent's `npm config get` runs caused npm log rotation that permanently deleted 4 CodeBilim npm logs (13:04:42Z, 13:04:43Z, 13:05:51Z, 13:05:52Z UTC). They cannot be restored.
- Status: **explicitly accepted historical deviation** (owner instruction, 2026-11-15, "Phase 00 — Final audit remediation"). This does not mean the criterion passed; criterion 2b remains not fully met. Accepting the deviation does not by itself accept Phase 00.

### Additional improvement — shell argument safety beyond npm
- `CLAUDE.md` §6.3 now applies the separate-argument rule to all shell commands where splitting matters. This covers flag lists, file lists, and loops over variables, and lists the safe patterns used in this session.
- `AGENTS.md` now points agents to §6.3 before npm/npx **and other shell commands**.
- Reason: during R6 the agent's own read-only analysis loop (`for f in $L` under zsh) produced an invalid result for the same reason.

### Checklist
- [x] B1 documented in `PROJECT_STATUS.md` and `CHANGELOG.md`
- [x] B2 `Last updated` corrected
- [x] B3 status corrected; historical records preserved; D-007 supersession noted without editing `DECISIONS.md`
- [x] B4 recorded as an explicitly accepted historical deviation (criterion 2b not claimed as passed)
- [x] Shell argument rule broadened in `CLAUDE.md`; `AGENTS.md` pointer updated
- [x] No global npm cache modification, cleanup, or rollback performed

## Phase 00 final consistency review — 2026-11-15
- `DECISIONS.md` D-007: added a dated "Status update 2026-11-15". It supersedes the Phase 00 parts of "Phases 00–03 are accepted" and "Phase 00 is re-closed", which remain as historical text. This supersedes the note above that `DECISIONS.md` was not edited.
- Current Phase 00 status is stated as NOT ACCEPTED in `PROJECT_STATUS.md` (header and phase table), `DECISIONS.md` (D-007 update), and `CHANGELOG.md` (remediation and review entries). `AGENTS.md` and `CLAUDE.md` contain no phase status; `AGENTS.md` defers to `PROJECT_PLAN.md` and `PROJECT_STATUS.md`. They were left unchanged to avoid a second status source.
- Approval records: `APPROVE PHASE 00` (2026-11-14, Option A) is the only exact approval command given in this session's records. The Phase 01–03 "DONE" rows come from a prior session and are treated as completed work under Option A. No `APPROVE PHASE 01`, `02`, `03`, or `04` command is recorded in any document.
- No Phase 01 work in this phase. `PRODUCT_BRIEF.md` and `CONTENT_INVENTORY.md` were last modified 2026-11-14 19:12:47 for the owner-approved pronoun correction (a Phase 00 correction); `CONTENT_GAPS.md` was last modified 2026-11-14 16:45:57 (prior session).

## Phase 00 acceptance — 2026-11-15
- **Owner decision:** "I accept Phase 00 with A2 recorded as PARTIAL." Status: **ACCEPTED WITH DOCUMENTED DEVIATIONS**.
- Criteria: A1 PASS; A2 **PARTIAL** (met inside the project; not met outside it because of B4 and B1); A3 PASS; A4 PASS.
- Accepted historical deviations, kept as documented above and not resolved:
  - **B1:** 16 global npm cache metadata entries were added on 2026-11-14, 13:09:04Z–13:09:23Z. No claim is made that the whole cache was unchanged.
  - **B4:** 4 CodeBilim npm logs were permanently deleted on 2026-11-14 and were not recovered.
- Earlier NOT ACCEPTED statements in this file, `DECISIONS.md`, and `CHANGELOG.md` are preserved as history and superseded by this entry (see D-010).
- Phase 01–03 deliverables unchanged; those phases remain DONE under Option A. Phase 04 not started; it requires a separate `APPROVE PHASE 04`. Acceptance of Phase 00 does not authorize Phase 04.

## Phase 04 — execution log (recorded 2026-11-18, G10)
Owner command: `APPROVE PHASE 04`, 2026-11-15 16:02 (Asia/Bishkek), for Phase 04 plan v6. Every gate (G…) was approved separately, and each one stopped for review. All times are Asia/Bishkek.

**Evidence source and limits.** All agent scratch files were in `/private/tmp/…/scratchpad`. They were deleted when macOS restarted on 2026-11-18, at about 16:43. The lost files are the gate scripts and runners, the network guards, the unit-suite evidence, the clones, the scratchpad lockfiles and caches, and all dry-run and run evidence directories. The results below come from the agent's reports in the session transcript. The original evidence files **can no longer be re-checked**. Hashes of files that are still in the project, in Git, or in the G1 backup archive can be checked again.

### Preparation (2026-11-15, no project writes)
| Step | Result |
|---|---|
| G-A0 `node_modules/` inventory | Corrected the D-008 counts: 328 / 46 / 11 / 271 (see D-008 correction) |
| G-A1 lockfile resolution (scratchpad) | 397 packages (398 entries with the root), `next` 16.4.6, `react`/`react-dom` 19.3.1, `typescript` 5.9.3, `eslint` 9.39.5; 0 `hasInstallScript` |
| G-A2 package inspection (8 packages) | Integrity MATCH; no lifecycle scripts. Runtime fallbacks found: `unrs-resolver` → network `npm install`; `sharp` → silent WASM fallback |
| G-A3 (C3) Next SWC code reading | Fallback chain: native → download native → WASM → lockfile patch. The native download cannot be disabled by an environment variable |
| S4 comparison (46 packages) | 41 exact matches; 5 had one truncated file each, including 2 native binaries → REPLACE |
| G-A1b / fresh resolution | An incremental update added `peer: true` to `eslint-plugin-import`; a fresh resolution did not → fresh lockfile chosen |
| G-C glyph check | Inter covers all 72 checked letters; Manrope and JetBrains Mono lack Ң ң (D-012) |
| G-B / G-B-run (scratchpad build) | First run failed with npm `ETIMEDOUT`; the retry passed. The `next/font` generated class does not point to the font → D-012 |
| G5-prep | Fresh lockfile for the final manifest: `ce1c7473…`, manifest `8755e4dd…` |

### Project gates (2026-11-15)
| Gate | Result | Key evidence |
|---|---|---|
| G1 backup | PASS | `~/Desktop/ALISHER.DEV-backups/2026-11-15-pre-phase04.tar.gz`, 39,809 B, SHA-256 `d1527ee290f8897a309d475f5d77b71577dbe5e8d0074e3d590ee10f52156112`, 21/21 files verified, no `node_modules` |
| G1b `node_modules` archive | SKIPPED (owner) | The partial `node_modules/` is not recoverable |
| G2 `git init -b main` | PASS | No identity, remote or index at creation |
| G2-ID local identity | PASS (with an agent post-check false FAIL) | `.git/config` +3 lines; owner-approved repository identity (D-015); global config unchanged |
| G3 `.gitignore` | PASS (with an agent post-check false FAIL) | +4 lines; SHA-256 `e3c76a5e…` |
| G4 baseline commit | PASS (with an agent post-check false FAIL) | `38f5838e6a966ca2fd40b0bdeab8759441bb9831`, 21 files, 19:05:57 +0600, `git fsck` clean |
| G5 manifest + lockfile | PASS (the dry-run had one agent post-check false FAIL) | `package.json` `8755e4dd…` (+7/−1), `package-lock.json` `ce1c7473…` (213,088 B) |
| G6 `npm ci --ignore-scripts` | PASS | 350 packages; `node_modules` `9b92a4a9 035cc0bc` (21,379 files, 451 MB); file-by-file match with the scratchpad reference; 14/14 global categories unchanged |
| G6-R native rebuild | NOT NEEDED | — |
| S17 native smoke tests | PASS | SWC `transform` NATIVE-OK (`isWasm=false`); sharp 0.35.5 / libvips 8.18.7 resize + PNG/WebP NATIVE-OK; unrs resolver NATIVE-OK; 0 guard events |
| G7 commit | PASS | `d254129f1eff9a1a45a6eff723a96964cbd99acf` (`package.json`, `package-lock.json`); tree equal to the clone dry-run |
| G8 fonts in the app | PASS (not committed) | `src/app/fonts.ts` `54cc1946…` (new), `src/app/layout.tsx` `d027fa98…`, `src/app/globals.css` `a87010d7…` |
| G5b | MERGED into G5 | — |

### G9 / S20 — type check, lint, build (2026-11-15 to 2026-11-16)
- **Self-tests.** The agent's global-snapshot helper self-test first returned 37 PASS / 1 FAIL, a defect in one test case. After the fix it passed 42/42. The scratchpad JS network guard (`netguard-net.js`) passed its own self-test (33/33) in every run.
- **Clone dry-runs before the project run:**
  - run 1 stopped: Next tried the npm advisories fetch during `next build` (AI-agent detection), and the guard blocked it. Fix: unset the agent detection variables for `next build` only; `next.config.ts` was unchanged.
  - run 2 stopped: the agent's CSS analyser had 4 false FAILs.
  - run 3 passed.
- **Project run (2026-11-16, about 02:00): PASS, exit 0.**
  - `tsc --noEmit` exit 0, ESLint exit 0 with 0 warnings, `next build` exit 0. Routes: `/` and `/_not-found`.
  - Native SWC was used; 0 WASM modules were loaded; build guard log 0 bytes.
  - CSS/font analysis 23/23: 12 `@font-face`, 2 preloads, no fallback faces.
  - 7 snapshots; 14/14 global categories unchanged.
- **Scope gap (agent error):** plan v6 S20 also required `next start` and `next dev`. The agent dropped them from G9 without explicit owner approval. They were reopened as S20b, and G9 counts as PASS only for its approved 10 steps.

### S21 — side-effect audit (2026-11-16): PASS with one assumption
- Global npm logs: the 11 new logs all belong to the separate CodeBilim project.
- Update notifier, pip cache and Next telemetry: unchanged.
- npm `_cacache`: 2 index and 3 content entries for `types-registry`, attributed to VS Code automatic type acquisition. This is an assumption **[A]**, not proven.

### S20b-start — `next start` (2026-11-16 to 2026-11-17): PASS
1. **Dry-run 1 (clone), 2026-11-16: STOP, exit 3.** The guard blocked the `dns.lookup("127.0.0.1")` that `listen()` makes for `-H 127.0.0.1`.
2. **Guard Rev 8.3 (`netguard-start.js`).**
   - It guards 99 API entries over 15 targets. Only the `127.0.0.1` lookup form is forwarded.
   - Every guarded call throws; there is no "blocked" field in the log (L-2).
   - Each process writes an exit report: `guardState`, `guardedApis`, `guardedLabels`, `loopbackLookupsForwarded`.
3. **Unit suite (2026-11-17): PASS WITH LIMITATION.**
   - The harness ran once, with exit 0 and the line `UNIT RESULT: PASS`.
   - T24 (multicast) is classified as **CONTROL / NOT A GUARD VALIDATION**: the TypeError is raised by Node.js before any guard wrapper is reached.
4. **Dry-run 2 (clone), 2026-11-17: PASS.**
5. **Project run, 2026-11-17 about 15:56: PASS, exit 0.**
   - `next start -H 127.0.0.1 -p 47310`; listener `127.0.0.1:47310` only.
   - HTTP 200, `text/html`, title, `lang=en`.
   - The 2 preloaded fonts (Inter and Manrope latin) returned 200 `font/woff2`, byte-identical to the `.next` files.
   - One SIGTERM, exit 143, no SIGKILL; process group empty; port freed.
   - Guard report `guardState=ready`, 99/99, `loopbackLookupsForwarded=1`, 0 guard events, `wasmModules=0`.
   - 14/14 global categories unchanged.
   - `.next` gained only 6 route-cache files (see "Build artefacts" below).

### S20b-dev — `next dev` (2026-11-17): clone dry-run PASS WITH LIMITATION; project run NOT DONE
- **r1, clone dry-run: STOP, exit 3.** The runner looked for `<link rel=preload as=font>`. In dev mode, fonts are announced as React Float `:HL[…,"font",…]` hints.
- **r2, new clone dry-run: INCOMPLETE, exit 5.**
  - Next sets `process.title` in the listener, so the run's environment marker was not visible to `ps -E`.
  - The CLI wrote `.next/cache/_events_<pid>_<hex>.json` into the clone's **production** `.next/cache`. It did so because SIGTERM arrived before the CLI had received the dev `distDir`.
  - Owner decision: production `.next` changes are not accepted in the project. The dev check therefore runs only in a clone made from the project.
- **r3.1, clone `g9dev3` made with `rsync -a` from the project.**
  - Preflight ALL PASS before the run:
    - HEAD, Git status, worktree and `.git` equal to the project;
    - production `.next` 179 files, `d48d5f1f…`;
    - 23 symlinks, all one-hop inside the clone;
    - 0 hard links.
  - Single dry-run, 2026-11-17 about 23:40: exit 0, runner PASS.
    - HTTP 200, title, `lang=en`.
    - 2 `:HL` font hints → 200 `font/woff2`, byte-identical to the `fonts.ts` sources.
    - Guard reports for the CLI (`next dev`), the listener (`start-server.js`) and the detached telemetry flush (`detached-flush.js dev`): each `ready`, 99 APIs / 99 labels, PID matching. 1 blocked fetch to the approved npm advisories URL.
    - One SIGTERM, no SIGKILL; no leftover process; port freed.
    - 0 `_events_*` files.
    - Clone production `.next` byte-identical before and after (179 files, `d48d5f1f…`).
    - `next-env.d.ts` restored and verified.
    - Project content manifest (23,749 entries, 0 errors, two passes before and two after) identical in content, structure and mode/uid/gid.
    - 14/14 global categories unchanged.
  - **Status: PASS WITH LIMITATION**, owner decision 2026-11-18:
    - No `lstart` was recorded for the detached-flush process; it is linked to the run only through its report in the run's own report directory. Its process identification is therefore incomplete.
    - The listener is tracked by `lsof` and the process tree, not by the environment marker.
    - The 229 evidence files of this run were lost in the 2026-11-18 reboot. The result rests on the transcript and cannot be re-checked from the original files.
  - **The S20b-dev run in the project has not been performed.** The owner has not yet decided on it.

### Network-guard facts and threat model (recorded as facts, not as a decision)
- **Scope.** The guards are JavaScript preloads (`NODE_OPTIONS --require`). They catch accidental network use by Node code. They are **not a sandbox** against deliberate bypass, and they cannot see network calls made by native code.
- **WASM.** No WASM module was seen (`wasmModules=0`), but its absence is **not claimed**: completeness of worker-thread reports cannot be proven, and the guard swallows report-write errors.
- **Multicast.** dgram multicast methods (`addMembership`, `setMulticastTTL`, `setBroadcast`, etc.) are not blocked directly. Protection relies on blocking dgram socket creation (T11, T18, T25, T26 pass). This is not an absolute guarantee.
- **L-1.** `Object.getPrototypeOf(<guarded constructor>)` returns `Function.prototype`.
- **L-2.** There is no "blocked" field in guard log lines.
- **Earlier guard flaw.** `netguard-net.js`, used in G9, checked `process.binding` names without converting them to a string. A `String` object or a `{toString}` argument could therefore bypass the blocklist. Such a bypass leaves no log entry, so whether it happened during G9 is **UNVERIFIED**. Rev 8.3 converts the name before checking it; unit test T30 covers this.
- **Clone equivalence.** The `next dev` result comes from a clone that is equivalent to the project by content, but not identical (different absolute path). Whether to accept it as evidence for the project (proposed D-016) is **not decided** and is not recorded as a decision.
- **`kill -9`.** A `kill -9` of the dev runner would leave `next-env.d.ts` unrestored.

### Build artefacts in the project (2026-11-18 state; not cleaned)
| Path | Origin | State | Why not cleaned now |
|---|---|---|---|
| `.next/` (production build, BUILD_ID `Q7BRhoVMZ26It-Q5Jr_cG`) | G9 `next build`, 2026-11-16 02:02 | 179 files, file-list hash `d48d5f1f…`; no `.next/dev` | `next start` needs it; `next-env.d.ts` imports `.next/types/…`, so `npm run typecheck` depends on it; remaining Phase 04 checks use it. Deleting needs separate approval (`CLAUDE.md` §6.1). |
| 6 route-cache files under `.next/server/route-cache/APP_PAGE/c6377dd9…/$/` | S20b-start project run, `GET /`, 2026-11-17 15:56 | Added files only (173 → 179); the rest of `.next` unchanged | Next.js runtime cache, approved in advance. It would be regenerated; not deleted without approval. |
| `next-env.d.ts` | G9 `next build` | SHA-256 `1862ac4b…` (production form) | Generated by Next for TypeScript; needed by the type check. `next dev` rewrites it, so the dev runner backs it up and restores it. |
| `tsconfig.tsbuildinfo` | G9 `tsc --noEmit`, 2026-11-16 01:56 | SHA-256 `4d22383f…` | Incremental type-check cache only. |

All four are ignored by Git, so they do not affect commits.

### Incidents and agent errors in Phase 04 (CLAUDE.md: unexpected results are recorded)
- **`.git` directory mtime, 2026-11-16 00:39:18.** A read-only check ran `git status` without `GIT_OPTIONAL_LOCKS=0`. It created and removed a temporary `index.lock`. No file inside `.git` changed. Later Git commands used `GIT_OPTIONAL_LOCKS=0`.
- **`/tmp/.x` (2026-11-16).** A wrong redirect created an empty stray file outside the project and scratchpad. It was reported and deleted with owner approval.
- **Other mistaken redirects.** Lines writing to `/tmp/../dev/null` and `/private/var/empty/x` failed; no file was created (verified).
- **False FAILs from the agent's own post-check code** in G2-ID, G3, G4 and the G5 dry-run, plus several harmless check-script mistakes (zsh pattern quoting, bash 3.2 features, wrong expected values). The changes themselves were correct and were re-verified read-only.
- **G-B code-reading prediction.** The prediction that the generated `next/font` class would use the custom family was wrong under Turbopack. Only the real build (G-B-run) showed this.
- **S20 scope gap.** See G9 above.
- **Scratchpad evidence loss, 2026-11-18.** See "Evidence source and limits".

### Phase 04 checklist (2026-11-18)
- [x] Dependencies installed reproducibly from a reviewed lockfile (G5, G6)
- [x] Native binaries load natively (S17)
- [x] Git initialized, baseline and dependency commits (G2–G4, G7)
- [x] Fonts integrated (G8; D-012)
- [x] `npm run typecheck`, `npm run lint`, `next build` pass (G9)
- [x] `next start` serves HTTP 200 with the expected title and `lang`, and the font files return 200 (S20b-start, project run)
- [ ] `next dev` serves HTTP 200 **in the project**. Only a clone dry-run is done: PASS WITH LIMITATION. Whether the clone result may stand in for a project run is an open owner decision (see clone equivalence above).
- [x] Side-effect audit (S21)
- [x] Documentation updated (G10, this entry)
- [ ] G11: commit the G8 files and the G10 documentation (requires separate approval)
- [ ] S24: completion report and owner acceptance
- [ ] Browser rendering of fonts, including the Ң ң fallback: **UNVERIFIED** (no browser test in Phase 04)

## Phase tracking
| Phase | Name | Status | Notes |
|---|---|---|---|
| 00 | Workspace Discovery and Project Control | ACCEPTED WITH DOCUMENTED DEVIATIONS | Accepted by owner 2026-11-15. A2 PARTIAL; B1 and B4 accepted historical deviations. Earlier "DONE / re-closed 2026-11-14" and "NOT ACCEPTED" (2026-11-15) entries are kept as history. |
| 01 | Product Strategy and Content Discovery | DONE | Strategy, sitemap, inventory, and content gaps documented. |
| 02 | Visual Research and Design Direction | DONE | Direction documented from owner specification; no separate reference screenshots were available. |
| 03 | Design System | DONE | Tokens, component rules, responsive system, states, and motion handoff documented. |
| 04 | Application Foundation | IN PROGRESS (since 2026-11-15) | Approved by `APPROVE PHASE 04` on 2026-11-15. Verified: install (G6), native binaries (S17), type check, lint, build (G9), `next start` (S20b-start). `next dev`: clone dry-run PASS WITH LIMITATION only; project run not done. Remaining: S20b-dev decision, G11 commit, S24. Browser font rendering UNVERIFIED. See "Phase 04 — execution log". Earlier note (history, superseded 2026-11-18): "BLOCKED … install not yet attempted in Phase 04; dependencies, font loading, dev server, type check, lint, and production build remain unverified. Partial `node_modules/` found (D-008); Git initialization added to scope (D-009)." |
| 05 | Core Design Implementation | NOT STARTED | — |
| 06 | Projects and Case Study System | NOT STARTED | CodeBilim needs evidence review. |
| 07 | Engineering Showcase | NOT STARTED | — |
| 08 | Motion and Micro-interactions | NOT STARTED | — |
| 09 | Content Completion | NOT STARTED | Owner facts/links may be required. |
| 10 | Quality, Accessibility and Testing | NOT STARTED | — |
| 11 | Performance, SEO and Final Polish | NOT STARTED | — |
| 12 | Release Readiness | NOT STARTED | No launch action without separate authorization. |

## Verified facts vs. pending evidence
See `CONTENT_FACTS.md`. In particular, CodeBilim's supplied stack and features are starting context, not yet repository/deployment-verified claims.

## Current blockers
Phase 04 was originally blocked by npm registry access: an online install waited without output and was stopped; an offline install confirmed required package metadata was not cached (`ENOTCACHED`). A partial, non-functional `node_modules/` now exists (D-008). As of 2026-11-14 19:09 (Asia/Bishkek) the registry is reachable (`curl` HTTP 200; `npm view` works); installation has not been attempted in Phase 04. Later case study and content claims depend on CodeBilim evidence, owner contribution details, screenshots, and owner-confirmed contact/experience facts.

**Update 2026-11-18 (G10):** the paragraph above is kept as history. The registry and `node_modules/` blockers were resolved in Phase 04 (G6). The current open items for Phase 04 are:
- the `next dev` check in the project; only a clone dry-run is done (PASS WITH LIMITATION), and the owner's decision is pending;
- G11, the commit of the G8 files and these documents;
- S24, the completion report;
- browser font rendering, which is UNVERIFIED;
- the Phase 04 scratch evidence, lost on 2026-11-18, which cannot be re-checked.

The content dependencies above are unchanged.

## Phase 00 completion checklist
- [x] Confirm workspace root and empty state
- [x] Record runtime, package manager availability, and Git state
- [x] Create persistent project instructions and roadmap
- [x] Create decisions, content facts, and changelog records
- [x] Final review of all Phase 00 documents
- [x] Report Phase 00 and stop for Phase 01 approval

## Phase 00 governance update checklist (2026-11-14, `APPROVE PHASE 00`, Option A)
- [x] Create `CLAUDE.md` as primary instruction file
- [x] Add `CLAUDE.md` reference to `AGENTS.md` (file otherwise preserved)
- [x] Update `PROJECT_STATUS.md` with session findings and compliance review
- [x] Record D-007 (governance) and D-008 (`node_modules/` untouched) in `DECISIONS.md`; D-009 (Git deferred) per owner instruction
- [x] Update `CONTENT_FACTS.md` tooling/workspace facts
- [x] Add `CHANGELOG.md` entry
- [x] Verify `PROJECT_PLAN.md` covers phases 00–12 with acceptance criteria and approval rule; add owner-directed Phase 04 tasks
- [x] Git initialization: skipped by owner instruction (deferred to Phase 04)
- [x] Verification: code/config/`node_modules` checksums unchanged; no lockfile/`.next`; docs present; palette consistent; phases 00–12 present; secret scan
- [x] Completion report delivered to owner

## Phase 01 completion checklist
- [x] Define target audiences and visitor needs
- [x] Document positioning and content hierarchy
- [x] Propose navigation and sitemap
- [x] Set evidence-based project prioritization criteria
- [x] Define qualitative success criteria without invented metrics
- [x] Inventory content and record missing facts
- [x] Update project roadmap/status and changelog
- [x] Review deliverables; no implementation started

## Phase 02 completion checklist
- [x] Review owner-provided master prompt and mandatory design specification
- [x] Record that no separate visual reference screenshots were present
- [x] Define art direction, composition, color/type use, and image policy
- [x] Define desktop, tablet, and mobile principles
- [x] Define interaction, motion, and reduced-motion principles
- [x] Record decision and update roadmap/status/changelog
- [x] Review deliverable; no application implementation started

## Phase 03 completion checklist
- [x] Map exact palette to semantic roles
- [x] Define typography roles and responsive type scale
- [x] Define spacing, grid, breakpoints, and container widths
- [x] Define borders, surfaces, component states, navigation, links, and forms
- [x] Document accessibility and reduced-motion requirements
- [x] Record contrast calculations and implementation-time verification caveat
- [x] Record design-system decision and update roadmap/status/changelog
- [x] Review deliverable; no application implementation started

## Next phase preview
Phase 04 (Application Foundation, BLOCKED) resumes only on `APPROVE PHASE 04`: inspect state, confirm `node_modules/` cleanup with owner, check registry access and resolve real package versions, install to produce a lockfile, initialize Git, then verify dev server, type check, lint, and production build. Cleanup or deletion of `node_modules/` requires its own explicit owner approval within Phase 04. Phases 01–03 stay closed unless the owner requests corrections.

**Update 2026-11-18 (G10):** the paragraph above is kept as history. Phase 04 is in progress. Its remaining steps are:
1. the owner's decision on S20b-dev, the `next dev` check in the project;
2. G11, the commit of the G8 source changes and the G10 documentation, which needs separate approval;
3. S24, the completion report.

Phase 04 is not complete until the owner accepts it. Phase 05 has not started.
