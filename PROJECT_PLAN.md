# ALISHER.DEV — Project Plan

## Product identity
- **Name:** ALISHER.DEV
- **Type:** Personal portfolio and engineering showcase
- **Owner / profession:** Alisher, Frontend Developer
- **Primary objective:** Demonstrate frontend engineering through real projects, technical decisions, architecture, and detailed case studies.
- **Audience:** Engineering hiring reviewers (primary working audience), with potential collaborators/product teams and design/product reviewers as secondary audiences. This is a strategy proposal, not a personal fact.

## Product principles
- Make actual work and technical thinking clear without overstating experience.
- Prefer evidence, usability, accessibility, and maintainability over visual effects or complexity.
- Keep implemented and verified, implemented but unverified, planned, and known limitations distinct.
- Use genuine owner-provided project screenshots as evidence; otherwise show a neutral, clearly labeled placeholder.

## Mandatory visual direction
Dark Premium editorial engineering portfolio; minimalist Swiss-inspired composition, strong typography, generous whitespace, editorial grid, high-quality project presentation, and restrained lime accents. Do not use a generic portfolio template, excessive gradients, random colorful backgrounds, or unnecessary glassmorphism.

### Exact color tokens
| Token | Value |
|---|---|
| Primary background | `#090909` |
| Secondary background | `#111111` |
| Surface | `#181818` |
| Primary text | `#F5F5F0` |
| Secondary text | `#929292` |
| Borders | `#292929` |
| Primary accent | `#C6FF4D` |
| Muted accent | `#789B38` |

Typography: Manrope (display), Inter (body), JetBrains Mono (monospace). Use responsive hierarchy and controlled line lengths. Motion should be subtle, purposeful, and reduced when the user requests reduced motion. Mobile layouts must be intentionally designed.

## Information architecture
Planned sections: Home, Projects, Engineering, Experience, About, Contact. Project entries link to dedicated case studies. See `PRODUCT_BRIEF.md` for audience, positioning, sitemap, prioritization criteria, and success criteria; see `CONTENT_INVENTORY.md` and `CONTENT_GAPS.md` for content readiness. Case studies cover overview, motivation, goals, role, verified stack, architecture, features, challenges, trade-offs, testing, security, responsive design, actual results/status, and lessons. Do not fabricate missing content.

## Project priority
CodeBilim is the featured project based on supplied context. Validate its repository and current deployed behavior before making claims. Other projects may be added only after owner facts and evidence are available.

Starting CodeBilim references:
- Live site: https://codebilim-phi.vercel.app
- Repository: https://github.com/Alisher004/codebilim

Known starting context (unverified until inspected): IT learning platform; independently built; React frontend; Firebase Authentication and Firestore; Firestore Security Rules; Admin/Teacher/Student roles; REST API/backend logic; unit, integration, and E2E testing work; responsive UI; Vercel deployment. Previously identified incomplete student learning flows and possible security/deployment risks must be reflected honestly after verification. Never assume Google Sign-In, tests, or all deployed features work.

## Phase approval rule
Governing instructions: `CLAUDE.md` (D-007). A phase is complete only when its tasks are done, acceptance criteria are met, relevant verification has actually run, documentation is updated, and the owner has received a completion report.

Only execute the currently approved phase. Complete, verify, and document that phase, report it, then stop for explicit approval in the form `APPROVE PHASE NN`. Do not begin the next phase based on ambiguous praise or general approval. Deployment, GitHub push, publication, and commits require separate explicit authorization.

## Roadmap and acceptance criteria

### Phase 00 — Workspace Discovery and Project Control (0–5%)
**Objective:** Establish a reliable project workflow before implementation.
**Tasks:** Inspect workspace; record root/runtime/package manager/Git; note constraints; create `AGENTS.md`, `PROJECT_PLAN.md`, `PROJECT_STATUS.md`, `DECISIONS.md`, `CONTENT_FACTS.md`, and `CHANGELOG.md`.
**Acceptance:** Workspace understood; no unrelated files modified; project rules and all phases documented; no application implementation started.

### Phase 01 — Product Strategy and Content Discovery (5–12%)
**Objective:** Define audience, message, positioning, content hierarchy, navigation, missing content, project prioritization, and success criteria.
**Deliverables:** `PRODUCT_BRIEF.md`, audience definition, sitemap, content hierarchy, prioritization and success criteria; `CONTENT_INVENTORY.md`; `CONTENT_GAPS.md`; positioning statement.
**Acceptance:** Purpose and sections clear; verified facts separated from assumptions; missing facts recorded. All deliverables are documented. 

