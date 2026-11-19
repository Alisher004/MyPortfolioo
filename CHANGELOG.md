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

## 2026-11-15 — Phase 04 approved; read-only and scratchpad preparation
- Owner gave `APPROVE PHASE 04` (2026-11-15, 16:02 Asia/Bishkek) for plan v6. Every gate was approved separately.
- G-A0: a read-only re-inventory of the partial `node_modules/` showed that the D-008 counts were wrong (corrected in D-008).
- G-A1, G-A1b and a fresh resolution: the lockfile was resolved in the scratchpad with an isolated npm `HOME`, cache and logs. An incremental lockfile update produced an unexpected `peer` flag, so fresh resolution was chosen (D-014).
- G-A2: 8 native or fallback-relevant packages were downloaded to the scratchpad and read; none has a lifecycle script. Runtime network fallbacks in `unrs-resolver` and Next SWC were found and mitigated with command-scoped controls (D-014).
- S4: 41 of the 46 partly installed packages were exact matches. 5 had one truncated file each, including 2 native binaries. Decision: REPLACE.
- G-C: glyph check; Manrope and JetBrains Mono lack Ң ң, Inter covers all 72 checked letters. G-B / G-B-run: a scratchpad `next build` showed that the class generated by `next/font` does not point to the fonts. Font approach recorded in D-012.
- G5-prep: a fresh lockfile for the final manifest (+3 Fontsource packages, `eslint ^9.7.0`, `engines.node >=20.9.0`).
- No project files changed by these steps.

## 2026-11-15 — Phase 04: backup, Git, dependencies, native smoke tests, fonts
- G1: project backup `~/Desktop/ALISHER.DEV-backups/2026-11-15-pre-phase04.tar.gz` (21 files, SHA-256 `d1527ee2…`).
- G2: `git init -b main`. G2-ID: repository-local owner-approved identity (D-015).
- G3: `.gitignore` gained `npm-debug.log*`, `/.vercel`, `*.pem` and `/next-env.d.ts`.
- G4: baseline commit `38f5838` (21 files).
- G5: `package.json` updated (+7/−1) and `package-lock.json` added (`ce1c7473…`).
- G6: `npm ci --ignore-scripts` replaced the partial `node_modules/`. Result: 350 packages, fingerprint `9b92a4a9 035cc0bc`, all global-state checks unchanged.
- S17: native SWC, sharp/libvips and unrs resolver all loaded natively (NATIVE-OK). G6-R was not needed.
- G7: commit `d254129` (`package.json`, `package-lock.json`).
- G8: added `src/app/fonts.ts`; updated `src/app/layout.tsx` and `src/app/globals.css` (D-012). These three changes are not committed yet.
- In G2-ID, G3, G4 and the G5 dry-run, the agent's own post-check code produced false FAILs. The changes themselves were correct and were re-verified read-only. Details are in `PROJECT_STATUS.md`.

## 2026-11-16 — Phase 04: G9 type check, lint, build; S21 side-effect audit
- G9 (run in the project after three clone dry-runs): `tsc --noEmit`, ESLint (0 warnings) and `next build` (Next.js 16.4.6, Turbopack) all passed. Native SWC was used; 0 WASM modules were loaded; 0 network-guard events occurred during the build. The CSS/font analysis passed 23/23. All 14 global-state categories were unchanged.
- First clone dry-run: Next.js tried an npm advisories fetch during `next build`, and the network guard blocked it. Fixed by unsetting AI-agent detection variables for `next build` only. `next.config.ts` was not changed.
- Build artefacts left in place: `.next/`, `next-env.d.ts`, `tsconfig.tsbuildinfo` (all ignored by Git).
- S21: no project-attributable changes in global npm logs, update notifier, npm cache, pip cache or Next telemetry. New `types-registry` npm cache entries are attributed to VS Code (assumption, not proven).
- Agent finding: `next start` and `next dev` had been dropped from G9 by the agent without explicit owner approval. They were reopened as S20b.

