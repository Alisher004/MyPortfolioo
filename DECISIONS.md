# Decisions

Record important product, design, and technical decisions with context and status. Application foundation decisions are recorded in D-006; dependency installation remains unverified (see D-008).

**Note 2026-11-18 (G10):** the sentence above is kept as history. Dependencies were installed in Phase 04 (G6, 2026-11-15); see the D-008 status update. Phase 04 decisions are recorded in D-011–D-015. Phase 04 is still in progress; see `PROJECT_STATUS.md`.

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
- **Update 2026-11-18 (G10, Phase 04 evidence):** the two lines above are kept as history. Dependencies were installed with `npm ci --ignore-scripts` (G6, 2026-11-15; D-014). In G9 (2026-11-16), type check, lint, and production build passed in the project. In S20b-start (2026-11-17), `next start` passed in the project. `next dev` passed only in a clone dry-run, recorded as PASS WITH LIMITATION; no `next dev` run has been made in the project. Details are in `PROJECT_STATUS.md` ("Phase 04 — execution log").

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
- **Correction 2026-11-18 (G10):** the "Evidence" counts above ("262 package directories, 222 empty and 40 populated") are wrong. They are kept as history. The 2026-11-14 counting loop used `case "$d" in node_modules/@*/) continue`. In a shell `case` pattern, `*` also matches `/`, so every scoped package (`@scope/name`) was skipped. A read-only re-inventory of the same, unchanged `node_modules/` (G-A0, 2026-11-15 16:15 Asia/Bishkek; fingerprint `6d04b926 / cd33ada3` before and after, 278 top-level entries, 1,277 files) counted packages at `node_modules/<name>` and `node_modules/@scope/<name>`:
  - **328 package directories:** 262 unscoped plus 66 scoped, in 16 scopes.
  - **46 with at least one file**, of which 44 have a `package.json`.
  - **11 with no files, only empty subfolders.**
  - **271 completely empty.**
  - The file counts of the inventory add up to 1,277, and no file sits outside a package.
  - The old "40" counted only unscoped packages: 31 with files plus 9 with only empty subfolders.
  - S4 (2026-11-15) compared the 46 packages with files against registry archives. 41 were exact matches. 5 each had one file cut off mid-write (an exact prefix of the original), including the native `libvips-cpp.8.18.7.dylib` and `resolver.darwin-arm64.node`. This supports the "interrupted install" conclusion above.
- **Status update 2026-11-18 (G10):** resolved in Phase 04. The partial `node_modules/` was replaced by `npm ci --ignore-scripts` in G6 (2026-11-15) after owner approval (D-014). It was not archived (G1b skipped by the owner) and cannot be restored. Only the counts and fingerprints above remain as evidence.

## D-009 — Initialize Git during Phase 04, not Phase 00
- **Status:** Accepted (owner instruction, 2026-11-14)
- **Context:** The workspace is not a Git repository. The owner chose to defer initialization until the project state is inspected in Phase 04.
- **Decision:** Add Git initialization to Phase 04 tasks, performed only after inspection and within the approved phase. Commits, remotes, and pushes still require separate explicit approval.
- **Consequences:** No version history exists until Phase 04; documentation and checksums are the change record for Phase 00.
- **Status update 2026-11-18 (G10):** carried out in Phase 04. Git was initialized with `git init -b main` (G2, 2026-11-15) and has a repository-local identity (D-015). There are two commits: the baseline `38f5838` (G4, 2026-11-15 19:05) and the dependency commit `d254129` (G7, 2026-11-15). There is no remote, and nothing has been pushed.

## D-010 — Accept Phase 00 with documented deviations
- **Status:** Accepted (owner decision, 2026-11-15)
- **Context:** The final acceptance checklist showed every Phase 00 criterion passing except A2 ("no unrelated files modified"). A2 was met inside the project but not outside it, because of two agent-caused side effects on 2026-11-14: B1 (16 global npm cache metadata entries added) and B4 (4 CodeBilim npm logs permanently deleted).
- **Decision:** Phase 00 is ACCEPTED WITH DOCUMENTED DEVIATIONS. A2 is recorded as PARTIAL. B1 and B4 remain documented as accepted historical deviations; they are not resolved, hidden, or removed.
- **Consequences:** Historical records are preserved, including D-007 and the earlier "accepted" and "NOT ACCEPTED" entries. Phases 01–03 remain DONE under Option A, and their deliverables are unchanged. Phase 04 is next on the roadmap but requires a separate explicit `APPROVE PHASE 04`; this acceptance does not authorize it.