### Phase 02 — Visual Research and Design Direction (12–20%)
**Objective:** Establish a distinctive art direction from available references and the mandatory design specification.
**Tasks:** Review supplied references if any; analyze layout/type/spacing/composition/interactions; document reusable principles, desktop/mobile behavior, motion, and design proposal. If reference images are unavailable, do not invent that they were reviewed; proceed from the explicit design specification and record this constraint.
**Deliverable:** `VISUAL_DIRECTION.md`.
**Acceptance:** Coherent direction, device-specific composition, motion principles, and documented design decisions. The absence of supplied reference screenshots is recorded honestly.

### Phase 03 — Design System (20–28%)
**Objective:** Define practical reusable design foundations.
**Tasks:** Typography, color, spacing, grid, breakpoints, containers, surfaces, controls, focus/hover, navigation, forms, and motion tokens/guidelines.
**Deliverable:** `DESIGN_SYSTEM.md`.
**Acceptance:** Exact supplied palette and font roles are mapped; tokens and responsive/accessibility rules are documented consistently; implementation handoff checks are clear.

### Phase 04 — Application Foundation (28–38%)
**Objective:** Build maintainable technical foundations.
**Tasks:** Inspect project state; with owner confirmation, clean up the partial `node_modules/` (D-008) and install dependencies to produce a lockfile; initialize Git after inspection (D-009; commits/remotes/pushes need separate approval); select framework/dependencies with rationale; initialize app; configure TypeScript, styling, fonts, structure, lint/format and basic tests as appropriate; verify dev and production builds.
**Decision:** Next.js App Router, React, and TypeScript with plain CSS; omit Tailwind and an animation library unless implementation needs justify them.
**Acceptance:** App runs; production build and type checks pass; structure documented. No dependency installation before an appropriate approved phase.

### Phase 05 — Core Design Implementation (38–50%)
**Objective:** Implement core portfolio experience.
**Tasks:** Layout, navigation, hero, introduction, featured projects, engineering and experience previews, about, contact, footer, responsive behavior.
**Acceptance:** Main sections work across viewport sizes; navigation is accessible; no obvious visual/functional defects.

### Phase 06 — Projects and Case Study System (50–62%)
**Objective:** Create maintainable project storytelling.
**Tasks:** Project overview, metadata, reusable presentations, case study template and navigation, technical content, code/diagram/screenshot handling, related projects; CodeBilim from verified evidence.
**Acceptance:** Accurate, structured case studies; no fabricated outcomes; readable on mobile.

### Phase 07 — Engineering Showcase (62–72%)
**Objective:** Explain real technical decisions.
**Tasks:** Add only evidence-backed architecture/data/auth flows, decision records, engineering challenges, project timeline, or test strategy when they add explanatory value.
**Acceptance:** Understandable and accurate technical content; interactive elements work; claims supported.

### Phase 08 — Motion and Micro-interactions (72–80%)
**Objective:** Add purposeful interaction polish.
**Tasks:** Subtle transitions/reveals, navigation and project feedback, focus/hover, loading behavior, reduced-motion and mobile tuning.
**Acceptance:** Smooth, purposeful, accessible motion without undue mobile/performance cost.

### Phase 09 — Content Completion (80–86%)
**Objective:** Finalize accurate owner-approved content.
**Tasks:** Home, About, Experience, projects, CodeBilim, technologies, links, contact, copy consistency.
**Acceptance:** No accidental placeholders; personal/project facts verified; unavailable links clearly treated.

### Phase 10 — Quality, Accessibility and Testing (86–92%)
**Objective:** Verify implementation quality.
**Tasks:** Build, type, lint, test, interaction, responsive, keyboard/focus, semantics, accessibility, console checks; fix findings.
**Acceptance:** No critical known defects; required checks pass or limitations recorded; responsive/accessibility verified.

### Phase 11 — Performance, SEO and Final Polish (92–97%)
**Objective:** Prepare production-quality experience.
**Tasks:** Metadata, Open Graph, sitemap/robots/canonical as appropriate, optimize images/fonts, review bundle/loading/performance/responsive polish.
**Acceptance:** Correct SEO foundations and verified optimization; no fabricated scores.

### Phase 12 — Release Readiness (97–100%)
**Objective:** Prepare for owner-controlled launch.
**Tasks:** Final review/build, environment requirements, secret check, links/contact, deployment/GitHub instructions, docs, release checklist.
**Acceptance:** Release-ready with limitations documented and clear launch steps. Do not deploy/publish/push automatically.

## Verification discipline
Report only checks actually run and their real outcomes. Run tests and checks when the acceptance criteria of the approved phase require them, or when the owner asks. Record unverified claims and blocked checks plainly.