## 2026-11-16 to 2026-11-17 — Phase 04: S20b-start (`next start`)
- S20b-start dry-run 1 stopped: the network guard blocked the `dns.lookup("127.0.0.1")` used by `listen()`. Guard redesigned as Rev 8.3 (`netguard-start.js`): only the `127.0.0.1` lookup form is forwarded, and all other DNS, socket, HTTP, `fetch` and `process.binding` paths are blocked.
- Rev 8.3 unit suite: PASS WITH LIMITATION. T24 (multicast) is a CONTROL, not a guard validation.
- Clone dry-run 2: PASS. Project run (2026-11-17): PASS. Results: HTTP 200, title, `lang=en`, both preloaded fonts 200 `font/woff2` with matching bytes, listener `127.0.0.1:47310` only, one SIGTERM (no SIGKILL), port freed, all global checks unchanged.
- The project run added 6 Next.js route-cache files under `.next/server/route-cache/` (ignored path, approved in advance; not deleted).

## 2026-11-17 — Phase 04: S20b-dev (`next dev`) clone dry-runs
- r1 (clone): stopped. The runner expected production-style font `<link rel=preload>` tags, but dev mode delivers React Float `:HL` hints.
- r2 (clone): INCOMPLETE. Next retitles the listener process (`process.title`), so the run's environment marker was not visible to it. The CLI also wrote a telemetry events file into the clone's production `.next/cache`.
- r3.1 (new clone `g9dev3`, made with `rsync -a` from the project): **PASS WITH LIMITATION**, exit 0. Three guard reports (CLI, listener, detached flush) had 99/99 APIs and labels. There was no `lstart` record for the detached-flush process. The project's content manifest was identical before and after the run.
- No `next dev` was run in the project. `next.config.ts` was not changed.

## 2026-11-18 — Phase 04 evidence loss; G10 documentation update
- A macOS reboot (around 16:43 Asia/Bishkek) cleared `/private/tmp`, deleting the whole agent scratch directory. That included the runners, the guard, the unit-suite evidence, the clones and all dry-run evidence (the r3.1 dry-run alone had 229 files). The evidence was not restored. Phase 04 results recorded in this documentation come from the session transcript, and the original files can no longer be re-checked.
- G10: `PROJECT_STATUS.md` gained a Phase 04 execution log, a checklist and the status of build artefacts. `DECISIONS.md` gained D-011–D-015, a dated D-008 correction and status updates to D-006, D-008 and D-009. Historical entries were kept unchanged.
- Only these three documentation files changed. No code, configuration, package, Git, build or deployment changes.

## 2026-11-18 — Phase 04: G11 commit and S24 completion report
- G11: commit `e08db9a8dcc14cff9c4142906b437899f0a57062` (19:21 Asia/Bishkek). It contains exactly 6 files: `src/app/fonts.ts`, `src/app/layout.tsx`, `src/app/globals.css`, `PROJECT_STATUS.md`, `CHANGELOG.md`, `DECISIONS.md` (+568/−9). It has no `Co-Authored-By` line and uses the repository-local identity. `git fsck` is clean. No remote, no push.
- S24: the Phase 04 completion report was added to `PROJECT_STATUS.md`. Each acceptance criterion is recorded as it stands:
  - type check, lint, build, `next start`, `npm ls`, documentation: PASS;
  - `next dev`: PASS WITH LIMITATION (clone only; not run in the project);
  - glyph check: not met as written, mitigated by the D-012 fallback;
  - no unapproved writes outside the project: PASS WITH DEVIATION (`/tmp/.x`).
- Phase 04 is **not** declared complete. It awaits owner acceptance. Phase 05 has not started.
- This S24 documentation update is not committed (separate approval needed). No code, configuration, package, Git, build or deployment changes.

## 2026-11-18 — Phase 04 accepted with documented limitations
- The owner accepted Phase 04 as **ACCEPTED WITH DOCUMENTED LIMITATIONS**. Not every acceptance criterion passed.
- S20b-dev, option (a):
  - the clone result is accepted as a limitation (PASS WITH LIMITATION, clone only);
  - `next dev` in the project stays **BLOCKED**, because the runner and guard were lost with the scratch directory;
  - the runner is not reconstructed, and `next dev` was not run in the project.