## D-011 — Stay on ESLint 9 and TypeScript 5.9
- **Status:** Accepted (owner decision, 2026-11-15, Phase 04)
- **Context:** `eslint-plugin-react@7.37.5`, which is part of the `eslint-config-next@16.4.6` dependency tree, requires ESLint `^9.7`. The earlier `^9.0.0` range already resolved to 9.39.5, but it did not state that floor. ESLint 10 was not compatible with the `eslint-config-next` plugins at the time this was checked. During installation, npm marked `eslint@9.39.5` as "no longer supported".
- **Decision:** Set `eslint` to `^9.7.0`, which resolves to 9.39.5. Keep `typescript` on `^5.9.0`, which resolves to 5.9.3. Newer TypeScript majors existed (7.0.2 was the latest on 2026-11-14), but none was evaluated in Phase 04. Applied in `package.json` in G5 and committed in G7 (`d254129`).
- **Consequences:** The npm deprecation warning is a known maintenance risk. Revisit ESLint when Next's ESLint plugins support ESLint 10, and evaluate any TypeScript major upgrade as a separate decision.

## D-012 — Self-hosted fonts: one `localFont()` call per subset, stacks defined in CSS
- **Status:** Accepted (owner decision, 2026-11-15, Phase 04)
- **Context:**
  - The fonts come from Fontsource `@fontsource-variable/{manrope,inter,jetbrains-mono}` 5.3.0. The integrity hashes of all three archives matched the registry.
  - A glyph check (G-C) read the actual character tables (`cmap`) of the font files. Inter covers all 72 checked Cyrillic letters (А–я, Ё ё, Ң ң, Ү ү, Ө ө). Manrope and JetBrains Mono lack **Ң ң** (U+04A2, U+04A3).
  - A scratchpad `next build` test (G-B-run) showed that, under Turbopack, the `className` and CSS variable generated by `next/font` point to a family name that has no `@font-face`. They also add size-adjusted Arial fallback faces, so the headings would render in Arial.
- **Decision:**
  - Make one `localFont()` call per Fontsource subset (latin, latin-ext, cyrillic, cyrillic-ext), giving 12 calls in `src/app/fonts.ts`. Each call declares a shared custom family name with its own `unicode-range`: `Manrope Site`, `Inter Site` and `JetBrains Mono Site`.
  - Set `adjustFontFallback: false`.
  - Preload only the latin subsets of Manrope and Inter.
  - Do not use the generated `className` or variable for styling. Define the font stacks by family name in `globals.css`:
    - display: `'Manrope Site', 'Inter Site', Arial, sans-serif`. Inter supplies Ң ң per character.
    - body: `'Inter Site', system-ui, Arial, sans-serif`.
    - mono: `'JetBrains Mono Site', ui-monospace, Menlo, 'PT Mono', monospace`.
- **Consequences:**
  - No automatic layout-shift reduction while fonts load.
  - Kyrgyz Ң ң in monospace text relies on system fonts. Menlo, SF Mono via `ui-monospace`, and PT Mono have the glyph on macOS. Coverage on other platforms is **UNVERIFIED**.
  - At display sizes, Ң drawn from Inter may differ visually from the surrounding Manrope letters.
  - G9 verified the build output: 12 `@font-face` rules, 2 preloads, and no generated fallback faces. `next start` and a `next dev` clone dry-run served both preloaded latin fonts. **Rendering in a real browser is UNVERIFIED.**

## D-013 — Defer test frameworks: Vitest to Phase 06, Playwright to Phase 10
- **Status:** Accepted (owner decision, 2026-11-15, Phase 04 plan)
- **Context:** Phase 04 establishes the application foundation. Its acceptance checks are a type check, lint, a production build, and serving the app with `next start` and `next dev`. No unit or end-to-end test framework is needed for those.
- **Decision:** Do not add Vitest or Playwright in Phase 04. Vitest is considered in Phase 06 and Playwright in Phase 10.
- **Consequences:** `package.json` has no test script or test dependency. Phase 04 verification relies on the type check, lint, build, and the scripted server checks recorded in `PROJECT_STATUS.md`.

## D-014 — Install strategy: replace `node_modules/` with an isolated `npm ci --ignore-scripts`
- **Status:** Accepted (owner decision, 2026-11-15, Phase 04, step S5)
- **Context:**
  - The partial `node_modules/` (D-008) had truncated files, including two native binaries (S4).
  - The lockfile flags 0 packages with install scripts. Downloading 8 packages to the scratchpad and reading them (G-A2) confirmed that none had a lifecycle script.
  - An npm *update* of an existing lockfile added an unexpected `peer: true` flag to `eslint-plugin-import`. Fresh resolutions did not.
