# Release Checklist — Job-ready V1

How to add your own content and publish the portfolio. All content lives in typed files under `src/content/`; there is no CMS or admin page. Empty fields hide their section, so nothing appears until you add real facts.

## Status (2026-11-19, updated for D-027)
- **Done:** profile, About, Experience, Contact, CodeBilim, AdBook, Additional work and Engineering notes are filled in from your supplied facts.
- **Still open:**
  - [x] Project screenshots for CodeBilim and AdBook (2026-11-19, D-027; originals in `assets/originals/`).
  - [ ] AdBook: replace the temporary cover (sign-in page) with a real product screenshot.
  - [ ] anonymous.org: shown as "Deployment currently unavailable". When the server is back, remove `unavailable: true` in `src/content/projects.ts`; to add its stack or description, supply them first.
  - [ ] Read the Russian and Kyrgyz texts of Bilim Ordo, Online Shop and anonymous.org.
  - [ ] `site.url` once hosting is decided.
  - [ ] Bahatactical: it is linked at your request but marked unavailable, because `bahatactical.com` did not resolve on 2026-11-19. When it works again, remove `unavailable: true` in `src/content/projects.ts`, or remove the `url`.
  - [ ] Open your LinkedIn link once yourself; automated checks are blocked by LinkedIn.

## Languages (D-026)
- The site has three languages: `/en`, `/ru` and `/ky`. `/` and other unprefixed links redirect to the visitor's saved language, else the browser language, else English (`defaultLocale` in `src/i18n/config.ts`).
- **Interface text** (buttons, headings, labels): `src/i18n/dictionaries.ts`. Change a word in all three objects (`en`, `ru`, `ky`); the type check fails if a key is missing.
- **Content** (profile, projects, engineering, skill names): every text is written as `{ en: '…', ru: '…', ky: '…' }` next to each other. When you add content, fill all three languages and keep the facts identical.
- **Dates:** experience dates are `'YYYY-MM'`; month names are translated automatically.

## 1. Add your content

### Profile — `src/content/profile.ts`
- `about`: 2–4 short paragraphs, one string each.
- `experience`: one object per role:
  ```ts
  { organization: '…', role: '…', start: '2024', end: '2025', location: '…', summary: '…', highlights: ['…'] }
  ```
  Leave out `end` for a current role (shown as "Present"). `location`, `summary` and `highlights` are optional.
- `keyHighlights`: the "Key highlights" block beside Experience (D-028). Each item has a `value` (a number such as `'180+'`, or `{ en, ru, ky }` text) and a `label` in all three languages. Use only facts already stated in `experience`.
- `contact.email` and `contact.links`: for example `{ label: 'GitHub', href: 'https://github.com/…' }`. Use public URLs only.
- `role` and `headline` are already filled with your approved copy. Change them only if your positioning changes.

### Projects — `src/content/projects.ts`
Add one object to the `projects` array per project:
```ts
{
  slug: 'my-project',            // URL: /projects/my-project
  title: 'My Project',
  published: true,               // false keeps it hidden everywhere
  featured: true,                // true also shows it on the home page
  summary: 'One or two sentences.',
  liveUrl: 'https://…',          // only if it is public and works
  githubUrl: 'https://…',        // only if the repository is public
  image: '/images/projects/my-project/cover.webp',
  imageAlt: 'What the screenshot shows',
  imageWidth: 1600,
  imageHeight: 1000,
  gallery: [{ src: '/images/projects/my-project/02.webp', alt: '…', width: 1600, height: 1000 }],
  sections: [{ id: 'role', title: 'My role', paragraphs: ['…'] }],
}
```
- **Screenshots:** crop the browser frame first and keep full-size originals outside `public/` (e.g. `assets/originals/`), because everything in `public/` is publicly served. Put the site images in `public/images/projects/<slug>/`, where `<slug>` is the project's `slug`. Name them `cover.webp` (main) and `02.webp`, `03.webp`, … (gallery); PNG and JPG also work. Reference them from the site root without `public`, e.g. `/images/projects/codebilim/cover.webp`. Write each image's real pixel width and height. Use your own screenshots only.
  - Example for CodeBilim: copy the file to `public/images/projects/codebilim/cover.webp`, then add to the CodeBilim object `image: '/images/projects/codebilim/cover.webp', imageAlt: 'CodeBilim home page', imageWidth: <px>, imageHeight: <px>`.