- Font check (Chromium, macOS only): a local headless Chromium run on the production CSS and fonts. Display Ң ң came from Inter and mono Ң ң from Menlo. All other checked letters came from their own fonts. No external network was used and the project was unchanged. Safari/WebKit, Firefox and other platforms remain UNVERIFIED.
- The `/tmp/.x` incident now records the exact command, the timeline and the prevention rule in `PROJECT_STATUS.md`. It remains a deviation.
- Only `PROJECT_STATUS.md` and this file changed. `DECISIONS.md` was not changed. Not committed; no push, deploy or remote. Phase 05 has not started.

## 2026-11-18 — Phase 05: home page, checks, clone build and browser verification
- The owner gave `APPROVE PHASE 05` (19:36 Asia/Bishkek). Each step P5-A…P5-G was approved separately.
- P5-A decisions are recorded as D-017–D-020; the build-safety decision is D-021 (`DECISIONS.md`):
  - Experience, About, Contact and the Engineering preview are not added;
  - the CodeBilim preview is limited, with `An IT learning platform.` as owner-approved display copy and the links supplied but not verified;
  - the hero and introduction copy come verbatim from owner-supplied text.
- P5-C: the home page was implemented in `src/app/page.tsx`, `layout.tsx`, `globals.css` and three new components in `src/app/_components/` (uncommitted).
- P5-D:
  - TypeScript passed.
  - ESLint first failed with 3 `no-html-link-for-pages` errors. They were fixed by switching the internal links to `next/link`; the rerun passed with 0 errors and 0 warnings.
- P5-E:
  - `sandbox-exec` profiles were tested in the scratch directory.
  - A clone with an APFS copy-on-write `node_modules` was built once with `next build` under the sandbox: exit 0, Turbopack, `/` and `/_not-found` static, 0 sandbox violations.
  - The project's production `.next` was **not** rebuilt.
- P5-F: the clone was served on `127.0.0.1:47320` under a loopback-only profile and checked in headless Chromium at 4 viewports. Everything passed: 0 console errors, 0 failed requests, keyboard and focus behaviour correct. Safari, Firefox, real devices, screen readers and the external URLs were not tested.
- Incident (about 20:04):
  - The owner manually ran `next dev` in the project to preview it.
  - It created `.next/dev` (kept) and switched `next-env.d.ts` to dev imports.
  - With separate approval, `next-env.d.ts` was restored to the verified production content (`1862ac4b…`).
  - The production `.next` was unchanged.
- Method notes: unsorted `stat` fingerprints were unstable and are replaced by sorted ones. `sandbox-exec` is deprecated. The Unix-socket test was inconclusive.
- P5-G: `PROJECT_STATUS.md`, this file and `DECISIONS.md` were updated. Nothing committed; no push, deploy or remote. Phase 05 is still in progress.

## 2026-11-18 — Phase 05: production build in the project and post-build verification
- **P5-E production build: PASS.**
  - One attempt, no retry, separately approved. Run under `sandbox-exec` (`prod_build.sb`): writes only to `.next/` excluding `.next/dev/`, plus scratch HOME and TMPDIR; no network.
  - Next.js 16.4.6 (Turbopack), exit 0. Compiled in 455 ms; TypeScript 962 ms; static pages 3/3; routes `/` and `/_not-found`.
  - New BUILD_ID `VihWjTG9u-oz0jTVPqxj4`. Production `.next` now has 175 files (28,387,289 bytes), content fingerprint `c17e3a4572fb2c9b`.
  - `.next/dev` unchanged (149 files, `684bf74388bbd15d` / `16b0297728caff37`). Source, `next-env.d.ts`, `tsconfig.json`, `node_modules` and the Git status unchanged.
  - The rollback backup was not used and is unchanged. 0 sandbox denials for the build processes.