- **Decision:**
  - **REPLACE** rather than repair.
  - Resolve the lockfile **fresh**, with no input lockfile. The project `package-lock.json` has SHA-256 `ce1c74737188180a88ca961c9013611ad44b484f423c54af5c729b2bd458051d`, and `package.json` has `8755e4dd910c615d43deb68a7924a92c116e594e573aed144c2ca500f2e1a44a`.
  - Install with `npm ci --ignore-scripts --prefer-offline --no-audit --no-fund --fetch-timeout=600000 --fetch-retries=5`, with an isolated `HOME`, `--userconfig`, `--cache` and `--logs-dir` in the agent scratch directory, and `--update-notifier=false`.
  - Run Next.js and native-package commands with command-scoped environment controls only, never in files or shell profiles:
    - `NEXT_TELEMETRY_DISABLED=1`;
    - `NEXT_IGNORE_INCORRECT_LOCKFILE=1`;
    - `NEXT_DISABLE_SWC_WASM=1`;
    - `NEXT_SWC_PATH`, `npm_config_logs_dir` and `npm_config_cache` set to scratch paths;
    - `npm_config_update_notifier=false`;
    - `SKIP_UNRS_RESOLVER_FALLBACK=1`.
  - Before installing, back up the project files (G1).
- **Consequences:**
  - The G1 archive is `~/Desktop/ALISHER.DEV-backups/2026-11-15-pre-phase04.tar.gz`. It is 39,809 bytes, has SHA-256 `d1527ee290f8897a309d475f5d77b71577dbe5e8d0074e3d590ee10f52156112`, and holds 21 files without `node_modules`.
  - The old partial `node_modules/` was deleted by `npm ci` and is not recoverable.
  - The result was 350 packages and fingerprint `9b92a4a9 035cc0bc` (21,379 files, 451 MB). It matched the scratchpad reference file by file.
  - The native SWC, sharp/libvips and unrs resolver binaries loaded natively in S17. `@img/sharp-wasm32` is installed but was not loaded.
  - The native SWC download fallback inside Next.js cannot be disabled by an environment variable. It is mitigated by checking that the native binary loads first.

## D-015 — Git: repository-local identity, no remote, separately approved operations
- **Status:** Accepted (owner decision, 2026-11-15, Phase 04, G2-ID)
- **Context:** D-009 deferred Git to Phase 04. Commits record author metadata permanently.
- **Decision:**
  - Set `user.name` and `user.email` only in the repository's `.git/config` (`--local`), using the owner-approved repository identity. The global Git configuration is not changed.
  - Do not configure a remote.
  - Approve each Git operation separately (`CLAUDE.md` §6.2): `git init`, every commit, remote changes, pushes, and destructive commands.
  - Commit messages carry no `Co-Authored-By` trailer.
- **Consequences:**
  - The commits so far are `38f5838` (baseline, G4) and `d254129` (lockfile, fonts and Node engine, G7). Both are authored with the owner-approved repository identity.
  - No remote exists and nothing has been pushed.
  - The identity is stored in commit metadata; consider this before any repository is published.

## D-017 — Phase 05 scope: only sections with owner-supplied content
- **Status:** Accepted (owner decision P5-A, 2026-11-18). Phase 05 decisions are numbered from D-017. The proposed clone-equivalence decision mentioned in `PROJECT_STATUS.md` as "proposed D-016" is unchanged and not decided.
- **Context:** `CONTENT_FACTS.md` and `CONTENT_GAPS.md` record no owner facts for experience, biography or contact, and no evidence-backed engineering content. `VISUAL_DIRECTION.md` says to omit content rather than show empty rows.
- **Decision:**
  - Experience, About and Contact are not added to the page or to the navigation in Phase 05. There are no empty sections and no "coming soon" labels.
  - These sections are considered in phases after Phase 05, when their facts are available. The exact phase is approved separately.
  - The Engineering preview is not part of Phase 05. It is considered in Phase 07.
- **Consequences:** The page has only Hero, Introduction and Selected work. The navigation links only to sections that exist.