- **Image fields:** `image`, `imageAlt`, `imageWidth` and `imageHeight` go together; the type check fails if one is missing.
- **Optional parts:** without an image, the "Project screenshot pending" placeholder is shown. Case-study `sections` are optional: add only what you can state factually.
- **Additional work:** add items to `additionalWork`. They are never case studies.
  - Every item is a card of the same design (D-028). Only `title` is required; the card shows the address and a "Visit site" link when `url` is set.
  - Optional fields:
    - `description` (all three languages);
    - `role` (all three languages);
    - `kind`: `'commission'`, `'teamPractice'` or `'collaboration'`;
    - `stack` (confirmed technologies only);
    - `unavailable: true`, which shows "Deployment currently unavailable" on the card (not in the footer, D-029).
  - Every item with a `url` is also listed in the footer's "Projects" column.
- **Optional project fields:** `status` ("Active product", "In progress" or "Completed"), `role`, `stack` (confirmed technologies only) and `liveLabel` (link text).

### Skills — `src/content/skills.ts`
- Add a skill to the right level group: `advanced`, `intermediate` or `basic`. It appears on the site automatically.
  - With a brand logo: `{ name: 'React', logo: 'react' }`. Logos available: the keys in `src/app/_components/brandIcons.ts`. To add a new brand, copy its path and colour from simpleicons.org into that file.
  - Without a brand: `{ name: { en: 'Responsive layout', ru: 'Адаптивная вёрстка', ky: 'Адаптивдүү верстка' }, icon: 'devices' }`.
- To change a level, move the object to another group.
- Available `icon` names are the keys in `src/app/_components/Icon.tsx`, for example `code`, `brush`, `grid`, `braces`, `atom`, `layers`, `server`, `database`, `terminal`, `globe`, `branch`, `github` and `triangle`.

### Engineering — `src/content/engineering.ts`
- Add short notes about real technical decisions:
  ```ts
  { id: 'state', title: '…', summary: '…', projectSlug: 'my-project' }
  ```
- The case-study link appears only if that project is published.

### Public URL — `src/content/site.ts`
- After hosting is chosen, set `url: 'https://your-domain'` with no trailing slash.
- This enables canonical URLs, `metadataBase` and the sitemap.

## 2. Check before publishing
- [ ] Type check, lint and production build pass. The agent runs these in the sandboxed scratch copy.
- [ ] Every page in the browser at desktop and mobile width: home, `/projects`, each case study, and a 404 URL.
- [ ] Every external link opens the right page; the contact email is correct.
- [ ] No placeholder or fixture text remains; every statement is true.
- [ ] No secrets are in the repository. The app needs no environment variables.
- [ ] Optional: view the site once on your own phone.

## 3. Publish (owner-controlled; each step needs your explicit approval)
1. Create a GitHub repository, private or public.
2. Approve adding the remote and pushing `main`.
3. In Vercel: **Add New → Project → import the repository**.
   - Framework preset: Next.js.
   - Build command: `next build` (default).
   - No environment variables are needed.
   - Node version: 20.9 or later (`package.json` → `engines`).
4. After the first deploy:
   - set `site.url` to the deployment URL or your domain;
   - commit, push and let Vercel rebuild;
   - check `/robots.txt`, `/sitemap.xml` and the pages again.
5. Optional: add a custom domain in Vercel (**Settings → Domains**), then update `site.url`.

## Known limitations (Job-ready V1)
- Tested in Chromium only (scripted). Safari, Firefox, real devices and screen readers are not tested.
- No automated test suite (D-013, D-023).
- No Open Graph image. Social previews show text only.
- 404 responses: the raw HTML is Next's error shell, with the default title and no `lang`. The localized 404 title is applied in the browser, and the status (404) and `noindex` are correct (D-027).
