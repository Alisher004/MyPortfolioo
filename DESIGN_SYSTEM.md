# ALISHER.DEV — Design System Specification

**Status:** Phase 03 design specification, ready to guide later implementation. This document defines tokens and component rules; it does not contain application code.

## 1. Principles
- Follow `VISUAL_DIRECTION.md`: dark editorial, Swiss-inspired grid, deliberate whitespace, strong type, and real project work as the visual focus.
- Use the exact owner-supplied colors and font families. Semantic roles may refer to those values but must not alter them.
- Prefer typography, alignment, and fine rules over card chrome, shadows, gradients, or decorative effects.
- Use lime as a focused signal for key actions, links, focus, and small metadata accents.
- A component must work with keyboard, touch, reduced motion, and without hover.
- Do not create screenshot-like placeholders that could be mistaken for product evidence.

## 2. Color tokens

| Token | Value | Intended use |
|---|---|---|
| `color.background.primary` | `#090909` | Main page canvas |
| `color.background.secondary` | `#111111` | Alternate section bands or navigation backdrop |
| `color.surface` | `#181818` | Inputs, selected/raised content surfaces when a surface is needed |
| `color.text.primary` | `#F5F5F0` | Main headings and body copy |
| `color.text.secondary` | `#929292` | Supporting copy and nonessential metadata |
| `color.border` | `#292929` | Dividers, field outlines, subtle boundaries |
| `color.accent.primary` | `#C6FF4D` | Primary action, active/focus emphasis, selected details |
| `color.accent.muted` | `#789B38` | Secondary accent for restrained labels or decorative rules |

Do not use lime as a large background field. Do not add semantic red/green status colors unless a real interaction requires them; status must also be conveyed with text and shape.

### Contrast notes
Calculated relative luminance contrast ratios for supplied foreground colors against the three dark backgrounds:

| Foreground | `#090909` | `#111111` | `#181818` |
|---|---:|---:|---:|
| Primary text `#F5F5F0` | 18.21:1 | 17.27:1 | 16.24:1 |
| Secondary text `#929292` | 6.40:1 | 6.07:1 | 5.71:1 |
| Primary accent `#C6FF4D` | 16.89:1 | 16.02:1 | 15.06:1 |
| Muted accent `#789B38` | 6.21:1 | 5.88:1 | 5.53:1 |

These calculations indicate the specified text/accent colors contrast well with the specified dark surfaces. They do not replace checking real rendered states, text size, opacity, images, focus indication, or non-text component boundaries during implementation and quality review. Border color is structural, not text color.

## 3. Typography

| Role | Family | Use |
|---|---|---|
| Display | Manrope | Hero, page/project titles, major section headings |
| Body and UI | Inter | Paragraphs, navigation, buttons, labels, forms |
| Monospace | JetBrains Mono | Small technical metadata, section indices, verified stack labels |

### Type scale
Use a 1.25 modular progression as a reference, with fluid sizes for display text and comfortable line lengths.

| Token | Size guidance | Line height | Typical use |
|---|---:|---:|---|
| `type.eyebrow` | 0.75rem / 12px | 1.4 | Section index, category, short label |
| `type.caption` | 0.875rem / 14px | 1.5 | Fine metadata, field helper text |
| `type.body.small` | 0.9375rem / 15px | 1.6 | Dense supporting copy |
| `type.body` | 1rem / 16px | 1.65 | Default reading text and UI |
| `type.lead` | 1.25rem / 20px | 1.5 | Introductory text |
| `type.heading.3` | 1.5625rem / 25px | 1.2 | Subsection heading |
| `type.heading.2` | 2rem / 32px | 1.15 | Section title |
| `type.heading.1` | 2.5rem / 40px | 1.08 | Page/project title |
| `type.display` | 3–6.5rem / 48–104px fluid | 0.98–1.05 | Responsive homepage statement |

Use weight to establish hierarchy: regular body text, medium UI/labels, and semibold display headings. Avoid setting long paragraphs in monospace or using uppercase tracking for all copy. Keep paragraph line length around 60–70 characters where layout permits. On mobile, clamp display sizes to prevent clipping and preserve intentional line breaks.

## 4. Spacing and sizing
Use a 4px base unit and an 8px dominant rhythm.

| Token | Value |
|---|---:|
| `space.1` | 4px |
| `space.2` | 8px |
| `space.3` | 12px |
| `space.4` | 16px |
| `space.6` | 24px |
| `space.8` | 32px |
| `space.12` | 48px |
| `space.16` | 64px |
| `space.20` | 80px |
| `space.24` | 96px |
| `space.32` | 128px |

Use smaller values inside controls and metadata; reserve 64–128px vertical rhythm for major desktop section changes, scaling down intentionally on mobile. Do not add blank space where it separates related content without a reason.

## 5. Grid and responsive layout

### Breakpoint guidance
- Small/mobile: below 640px.
- Large mobile/small tablet: 640–767px.
- Tablet: 768–1023px.
- Desktop: 1024–1279px.
- Wide desktop: 1280px and above.

Treat these as layout transition points, not device assumptions. Components should remain fluid between them.

### Containers and columns
- Wide site container: maximum 1240px, centered; use 20–24px gutters on desktop.
- Tablet gutters: 24–32px based on available width.
- Mobile gutters: 20px, with 16px only at very narrow widths when needed.
- Desktop editorial grid: 12 columns with consistent gutters; common project composition uses 5/7 or 4/8 splits.
- Tablet: collapse to 8 or 6 columns and reduce offsets.
- Mobile: one column, readable content measure, and intentional stacking.
- Long case study text: constrain to approximately 68ch; images and diagrams may extend into the wider content frame.