## D-018 — CodeBilim preview: limited, owner-approved display content
- **Status:** Accepted (owner decisions P5-A and P5-C, 2026-11-18). **Partly superseded by D-022 (Phase 06, 2026-11-18):** CodeBilim is unpublished, so the preview is no longer shown, and the unverified live and GitHub links were removed from the home page. The rest of this entry is kept as history.
- **Context:** CodeBilim details in `CONTENT_FACTS.md` are supplied starting context, not independently verified.
- **Decision:** The CodeBilim preview shows only:
  - the title `CodeBilim`;
  - the purpose `An IT learning platform.` This was approved by the owner as portfolio display copy at P5-C. It is **not** a verified project fact. The supplied wording "independently built by owner" is not used.
  - the live link `https://codebilim-phi.vercel.app` and the GitHub link `https://github.com/Alisher004/codebilim`. Both were supplied by the owner and have **not been verified**. They open in the same tab.
  - the status `Case study in preparation`;
  - the screenshot placeholder `Project screenshot pending`.
- **Consequences:** The stack, features and architecture are not shown until they are verified (Phase 06). No synthetic screenshot is used.

## D-019 — Hero and Introduction copy
- **Status:** Accepted (owner decisions P5-A and P5-B, 2026-11-18).
- **Decision:**
  - The hero headline is exactly: "Building digital experiences. Engineering thoughtful solutions."
  - The Introduction has the label `01 — Introduction`, the heading (h2) `Introduction`, and a paragraph with the owner-supplied supporting statement, verbatim: "Frontend developer focused on building meaningful digital products through thoughtful engineering, clean architecture, and purposeful design."
  - The footer shows `© 2026 Alisher`.
  - `lang="en"` is unchanged.
- **Consequences:** No new marketing copy was invented. The heading order is h1 → h2 → h2 → h3.

## D-020 — Phase 05 UI architecture
- **Status:** Accepted (owner decision P5-B, 2026-11-18; link wording clarified by the owner at the P5-C correction, 2026-11-18).
- **Decision:**
  - Use Server Components. **No new Client Component and no user-written client-side JavaScript are added.**
  - Internal links use `next/link`, as required by Next's ESLint rule `no-html-link-for-pages`. `next/link` uses Next's client router, which is part of Next's own runtime, not a new dependency.
  - Styles live in `src/app/globals.css`, using the existing tokens.
  - Components live in `src/app/_components/`: `SiteHeader`, `SiteFooter` and `ProjectFeature`. The header and footer are rendered in `layout.tsx`.
  - The navigation has one link (`Work` → `/#work`), which fits on mobile, so there is no disclosure menu. This is revisited when sections are added.
  - External links open in the same tab.
- **Consequences:** No new dependencies were added.

## D-021 — Phase 05 build safety: environment controls and `sandbox-exec`
- **Status:** Accepted with a limited scope (owner clarification, 2026-11-18). It records only what the owner separately authorized in Phase 05:
  - the `sandbox-exec` PRECHECK tests, each separately authorized;
  - one `next build` in the P5-E clone, separately authorized, which passed.
- **Scope limits:**
  - D-021 does **not** authorize a production build in the project.
  - Every future build, every change to the project's production `.next`, and every other sandbox operation needs its own separate approval.
  - D-021 is **not** a general or open-ended build policy.
- **Context:** The Phase 04 network guard and runners were lost on 2026-11-18. With an AI-agent environment, `next build` attempts an npm advisories fetch.
- **Decision:**
  - Run Next.js build and serve commands with the D-014 command-scoped environment controls, from a cleared environment (`env -i`), so no agent markers are passed.
  - Also run them under a macOS `sandbox-exec` profile that blocks the network and allows writes only to explicitly named paths.
  - A profile is used only after scratch tests show that its denials work.
- **Consequences:**
  - `sandbox-exec` is deprecated by Apple.
  - The sandbox was verified by specific tests only; it is not an absolute guarantee for every possible system operation.
  - The Phase 05 profiles and their results are recorded in `PROJECT_STATUS.md` ("Phase 05 — execution log").

## D-022 — Phase 06: projects architecture without a published project
- **Status:** Accepted (owner decisions P6-A, P6-REPLAN and the P6-H4 corrections, 2026-11-18).
- **Context:**
  - Phase 06 requires CodeBilim content "from verified evidence".
  - The repository was not reachable without sign-in (P6-C, 2026-11-18), and the live site was not inspected.
  - No owner screenshots were supplied.
