# Content Facts and Evidence

Keep owner-provided context separate from facts independently verified in project artifacts. Do not publish assumptions as facts.

## Owner-provided project identity
- Portfolio name: ALISHER.DEV.
- Owner name: Alisher.
- Profession: Frontend Developer.
- Initial positioning copy supplied: “Building digital experiences. Engineering thoughtful solutions.”
- Supporting copy supplied: “Frontend developer focused on building meaningful digital products through thoughtful engineering, clean architecture, and purposeful design.”

These are supplied content directions; confirm final copy during the content phase.

## CodeBilim — supplied starting context, not independently verified
- IT learning platform, independently built by owner.
- React-based frontend.
- Firebase Authentication, Firestore Database, Firestore Security Rules.
- Admin / Teacher / Student roles.
- REST API and backend logic.
- Unit, integration, and E2E testing work.
- Responsive interface and Vercel deployment.
- Live reference: https://codebilim-phi.vercel.app
- Repository reference: https://github.com/Alisher004/codebilim
- Previous audit reportedly identified incomplete student learning flows and potential security/deployment risks.
- Do not assume Google Sign-In, all student flows, test suites, or deployed functionality work until verified.

## CodeBilim — reference checks (Phase 06)
- **Repository URL (2026-11-18, P6-C):**
  - An unauthenticated `git clone --depth 1` of `https://github.com/Alisher004/codebilim` stopped with a sign-in prompt (exit 128).
  - The repository was **not reachable without sign-in** at that time. It cannot be told whether it is private, renamed, removed or at a different URL.
  - No source code was inspected.
- **Live URL:** not checked (**NOT VERIFIED**).
- **Owner's role:** the owner states that they built CodeBilim alone. This is owner-stated and **NOT VERIFIED**.
- **Result:** no CodeBilim fact above is verified. CodeBilim is unpublished in the portfolio (D-022).

## Verified by local workspace inspection
- Initial project workspace was empty.
- No project screenshots or other project-specific image assets were present.
- No Git repository was initialized in the workspace.
- Available tools: Node.js v24.13.0, npm 11.6.2, Git 2.50.1 (Apple Git-155); pnpm/Yarn/Bun unavailable.
- Re-inspected 2026-11-14 (Phase 00 governance update): macOS 26.3.1 on arm64; Homebrew 7.0.4 and Python 3.14.3 available; GitHub CLI (`gh`) and Vercel CLI not installed; global Git user name/email are configured (values not recorded here).
- Workspace is no longer empty: planning/design documents, a draft app shell (`src/app/`), config files, and a partial, non-functional `node_modules/` exist (see `DECISIONS.md` D-008).

## Missing owner facts (do not invent)
- Professional experience, employers, dates, and responsibilities.
- Other projects and the owner’s specific contribution to each.
- Education, awards, or certifications if intended for publication.
- Contact email and verified social/profile links.
- Project screenshots and any permissions/attribution details for assets.
- Which project outcomes, test evidence, deployment state, and feature details can be publicly stated.

Request only facts needed for the content being completed, at the relevant approved phase.
