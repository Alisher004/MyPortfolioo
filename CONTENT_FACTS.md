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
  *Superseded 2026-11-19 by D-024; see the next section.*

## Owner-supplied facts — Job-ready V1 (2026-11-19)
The owner supplied the facts below as the source of truth for the portfolio. They are **owner-stated**: none was verified from source code. Link reachability was checked on 2026-11-19 with HTTP requests, with no sign-in or personal data.

- **Positioning:** "Frontend Developer | React | Next.js". The owner is growing toward senior-level work and is not presented as senior.
- **Experience:**
  - Edubot, Sep 2024 – Jan 2025: joined as an intern; Team Lead from the second month; led a team of 10.
  - Okurmen IT Academy, Jan 2025 – Aug 2026: programming / IT instructor; taught more than 180 students; some former students found IT jobs or freelance work (owner's report).
  - IT-Adis, Aug 2026 – Nov 2026: programming instructor.
- **CodeBilim** (`codebilim.com`, active and evolving):
  - created independently; React frontend; the owner also built the backend;
  - the owner bought and connected the domain and set up Google indexing;
  - courses in programming fundamentals, frontend, Python, Django and databases, mainly in Kyrgyz and Russian, with free and paid content; more are planned.
- **AdBook** (`adbook-mu.vercel.app`, in progress, not in production): a social network for book lovers built with Next.js; the owner first built the frontend alone and now leads both frontend and backend.
- **Smaller websites:** Tour, Test Okurmen, Lovio and Bahatactical. Role and stack are not stated.
- **Contact:** email, LinkedIn and GitHub as supplied by the owner (values in `src/content/profile.ts`).

**Link checks (2026-11-19):**

| Link | Result |
|---|---|
| `codebilim.com` | HTTP 200, title "КодБилим". The page carries a `google-site-verification` meta tag. `/robots.txt` and `/sitemap.xml` return the app's HTML page, not robots or sitemap files |
| `adbook-mu.vercel.app` | HTTP 200, redirects to `/login` |
| `learning.edubot.it.com` | HTTP 200 |
| `test-okurmen.vercel.app` | HTTP 200 |
| `tour-three-phi.vercel.app` | HTTP 200 |
| `lovio-azure.vercel.app` | HTTP 200 |
| GitHub profile | HTTP 200 |
| `bahatactical.com` | Connection failed; listed without a link |
| LinkedIn | HTTP 999 (blocks automated requests); **NOT VERIFIED** and kept as supplied |

**Not yet supplied:** the portfolio's public URL. *(Project screenshots: supplied 2026-11-19, see D-027.)*

**Update 2026-11-19 (visual upgrade, owner-stated):**
- **Skill levels:**
  - Advanced: HTML5, semantic HTML, CSS, CSS3, Flexbox/Grid, responsive layout, Bootstrap, JavaScript, DOM, events, modules, REST API, React, Git, GitHub, Vercel.
  - Intermediate: TypeScript, SCSS, Next.js, Vue.js, web programming, Node.js, Firebase, Supabase, Redux.
  - Basic: Python.
- **Teaching:** frontend development instructor.
- **Role text:** shown as "Frontend Developer"; React and Next.js appear in Skills.
- **Hero illustration:** `Coding.gif` taken from the owner's repository `Alisher004/My-Portfolio-V2`.

**Update 2026-11-19 (D-026):**
- **Translations:** all facts are shown in English, Russian and Kyrgyz. The translations were written by the agent from the owner's English and Kyrgyz statements, with facts, dates and numbers unchanged. They have not yet been reviewed by the owner.
- **Bahatactical:** `bahatactical.com` had no DNS record on 2026-11-19 (re-checked). It is linked at the owner's explicit request.

**Update 2026-11-19 (D-027, owner-stated unless marked as checked):**
- **Hero:** «I build web products — from idea to launch.» in three owner-approved versions (`src/content/profile.ts`).
- **Bilim Ordo** (`okurmenpro.github.io/bilim-ordo-frontend/`):
  - a commission; the owner was Frontend Developer in a team of four and built the frontend together with the team; no backend was used. It is not presented as solo work.
  - *Checked 2026-11-19:* HTTP 200, title "Bilim Ordo", meta description "Web site created using create-react-app" (stack shown: React, Create React App). The page shows a course catalogue with categories and sign-in/registration screens.
- **Online Shop** (`online-shop-beta-ecru.vercel.app`):
  - not a commission; a TypeScript practice project built with one other frontend developer.
  - *Checked 2026-11-19:* HTTP 200, title "Vite + React + TS". The site shows a catalogue, a cart and sign-in/registration. Only these features are listed.
- **anonymous.org:**
  - a two-person project; the owner built the frontend and a partner built the backend; it was deployed earlier;
  - the server is now off because the hosting payment expired. The site shows "Deployment currently unavailable" and never presents it as live.
  - *Checked 2026-11-19:* DNS resolves; HTTPS timed out; HTTP returned 200 with an empty page.
  - **UNKNOWN:** stack and what the product does (not shown).
- **Screenshots:**
  - `codebilim.png` and `adbook.png` (3104×1796) are the owner's own browser screenshots. They were cropped to the page area and are kept unchanged in `assets/originals/`.
  - The AdBook cover is its sign-in page and is temporary.

**Update 2026-11-19 (D-028):**
- **Key highlights** reuse owner facts already recorded above: a team of 10 at Edubot; 180+ students at Okurmen IT Academy; programming instructor at Okurmen IT Academy and IT-Adis. No new facts.
- **Link re-check (2026-11-19, HTTP, no personal data):**

  | Link | Result |
  |---|---|
  | Tour | 200 |
  | Lovio | 200 |
  | Bilim Ordo | 200 |
  | Online Shop | 200 |
  | `bahatactical.com` | no DNS record; now marked unavailable |
  | `anonymous.org` | TLS error; already marked unavailable |

- **Tour, Lovio, Bahatactical:** role, stack and description are **not supplied** and are not shown.
  *Superseded 2026-11-19 (D-029):*
  - **Owner:** all three were commissions the owner built alone, with Firebase.
  - **Checked 2026-11-19:**
    - Tour is a travel-agency site (page title "Vite + React"): tour search by city, destination and dates, hot tours, a request button.
    - Lovio is an interactive greeting page ("Привет… Продолжить").
    - Bahatactical could not be opened (no DNS record); its content is **UNKNOWN**.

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