- **Decision:**
  - **Publication:** CodeBilim stays in `src/content/projects.ts` with `published: false` and `featured: false`. It is not shown in the public interface, and `/projects/codebilim` is not generated. It can be published later by changing these flags once verified content exists.
  - **Links:** `liveUrl` and `githubUrl` are shown only after they are verified. The unverified home-page links `Live site` and `Source on GitHub` are removed. External links open in the same tab (D-020 unchanged).
  - **Images:**
    - `image` is a local path. If it is set, `imageAlt`, `imageWidth` and `imageHeight` are required.
    - Each `gallery` image requires `src`, `alt`, `width` and `height`.
    - Without an owner-supplied image, the `Project screenshot pending` placeholder is shown. No synthetic or borrowed screenshot is used.
  - **Navigation:** `/projects`, the header's `Work` link and the home page's Selected work section and CTA appear only when a published (and, for the home page, featured) project exists. With none published, `/projects` returns 404.
  - **Architecture:**
    - Server Components and `next/link`; no new dependency and no MDX.
    - One card component (`ProjectFeature`) and one case-study route (`/projects/[slug]`, `generateStaticParams` with `dynamicParams = false`).
    - The separate code, diagram, gallery and related-project components planned in P6-A were not built, to keep the scope minimal (P6-REPLAN §6).
  - **404 page (P6-H4 corrections):**
    - A custom `src/app/not-found.tsx` replaces Next's default white 404 page.
    - Its owner-approved text is "Page not found", "The page you are looking for does not exist." and "Back to home".
    - `/projects` sets its metadata title explicitly to "Page not found" while nothing is published, so the 404 shows "Page not found — ALISHER.DEV".
  - **Acceptance:** the criterion "Accurate, structured case studies" is recorded as **NOT MET**, because no case study is public. Architecture readiness is assessed separately.
- **Consequences:**
  - The public site shows no project.
  - Phase 06 builds and browser checks ran only in the scratch copy, each separately approved, with the D-014 and D-021 controls (`build.sb`, `serve.sb`, `env -i`). D-021 is not widened by this decision.
  - The unpublished CodeBilim entry is included in the server-side bundle, not in browser-delivered files.

## D-023 — Job-ready V1: one workstream, content files and no-JS navigation
- **Status:** Accepted (owner authorisation "JOB-READY V1 — EXECUTION AUTHORIZED", 2026-11-19).
- **Context:**
  - The owner needs a job-application-ready portfolio quickly.
  - The remaining essential work spans Phases 06, 07, 09, 10, 11 and 12.
- **Decision:**
  - **Workstream:** the essential remaining work is done as one approved workstream (Job-ready V1). Ordinary implementation, test and documentation tasks inside it need no per-step approval.
  - **Still separately approved:** commit, push, deploy, remote and hosting changes, and rebuilding the project's production `.next`. This keeps D-015 and D-021 in force.
  - **Scope:** no CMS, admin UI or database. CodeBilim stays outside the workstream and unpublished (D-022).
  - **Content files:** personal and site content lives in typed files under `src/content/`:
    - `profile.ts`: name, role, headline, introduction, about, experience, contact;
    - `projects.ts`;
    - `engineering.ts`;
    - `site.ts`: public URL.

    Pages derive what to show from them (`sections.ts`). Empty content hides its section and navigation link, and no placeholder text stands in for missing facts.
  - **Navigation:** the header lists only destinations with content. Under 640px the links wrap below the wordmark. This replaces the JavaScript disclosure menu suggested in `DESIGN_SYSTEM.md` and keeps D-020's "no client-side JavaScript".
  - **SEO:** `metadataBase`, canonical URLs and sitemap entries are emitted only when `site.url` is set. Canonical URLs are per page.
  - **Tests (D-013):** Vitest and Playwright are deferred beyond Job-ready V1. Verification uses type check, lint, build and scripted Chromium checks. This was approved as deferrable in the Job-ready V1 plan.
- **Consequences:**
  - Until the owner supplies content, the public site still shows only the hero, Introduction and footer.
  - Phases 07–12 are not declared complete by this decision.

## D-024 — Owner-supplied facts as the content source; CodeBilim and AdBook published
- **Status:** Accepted (owner instruction "JOB-READY V1 — WORKSTREAM 2", 2026-11-19). It supersedes the **publication** part of D-022 for CodeBilim.
- **Context:**
  - The owner supplied their positioning, experience timeline, contact details and project facts, and asked that they be used as the source of truth.
  - The CodeBilim source code is still not accessible, and no AdBook source was provided.
