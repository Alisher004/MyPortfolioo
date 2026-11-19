# Release Checklist — Job-ready V1

How to add your own content and publish the portfolio. All content lives in typed files under `src/content/`; there is no CMS or admin page. Empty fields hide their section, so nothing appears until you add real facts.

## Status (2026-11-19)
- **Done:** profile, About, Experience, Contact, CodeBilim, AdBook, Additional work and Engineering notes are filled in from your supplied facts.
- **Still open:**
  - [ ] Project screenshots for CodeBilim and AdBook (see "Projects" below).
  - [ ] `site.url` once hosting is decided.
  - [ ] The Bahatactical link: add `url` in `additionalWork` when the site is reachable again.
  - [ ] Open your LinkedIn link once yourself; automated checks are blocked by LinkedIn.

## 1. Add your content

### Profile — `src/content/profile.ts`
- `about`: 2–4 short paragraphs, one string each.
- `experience`: one object per role:
  ```ts
  { organization: '…', role: '…', start: '2024', end: '2025', location: '…', summary: '…', highlights: ['…'] }
  ```
  Leave out `end` for a current role (shown as "Present"). `location`, `summary` and `highlights` are optional.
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
  image: '/projects/my-project/cover.png',
  imageAlt: 'What the screenshot shows',
  imageWidth: 1600,
  imageHeight: 1000,
  gallery: [{ src: '/projects/my-project/2.png', alt: '…', width: 1600, height: 1000 }],
  sections: [{ id: 'role', title: 'My role', paragraphs: ['…'] }],
}
```
- **Screenshots:** put them in `public/projects/<slug>/` and use your own screenshots only.
- **Image fields:** `image`, `imageAlt`, `imageWidth` and `imageHeight` go together; the type check fails if one is missing.
- **Optional parts:** without an image, the "Project screenshot pending" placeholder is shown. Case-study `sections` are optional: add only what you can state factually.
- **Smaller sites:** add them to `additionalWork` (title, optional `url`, optional `note`). They appear in a compact list, not as case studies.
- **Optional project fields:** `status` ("Active product", "In progress" or "Completed"), `role`, `stack` (confirmed technologies only) and `liveLabel` (link text).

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