Keep horizontal overflow out of normal page content. Technical diagrams must have a mobile explanation or a readable horizontal-scroll affordance where they cannot be reflowed.

## 6. Borders, radius, and elevation
- Use 1px solid `#292929` for section rules, field borders, and dividers.
- Prefer square corners. Use 2–4px radius only for controls or media edges where it improves usability; avoid pill-shaped cards and overly rounded surfaces.
- Do not use shadows as a default separation technique. If a floating menu needs distinction, use the specified surface plus border; any minimal shadow is implementation-specific and should remain barely perceptible.
- No gradients or glass effects are part of the base system.

## 7. Component rules

### Navigation
- Desktop: compact identity and six text links, arranged on the shared container/grid.
- Active link: clear text/accent state plus a non-color cue such as an underline or marker.
- Mobile: disclosure button with accessible name and expanded state; menu items remain ordinary links. Support Escape to close, focus visibility, and predictable focus return.
- Navigation must work without scroll-based animation and remain usable with keyboard and touch.

### Buttons and links
- **Primary button:** lime fill `#C6FF4D`, dark text `#090909`; use for the single most important action in a local context.
- **Secondary action:** text link or transparent button with primary text and a fine underline/border cue.
- **Inline link:** primary accent with underline or another persistent distinction; hover may strengthen the underline but must not be the only affordance.
- Minimum interactive target: 44×44 CSS px where practical, especially for mobile controls.
- Provide hover, active, focus-visible, and disabled states. Disabled state must remain legible and cannot rely only on reduced opacity.

### Forms
- Field label remains visible above the control; placeholder text is supplementary, never a replacement label.
- Use `#181818` surface and `#292929` border; text `#F5F5F0`, helper text `#929292`.
- Focus-visible: clear 2px primary-accent outline with offset; do not remove browser focus without a replacement.
- Validation messages identify the field and explain correction in text; associate them programmatically. Do not communicate error through color alone.
- Submit, loading, success, and error states need clear feedback. Only create a contact form if a real delivery mechanism is chosen; otherwise use verified direct contact links.

### Project feature and metadata
- Avoid generic repeated cards. Use editorial rows/feature compositions with a clear title, short purpose, category, verified stack, owner role, status, and links.
- Keep status explicit in words. Do not infer “live”, “complete”, or “in progress” from a URL alone.
- Genuine screenshots preserve meaningful UI and aspect ratio. Missing screenshots use a clearly labeled neutral placeholder, never a synthetic product image.

### Case study and technical content
- Use a stable article hierarchy and readable body measure. Separate narrative from small monospace metadata.
- Diagrams need labels, legend where needed, and equivalent textual explanation. Only show verified architecture.
- Code blocks may scroll horizontally but must preserve readable font size and have a label/context.

## 8. States and accessibility
- Text contrast is documented above; verify actual rendered foreground/background pairs during implementation.
- Focus-visible indicator: 2px `#C6FF4D` outline with 2px offset against dark surfaces. Never rely on color alone for active, error, or status state.
- Hover must have a focus equivalent. Touch behavior must not depend on hover.
- Respect semantic heading order, visible labels, link/button distinctions, and reduced-motion preferences.
- Use `aria-expanded` and control relationships for disclosure navigation; announce state through native semantics.
- Ensure zoom/reflow at narrow widths without loss of content or two-dimensional scrolling for ordinary text.
- Avoid flashing, auto-playing motion, forced scroll, and motion that obscures focus.

## 9. Motion tokens

| Token | Duration | Use |
|---|---:|---|
| `motion.fast` | 120ms | Press/hover color and underline feedback |
| `motion.standard` | 180ms | Control and navigation state changes |
| `motion.reveal` | 280ms | Small content/image reveal when it adds orientation |

Use a restrained ease-out for entering and a simple ease-in-out for state transitions. Translate no more than about 8px for subtle reveals. Keep content visible if animation is unavailable. Under `prefers-reduced-motion: reduce`, remove nonessential reveals and smooth scrolling; preserve immediate state changes and all content. Avoid parallax, looping, and scroll-jacking.

## 10. Image and asset policy
- Assume no project imagery until screenshots are supplied by the owner.
- Project screenshots are evidence: preserve important interface details, use consistent aspect ratios, and do not overcrop.
- A missing asset gets a neutral CSS/SVG typographic placeholder labeled “Project screenshot pending” or equivalent.
- Do not use AI-generated interfaces, fake screenshots, stock product imagery, or decorative graphics that imply an unverified product feature.
- Font files and licensing/source will be decided during application foundation; family names remain Manrope, Inter, and JetBrains Mono.

## 11. Implementation handoff checklist
- [ ] Map semantic color, typography, spacing, layout, and motion tokens to implementation variables.
- [ ] Preserve all exact palette values.
- [ ] Check key color pairings in real component states.
- [ ] Review layouts at mobile, tablet, desktop, and wide desktop widths.
- [ ] Check keyboard navigation, focus visibility, form labels/errors, and touch target size.
- [ ] Verify reduced-motion behavior and image placeholders.

This checklist is for later approved implementation and quality phases; no application has been started in Phase 03.