- **Decision:**
  - **Profile:** positioning "Frontend Developer | React | Next.js". The owner is not presented as senior. About, Experience (Edubot, Okurmen IT Academy, IT-Adis) and Contact (email, LinkedIn, GitHub) come from the owner's statement.
  - **CodeBilim:** `published: true` and `featured: true`, status "Active product", at its new domain `codebilim.com`. AdBook is also published and featured, with status "In progress", and its preview link is labelled as requiring sign-in.
  - **Stack:** only technologies stated by the owner are listed (CodeBilim: React; AdBook: Next.js). Backend technologies are not named.
  - **Smaller websites:** Tour, Lovio and Bahatactical are listed compactly as "Additional work", with no case studies and no role or stack claims. Test Okurmen is linked from the Okurmen IT Academy entry instead of being repeated. Bahatactical is listed without a link because it could not be reached on 2026-11-19.
  - **Engineering notes:** limited to owner-stated facts, namely end-to-end ownership of CodeBilim and the frontend-to-full-stack path on AdBook. No architecture, security or performance claims are made without source evidence.
  - **Screenshots:** none supplied yet. The placeholder stays, and no screenshot is invented.
- **Consequences:**
  - The facts are **owner-stated**, not independently verified from source code. `CONTENT_FACTS.md` records them as such.
  - D-022's other rules stay in force: unverified or unreachable links are not shown; images need alt text and dimensions; the same-tab rule of D-020 applies.

## D-025 — Visual upgrade: minimal client JavaScript, fixed header, Skills, icons and motion
- **Status:** Accepted (owner request "ALISHER.DEV — VISUAL & FUNCTIONAL UPGRADE", 2026-11-19). It amends D-020 ("no client-side JavaScript") and the no-JS mobile navigation of D-023.
- **Decision:**
  - **Client components:** exactly two small ones.
    - `MobileNav` (burger menu under 768px): `aria-expanded`/`aria-controls`; Escape closes and returns focus; page scroll is locked while open; the menu closes on a link, a route change or a wide viewport.
    - `Reveal` (scroll reveal): one IntersectionObserver. It never hides blocks already on screen and does nothing with `prefers-reduced-motion`.

    Everything else stays a Server Component, and no animation library is added.
  - **Header:** fixed on every screen. The page offset and in-page scroll padding match its 64px height.
  - **Skills:** `src/content/skills.ts` holds the owner's skills in three owner-stated levels (Advanced, Intermediate, Basic). "Frontend development instructor" is shown with Experience, not as a skill.
  - **Icons:** a local inline-SVG set (`Icon.tsx`, one stroke style, no dependency). Mail, GitHub and LinkedIn follow Feather outlines (MIT); skill icons are generic category icons, not brand logos. No Vercel profile link is shown, because none was supplied.
  - **Motion:** only `opacity`/`transform` (hero entrance, page fade, scroll reveal, hover lifts, burger and menu transitions); all of it is off with reduced motion.
  - **Hero illustration:** the owner's `Coding.gif` (150×150, transparent, 614 KB) is kept as the fallback. An animated WebP (274 KB, alpha kept) is served first, and a still frame (2.8 KB) for reduced motion. Its size is fixed, so there is no layout shift. WebM/MP4 were not used because they lose transparency.
  - **Role text:** the role is "Frontend Developer"; React and Next.js appear in Skills (owner request).
  - **Project images:** they live in `public/images/projects/<slug>/` and are referenced as `/images/projects/<slug>/<file>`.
  - **Update (owner request, 2026-11-19):**
    - **Hero:** the illustration is a 300px animated WebP prepared at 2× from the 150px GIF (Lanczos, 53 frames, 302 KB), shown up to 380px on desktop. The GIF stays as fallback.
    - **About:** the section shows the owner's `icon.svg` illustration (My-Portfolio-V2) beside the text, with a typing animation on its screen. It is served as an animated WebP (960px, 28 KB), with a GIF fallback (480px) and a still frame for reduced motion.
- **Consequences:**
  - The site now ships a small amount of client JavaScript.
  - *Update (D-026):* the burger is used under 1024px (was 768px), so the navigation and the language switcher fit in every language.
  - `DESIGN_SYSTEM.md`'s mobile disclosure guidance is now implemented, except focus trapping: the menu covers the page and closes with Escape, but Tab is not trapped.