- **P5-I post-build verification (READ-ONLY): PASS.**
  - The BUILD_ID and fingerprint match P5-E; `.next/lock` is absent.
  - Prerendered `/` (`.next/server/app/index.html`, 13,164 bytes, SHA-256 prefix `22589bcab2ca21af`): the P5-C content and `lang="en"` are present, and the old "Application foundation" text is gone.
  - `required-server-files.json` parsed as JSON:
    - `appDir` is the project path and `relativeAppDir` is `""`;
    - `dir` is not a top-level field in this format;
    - the earlier "not found" result came from an agent `grep` regex that ignored the space after `:`.
  - No file changed during the audit.
- This entry updates `PROJECT_STATUS.md` and this file only. `DECISIONS.md` is unchanged: no new decision was needed, because D-021 already requires the separate approval that this build received.
- No commit, push or deploy. Phase 05 remaining steps: the commit and the completion report.

## 2026-11-18 — Phase 05 accepted with documented limitations
- Owner decision `PHASE 05 ACCEPTED` (21:49 Asia/Bishkek), after commits `f2b3226a` (implementation and documentation) and `e17e91de` (completion report). The status is recorded as ACCEPTED WITH DOCUMENTED LIMITATIONS, as for Phase 04; this does not mean the criteria passed.
- All three acceptance criteria remain PARTIAL. The deferred sections (D-017) and the untested areas (other browsers, real devices, screen readers, contrast, external URLs, browser check of the project build) are unchanged.
- `.next/dev`, the production `.next` backup and the empty scratch folder `p5j/` are unchanged; no action was taken.
- Only the documentation changed. No remote, push or deploy. Phase 06 has not started.

## 2026-11-19 — Phase 06: projects architecture implemented and checked in the scratch copy (uncommitted)
- The owner gave `APPROVE PHASE 06` on 2026-11-18. Each step was approved separately. Decisions are recorded as D-022; D-018 is partly superseded.
- P6-C: an unauthenticated `git clone --depth 1` of the CodeBilim repository stopped at a sign-in prompt (exit 128). Nothing was downloaded. The live site was not inspected.
- P6-G: 8 code files (4 modified, 4 new, including the later `not-found.tsx`), all uncommitted:
  - new `src/content/projects.ts`, `/projects` and `/projects/[slug]`;
  - CodeBilim is unpublished, so the home page shows hero, Introduction and footer only;
  - the header shows the wordmark only;
  - the unverified CodeBilim links were removed.
- P6-H0: the code files were synchronised to the Phase 05 scratch copy and compared by SHA-256.
  - The first attempt stopped because 4 Markdown documents also differed.
  - The retry compared code and config only. The Markdown differences were left as a known difference.
- P6-H1–H4, run in the scratch copy only, under `sandbox-exec`, with no external network:
  - TypeScript and ESLint passed.
  - The production build passed with final BUILD_ID `kidQ17zK7q5_Lp6SyTYjE`.
  - The final Chromium check passed: 12 route/viewport combinations, 24 screenshots reviewed, 0 JavaScript or console errors, no horizontal overflow.
- Corrections found by the browser checks, each separately approved:
  - a custom 404 page (`not-found.tsx`) replaced Next's white default page;
  - the `/projects` 404 title was fixed in two steps, first to `{}`, which was not enough, then to an explicit "Page not found".
- Agent errors and side effects are recorded in `PROJECT_STATUS.md` ("Phase 06 — execution log"):
  - three files were rewritten whole instead of edited;
  - one `npx --version` ran outside the sandbox without the §6.3 flags (`~/.npm` was verified unchanged);
  - one TypeScript run lost its output;
  - `next start` route-cache writes were not anticipated.
- The project's production `.next` (Phase 05 build) was not rebuilt.
- `PROJECT_STATUS.md`, `DECISIONS.md`, `CONTENT_FACTS.md` and this file were updated (P6-K). No commit, push, deploy or remote. Remaining: P6-L audit, P6-M commit, the completion report.

