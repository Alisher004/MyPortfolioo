# ALISHER.DEV — Visual Research and Design Direction

## Inputs reviewed
- Owner's “Additional Master Design Specification — ALISHER.DEV”, supplied in the project brief.
- The attached master prompt and Phase 01 product brief.
- Initial workspace inspection: no project screenshots or separate visual-reference screenshots/assets were present.

No external inspiration screenshots were supplied in the workspace. This direction is therefore derived from the owner's explicit specification; it does not claim visual research or reference-image analysis that did not occur.

## Art direction
Create a distinctive dark editorial portfolio that feels like a carefully typeset engineering journal: quiet, deliberate, precise, and image-led when real project imagery is available. Pair Swiss-inspired alignment and strong typographic hierarchy with restrained technical annotations. The engineering content should be the visual substance; decoration should not imitate product interfaces or claim functionality.

The site should communicate a capable frontend developer's real work with confidence while leaving room for project limitations and growth. Its premium quality comes from composition, type, spacing, and accurate evidence rather than effects.

## Composition and layout principles
- Use a consistent centered content frame and a disciplined column grid. Let selected hero and project compositions break the grid asymmetrically while maintaining clear alignment.
- Establish hierarchy with large display type, short readable text measures, and small monospace labels for genuine metadata such as project category or section index.
- Use open space as structure. Separate sections through rhythm, alignment, and fine borders rather than a stack of rounded cards.
- Give verified owner screenshots generous, controlled presentation space. Preserve meaningful UI and the original image ratio; use a neutral labeled placeholder when no screenshot is available.
- Make project context and status legible alongside imagery. Ensure critical project details are not only conveyed inside screenshots.
- Use lime for selected emphasis and interaction states. It is a signal color, not a background theme.

## Color and typography
Use the supplied tokens without substitutions:
- `#090909` primary background
- `#111111` secondary background
- `#181818` surface
- `#F5F5F0` primary text
- `#929292` secondary text
- `#292929` borders
- `#C6FF4D` primary accent
- `#789B38` muted accent

Typography roles: Manrope for display, Inter for body and UI, JetBrains Mono for limited technical metadata. Use responsive sizes, restrained line lengths, and readable body copy. Color contrast and font loading behavior will be checked during design-system and quality phases.

## Section-level layout concepts
These are composition concepts for later implementation, not coded screens or claims about project evidence.

- **Navigation:** A compact wordmark/name at one edge and the six section links at the other, on a quiet background with a fine divider if needed. Active location should be indicated clearly and accessibly, without a large pill treatment.
- **Home hero:** A large, left-aligned two-line statement using the supplied positioning, followed by a narrow supporting paragraph and a small text-led path to selected work. Use negative space and a restrained section index or metadata label to establish editorial character; avoid invented status badges.
- **Selected projects:** A small number of substantial project features, each with clear title, purpose/category, actual role, verified stack and status. Compose text and genuine screenshot as a wide split or offset grid on larger screens; stack with copy before image on mobile. Avoid repeated thumbnail cards.
- **Engineering:** Use a concise editorial introduction followed by a small set of evidence-backed topics or decision notes. A diagram may occupy a broad column only when it explains real, verified architecture; otherwise use text and typographic hierarchy.
- **Experience:** Use a restrained timeline or aligned list only after factual roles and dates are supplied. If details are not ready, omit the content rather than showing empty rows or placeholder employers.
- **About:** Keep this human and text-led, with a readable measure and distinct subheads for what the owner builds, learns, and values if those details are confirmed. Do not add a stock portrait or invented biography.
- **Contact and footer:** End with one clear invitation and owner-confirmed contact links, then a quiet footer with site identity and useful navigation. Avoid fake availability labels or guessed social icons.
- **Case study:** Open with title, concise project purpose, role/status metadata, and a genuine project image when available. Follow with a readable single-column narrative and occasional full-width screenshots or verified diagrams. Keep implementation details, limitations, and links visible as content rather than decorative UI.

## Desktop direction
- Spacious editorial canvas with a strong top-level hero and clearly ordered navigation.
- Align text, metadata, and project imagery to a shared grid; permit deliberate asymmetry in featured work.
- Present each featured project as a substantial editorial row or composition, not an interchangeable card tile.
- Use large imagery only when genuine screenshots are available; keep descriptive text and project links discoverable independently.

## Tablet direction
- Retain the desktop hierarchy and generous text measures where space allows.
- Reduce columns and image/text offsets before they become cramped.
- Keep project name, role/status, and primary action grouped; avoid tiny metadata or squeezed multi-column text.

## Mobile direction
- Recompose into a deliberate single-column reading flow, not a shrunken desktop grid.
- Keep the hero message concise and wrap it intentionally; preserve clear hierarchy without oversized text clipping.
- Place navigation behind a keyboard-accessible mobile control when the full link list cannot fit. Provide visible focus, an announced expanded/collapsed state, and predictable close behavior.
- Stack project copy and screenshot in a deliberate order. Use full-width media with preserved content and no cropping that hides important interface details.
- Maintain comfortable page gutters, readable line lengths, and touch-sized controls. Keep project status and links visible without relying on hover.

## Interaction and motion principles
- Keep movement brief and low-amplitude: quick feedback for controls and modest reveals for content. Prefer opacity and small positional changes; avoid large travel distances. Use consistent easing and duration tokens when formalized in Phase 03.
- Use subtle opacity/position transitions for entrance and section changes only when they aid orientation.
- Keep hover and focus states consistent, immediate, and functional: underline or color emphasis, restrained image response, and clear control feedback.
- Use smooth in-page navigation only if it does not interfere with keyboard focus or browser history.
- Avoid parallax, looping motion, cursor gimmicks, animated counters, and decorative terminal effects.
- Respect `prefers-reduced-motion` by removing nonessential transitions and reveals. Core navigation and content must remain available without animation.

## Image policy
- Owner-provided screenshots are the only assumed project-specific image assets.
- Never create or use fake product screenshots, AI-generated interfaces, or stock images as evidence of a real project.
- If no screenshot exists, use a neutral typographic or CSS/SVG placeholder, clearly labeled as a placeholder.
- Keep image ratios predictable and use `object-fit`/cropping only when important UI remains visible. Prefer showing the full interface over dramatic crops.

## Elements to avoid
- Generic portfolio templates and repeated rounded-card grids.
- Excessive gradients, random color, ornamental glass surfaces, or glowing lime effects.
- Floating decoration without meaning, fake dashboards/terminal windows, fake statistics, and unverified technical diagrams.
- Hover-only information or animation that blocks access to content.

## Direction summary
A restrained dark editorial system with precise type, generous space, strong project storytelling, and lime used as a functional accent. Real work is the visual focus; the layout and motion support it. The desktop is spacious, tablet progressively simplifies, and mobile is recomposed for reading and touch.