## D-026 — Three languages (en, ru, ky), brand skill logos, footer project links
- **Status:** Accepted (owner request "Additional Upgrade: Skill Logos, Footer Projects & Multilingual Support", 2026-11-19). The owner did not fix a default language and asked for a proposal.
- **Languages and routing:**
  - Every page lives under `/en`, `/ru` or `/ky`: `app/[locale]/…` with a per-language root layout and `<html lang>`, generated statically.
  - `src/proxy.ts` (Next 16 "proxy", formerly middleware) redirects unprefixed URLs, such as `/` and old links like `/projects`, with 307 to the remembered language (cookie `NEXT_LOCALE`), else the browser's preferred language, else the default. It also sets the cookie whenever a language URL is opened, so the choice persists.
  - **Default `en` (proposal):** the site was English, international employers read English, and Kyrgyz and Russian visitors are routed by their browser language. Changing it is a single constant (`defaultLocale` in `src/i18n/config.ts`).
  - Unknown paths under a language hit `app/[locale]/[...rest]` and the language's 404. `global-not-found` was not used, because it needs a `next.config.ts` change.
  - **404 title:** `not-found` gets no params, so it reads the language from the URL and sets the tab title on the client.
    *Superseded by D-027: the title now comes from server-side `generateMetadata`.*
- **Translations:**
  - Interface text lives in `src/i18n/dictionaries.ts`. English defines the shape, so a missing `ru`/`ky` key fails the type check.
  - Content files hold `{ en, ru, ky }` side by side (`Localized<T>`). Facts, dates and numbers are identical in all languages, and month names are localized.
  - Product and brand names are not translated.
- **SEO:** localized title, description, `og:locale`/alternates. Once `site.url` is set, there are also per-language canonical URLs, `hreflang` alternates with `x-default` and a sitemap of all languages.
- **Switcher:** `KY / RU / EN` in the header on every screen (a small client component that reads the current path). It links to the same page in the other language.
  *Superseded by D-027: a native select with full language names.*
- **Skill logos:** official marks from Simple Icons v16.38.0 (CC0), copied as path data into `brandIcons.ts`; no dependency.
  - Brand colours too dark for the theme (Next.js, GitHub, Vercel) are shown in the primary text colour.
  - Simple Icons has no separate CSS3 mark, so CSS and CSS3 both use the current CSS logo.
  - Concepts without a brand (semantic HTML, Flexbox/Grid, responsive layout, DOM, events, modules, REST API, web programming) keep neutral icons.
- **Footer:** the case-studies column also lists Tour, Lovio and Bahatactical as external links, with an icon and a screen-reader note.
  - Bahatactical is linked at the owner's explicit request although `bahatactical.com` had no DNS record on 2026-11-19. This overrides D-024's "not shown while unreachable" for this link, and the same link now appears in Additional work.
- **Consequences:**
  - The site now needs a server for the proxy; the pages themselves stay static. Vercel supports this without configuration.
  - Old unprefixed URLs keep working through the redirect.

## D-027 — Hero copy, additional-work cards, language select, project covers, server-side 404 metadata
- **Status:** Accepted (owner: "Phase 0 Decisions + Implementation Instructions" and `APPROVE PHASE 1`, 2026-11-19).
- **Hero:** two lines, owner-approved in all three languages:
  - EN «I build web products — / from idea to launch.»;
  - RU «Разрабатываю веб-продукты — / от идеи до запуска.»;
  - KY «Веб-продуктуларды идеядан баштап / ишке киргизүүгө чейин иштеп чыгам.» ("продуктуларды", consistent with the rest of the site).
- **Additional work:**
  - `AdditionalWork` gains optional `description`, `role`, `kind` (`commission` / `teamPractice` / `collaboration`), `stack` and `unavailable`. Items with a description are shown as short cards (type, title, description, role, confirmed stack, "Visit site" link, status). The others stay a compact link list. None gets a case study.
  - **Bilim Ordo:** commission; Frontend Developer in a team of four; no backend was used. Stack React / Create React App, from the site's own meta tag.
  - **Online Shop:** team TypeScript practice with one other frontend developer, not a commission. Features listed are only those visible on the site. Stack React, TypeScript, Vite, from the page title and the owner.
  - **anonymous.org:** two-person collaboration; the owner did the frontend and a partner did the backend. Marked "Deployment currently unavailable" in all three languages, on the card and in the footer, and the link stays. Stack and product description were not supplied, so neither is shown.
  - The intro line changed from "built to order" to "Commissions, team projects and smaller websites", because not all items are commissions.