## 2026-11-19 — Phase 06 committed; Job-ready V1 workstream started (uncommitted)
- P6-L final audit passed. P6-M committed the Phase 06 work as `2e066e0`, so the entry above is no longer "uncommitted". The P6-H1 negative type test passed.
- The owner authorised Job-ready V1 as one workstream (D-023). Commit, push and deploy are still separately approved.
- New content files under `src/content/`:
  - `profile.ts` (the owner-supplied hero and introduction copy moved here unchanged; About, Experience and Contact are empty until the owner supplies them);
  - `engineering.ts` (empty);
  - `site.ts` (public URL unset);
  - `sections.ts` (derives the visible sections and header links).
- Home, header and footer now read from these files. Sections and links appear only with real content.
- SEO essentials:
  - Open Graph basics;
  - per-page canonical and `metadataBase` once a URL is set;
  - `robots.txt`, `sitemap.xml` and an SVG icon.
- On narrow screens the header links wrap below the wordmark (no JavaScript).
- Checks in the scratch copy: TypeScript and ESLint passed; `next build` passed.
  - A fixture run with fake, labelled content verified every new section, the published project path (cards, case studies, `next/image`, links) and SEO output in Chromium at 3 viewports. A canonical bug (every page pointed at `/`) was found and fixed.
  - A real-content run matched Phase 06 behaviour.
- New `RELEASE_CHECKLIST.md`: how to add content, and the owner-controlled deploy steps.

## 2026-11-19 — Job-ready V1 Workstream 2: owner content added (uncommitted)
- Owner-supplied facts entered as the source of truth (D-024; `CONTENT_FACTS.md`):
  - positioning "Frontend Developer | React | Next.js";
  - About;
  - Experience: Edubot (Intern → Team Lead, team of 10), Okurmen IT Academy (180+ students), IT-Adis;
  - Contact: email, LinkedIn, GitHub.
- CodeBilim (`codebilim.com`, Active product) and AdBook (In progress, sign-in preview) are published with case studies. CodeBilim's publication under D-022 is superseded by D-024.
- Smaller websites are listed compactly as "Additional work". Two Engineering notes use owner-stated facts only. No project screenshots yet.
- The project model gained `status`, `role`, `stack`, `liveLabel` and `additionalWork`; experience entries gained `keyFact` and `link`.
- Link reachability was checked by HTTP: `bahatactical.com` was unreachable (listed without a link); LinkedIn could not be verified automatically.
- Checks in the scratch copy: TypeScript, ESLint and `next build` passed. Chromium QA (6 routes × 3 viewports) passed: 0 JavaScript errors, no overflow, navigation and links working.

## 2026-11-19 — Visual and functional upgrade (uncommitted; D-025)
- **Header and navigation:**
  - The header is fixed on every screen, with a matching page offset and anchor scroll padding.
  - Desktop navigation has an animated underline.
  - Under 768px a burger menu (client component) opens a full-screen menu. It has animated open and close, Escape, scroll lock, closes on link or route change, and returns focus.
- **Skills:** new `src/content/skills.ts` and a Skills section. It shows three owner-stated levels with distinct dot, icon and border cues, and 26 skills with category icons. "Frontend development instructor" is shown as a Teaching note in Experience.
- **Icons:** local inline-SVG set (`Icon.tsx`) for email, GitHub, LinkedIn and skills, with no dependency. Contact links now show icons in the Contact section and the footer.
- **Footer:** identity, a site map of real routes, case studies, contact links with icons, copyright and back to top.
- **Hero:** the owner's coding illustration sits next to the text. It is served as an animated WebP (274 KB, from the 614 KB GIF, which is kept as fallback) with a still frame for reduced motion; no layout shift. The CTA is now a lime button. The role text is "Frontend Developer" (React and Next.js are in Skills).
- **Projects:**
  - images go in `public/images/projects/<slug>/` (documented);
  - the placeholder now shows the project name;
  - cards lift the media slightly on hover;
  - Engineering notes use two columns on desktop.