- **Footer:** the column heading "Case studies" became "Projects" (`footer.projectLinks`). It lists CodeBilim and AdBook (case studies), then six external links. anonymous.org carries a visible "unavailable" note.
- **Language switcher:** a native `<select>` with full names (Кыргызча / Русский / English) and a visually hidden label. It has a visible focus ring and opens the system picker on phones. Choosing a language opens the same page in that language through the router, and the proxy cookie remembers it. Without JavaScript, `<noscript>` links do the same job. Replaces the `KY / RU / EN` links of D-026.
- **Covers:**
  - The owner's screenshots, with the macOS browser frame cropped (x 116–2987, y 256–1559 of 3104×1796), are served as WebP 1600×726 in `public/images/projects/{codebilim,adbook}/cover.webp` (37 KB and 21 KB).
  - The originals were moved, unchanged (same SHA-256), to `assets/originals/`, so they are no longer publicly served.
  - The AdBook cover, its sign-in page, is **temporary** until the owner supplies a product screenshot.
- **404 metadata:**
  - The `[...rest]` catch-all and the case-study page now return a localized title, description and `robots: noindex, follow` from `generateMetadata` (`notFoundMetadata` in `src/content/site.ts`).
  - The case-study route uses `dynamicParams = true`, so unknown slugs reach that code; it still calls `notFound()`.
  - The client-side `document.title` effect in `not-found.tsx` was removed.
  - **Limitation found:**
    - Next 16 sends every `notFound()` response under the `[locale]` root layout as an error shell (`<html id="__next_error__">`): no `lang`, and the layout's default `<title>` and description in the raw HTML. The 404 metadata reaches the page in the RSC payload and is applied in the browser.
    - An experiment in the scratch copy confirmed this also happens with a nested server `not-found.tsx`, so it is not specific to this code.
    - The HTTP status is 404 and the raw HTML carries `noindex`.
    - A full fix needs `global-not-found` (`experimental.globalNotFound` in `next.config.ts`, which is not to be changed) or a different root-layout structure. It is left for an owner decision.
- **Not changed:** `site.url` stays unset (no invented domain); canonical, hreflang and sitemap entries remain omitted until it is set.

## D-028 — Experience highlights, uniform additional-work cards, footer project links without icons
- **Status:** Accepted (owner: "Phase 2: Experience, Additional Work & Footer Visual Fixes", 2026-11-19).
- **Experience:**
  - From 1024px, the list is on the left (7/12) and a "Key highlights" block is on the right (5/12, sticky under the header). Below 1024px the block follows the list: three columns on tablet, one on mobile.
  - The block repeats only owner-supplied facts already in the experience entries (`profile.keyHighlights`):
    - 10, the team the owner led as Team Lead at Edubot;
    - 180+, students taught at Okurmen IT Academy;
    - "Programming education", instructor at Okurmen IT Academy and IT-Adis.

    No new claims.
  - Chosen over two columns of entries: three entries of very different length would leave uneven columns, and the right side now carries the owner's most important numbers.
- **Additional work:**
  - All six items use one card design: the same padding, border, radius, type and hover (border and background), and the whole card is clickable.
  - In each card, the type (or "Website"), the title, the description, the role and the stack appear only when known. The site address and the link sit at the bottom, so cards in a row line up; the grid stretches them to equal height per row.
  - Tour, Lovio and Bahatactical get no invented role, stack or description.
  - **Bahatactical:** `bahatactical.com` again had no DNS record on 2026-11-19, so it is marked `unavailable`: a status badge, muted dashed link text "Link (currently unavailable)", and a note in the footer.
  - External links keep opening in the same tab (D-020). There is no `target="_blank"`, so `rel="noopener"` is not needed.
- **Footer:** the external-link icons next to the "Projects" links were removed. The screen-reader note "(opens the project site)" stays. The icons of the contact links (Email, LinkedIn, GitHub) are unchanged.

## D-029 — Footer without status notes, Tour/Lovio/Bahatactical details, larger mobile hero image
- **Status:** Accepted (owner request, 2026-11-19).
- **Footer:** the "currently unavailable" notes under anonymous.org and Bahatactical were removed. The status stays on their cards in Additional work. This supersedes D-027 and D-028 on footer notes.
- **Tour, Lovio, Bahatactical (owner-stated):** commissions the owner built alone, all with Firebase. They now show the type "Commission", the role "Built on my own" and a stack:
  - **Tour:** React, Vite (from its page title "Vite + React") and Firebase;
  - **Lovio** and **Bahatactical:** Firebase only.
  - The descriptions of Tour and Lovio describe only what their pages showed on 2026-11-19.
  - Bahatactical could not be opened (no DNS record), so its description repeats the owner's statement only. What the site does is **UNKNOWN**.
- **Hero image on phones:** the width rule changed from `clamp(180px, 50vw, 280px)` to `clamp(200px, 64vw, 300px)`: 250px instead of 195px at 390px, and 300px on tablets. The asset is 300px, so it is never upscaled beyond its file.