- **Spacing:** one section rhythm token (`--section-space`, 64–96px).
- **Motion:** hero entrance, page fade, scroll reveal and hover lifts, using `opacity`/`transform` only. Everything is disabled with `prefers-reduced-motion`.
- **Checks in the scratch copy** (manifest 34/34): TypeScript and ESLint passed (0 warnings); `next build` passed. Chromium checked 5 routes × 3 viewports plus interaction tests:
  - the header stays fixed after scrolling (top 0);
  - the anchor target lands below the header;
  - the burger opens by click and by keyboard, closes with Escape (focus returns), after a link and after a route change;
  - CLS 0; no overflow; reveal completes;
  - reduced motion serves the still frame and no animation;
  - 0 JavaScript errors.

## 2026-11-19 — About illustration and larger hero illustration (uncommitted)
- **About:**
  - The owner's `icon.svg` (from `Alisher004/My-Portfolio-V2`) is shown large beside the text on desktop and below it on smaller screens.
  - A minimal typing animation was added on the illustration's screen: the code lines type in and a lime cursor blinks. The original artwork and proportions are unchanged.
  - Files, all in `public/images/about/`: `working.webp` (animated, 960×904, 27.8 KB, used), `working.gif` (480×452, 1.2 MB, fallback only), `working-still.webp` (23.7 KB, reduced motion) and `working-source.svg` (original).
- **Hero:**
  - The illustration was re-prepared at 2× (300×300, Lanczos, 53 frames, 302 KB).
  - It is now shown at 380px on desktop (was 240px), 280px on tablet and about 195px on phones. Under 1024px it sits above the text.
- **Checks in the scratch copy:** TypeScript, ESLint and `next build` passed. Chromium at 1440, 768 and 390:
  - images load (WebP; still frames with reduced motion);
  - the images do not overlap the text;
  - no overflow; CLS 0; 0 JavaScript errors.

## 2026-11-19 — Three languages, brand skill logos, footer project links (uncommitted; D-026)
- **Languages:** English, Russian and Kyrgyz. All pages moved under `app/[locale]/` (`/en`, `/ru`, `/ky`), with:
  - a per-language `<html lang>`;
  - localized metadata (title, description, `og:locale`);
  - a `KY / RU / EN` switcher in the header that stays on the same page;
  - `src/proxy.ts`, which redirects unprefixed and old URLs to the saved, browser or default (`en`) language and remembers the choice in a cookie;
  - a localized 404 for unknown paths (`[...rest]` catch-all).
- **Translations:**
  - interface text in `src/i18n/dictionaries.ts`;
  - content as `{ en, ru, ky }` in the content files;
  - facts, dates and numbers unchanged; month names localized.
- **Skills:** 18 official brand logos from Simple Icons v16.38.0 (CC0), copied as path data with no dependency. Eight concept skills keep neutral icons.
- **Footer:** the case-studies column lists CodeBilim, AdBook, Tour, Lovio and Bahatactical (the last three as external links). Bahatactical is linked at the owner's request; its domain did not resolve on 2026-11-19.
- **Layout:** the burger menu is now used under 1024px. Kyrgyz and Russian hero headlines use a slightly smaller display size.
- **Checks in the scratch copy** (manifest 45/45): TypeScript, ESLint and `next build` passed. Chromium checked 3 languages × 6 routes × 4 viewports (1440, 1024, 768, 390):
  - 72 page checks with 0 overflow, clipping or header overflow; no leftover English interface text on `ru`/`ky`;
  - correct `lang` and HTTP status (200 and 404) everywhere; CLS 0; 0 JavaScript errors;
  - redirects (browser language, cookie priority, old URLs) work;
  - the switcher keeps the page and the language is remembered;
  - the localized 404 titles and the mobile menu in Kyrgyz work.

## 2026-11-19 — Hero copy, additional-work cards, language select, project covers, 404 metadata (uncommitted; D-027)
- **Hero:** new two-line headline in all three languages ("I build web products — from idea to launch.").
- **Additional work:**
  - Bilim Ordo (commission, team of four), Online Shop (team TypeScript practice) and anonymous.org (collaboration, deployment currently unavailable) are shown as short cards with type, role, confirmed stack and link.
  - Tour, Lovio and Bahatactical stay a compact link list.
- **Footer:** the "Case studies" heading is now "Projects", with 8 links; anonymous.org is marked unavailable.
- **Language switcher:** a native select with full names (Кыргызча / Русский / English), a hidden label and a focus ring. It falls back to links without JavaScript.
- **Covers:**
  - CodeBilim and AdBook show the owner's screenshots, cropped (no browser frame) and served as WebP 1600×726. The AdBook cover is temporary.
  - The original PNGs were moved to `assets/originals/` and are no longer public.
- **404:** localized title, description and `noindex` come from server-side `generateMetadata`; the client title effect was removed. Unknown case-study slugs are rendered on request (`dynamicParams = true`).
- **Checks in the scratch copy** (manifest 49/49): TypeScript, ESLint and `next build` passed. Chromium checked 3 languages × 7 routes × 4 viewports:
  - 84 page checks with 0 problems: no overflow, clipping or header overflow; CLS 0; no leftover English text on `ru`/`ky`;
  - HTTP status 200 (48 pages) and 404 (36 pages); 0 JavaScript errors; no external requests;
  - the select is reached by Tab and shows a focus ring; changing it keeps the page; the cookie is saved and `/` redirects to the chosen language;
  - covers load through `next/image`; the old PNG URLs return 404;
  - the redirects, the mobile menu and reduced motion still work.
- **Known limitation:** the raw HTML of 404 responses is Next's error shell, with the default title and no `lang`; the localized 404 title is applied in the browser (D-027).

## 2026-11-19 — Experience highlights, uniform additional-work cards, footer without project icons (uncommitted; D-028)
- **Experience:** a "Key highlights" block (10 / 180+ / Programming education) beside the list from 1024px. It sits below the list on tablet (three columns) and on mobile (one column). The facts are the same owner-supplied ones as the entries.
- **Additional work:**
  - all six items are cards of one design, and the whole card is clickable;
  - Tour, Lovio and Bahatactical show only the title, the address and the link;
  - Bahatactical is marked "currently unavailable" (no DNS record, re-checked 2026-11-19).
- **Footer:** no icons next to project links; the contact icons stay.
- **Checks in the scratch copy** (manifest 49/49): TypeScript, ESLint and `next build` passed. Chromium checked 3 languages × 7 routes × 4 viewports:
  - 84 page checks with 0 problems; HTTP 200 (48) and 404 (36); 0 JavaScript errors;
  - the cards in each row have equal height and the same style;
  - a centre click on each card hits its link at 1440, 768 and 390 px;
  - Experience sits side by side from 1024 px and stacked below;
  - footer project icons 0, contact icons 3;
  - reduced motion, the language select and the mobile menu still work.
- **First-run finding (fixed):** at 768 px the Russian and Kyrgyz word "программированию" / "Программалоону" did not fit a third of the width. The text value now uses a smaller size on tablet.

## 2026-11-19 — Footer without status notes, Tour/Lovio/Bahatactical details, larger mobile hero (uncommitted; D-029)
- **Footer:** the "currently unavailable" notes were removed; the cards keep the status.
- **Additional work:** Tour, Lovio and Bahatactical are shown as commissions built by the owner alone with Firebase. Tour and Lovio have descriptions of what their sites show; Bahatactical's content is unknown.
- **Hero:** the illustration is larger on phones (250px at 390px, up from 195px).
- **Checks in the scratch copy** (manifest 49/49): TypeScript, ESLint and `next build` passed. Chromium checked 84 pages with 0 problems:
  - HTTP 200 (48) and 404 (36); 0 JavaScript errors;
  - the cards have equal height per row and the same style, and each card's link is hit;
  - the footer has 0 project icons and 3 contact icons;
  - reduced motion works.
