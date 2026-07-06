# Project 1 — Responsive Frontend Interface

DecodeLabs Full Stack Internship

A responsive personal developer portfolio page built with **pure HTML5, CSS3, and vanilla JavaScript** — no frameworks, as required by the brief.

## Files

- `index.html` — semantic HTML5 structure
- `style.css` — mobile-first responsive styling (Grid + Flexbox)
- `script.js` — interactivity (nav toggle, dark mode, form validation)

## How to run

Just open `index.html` in any browser. No build step, no dependencies.

## How the brief requirements are met

**Semantic HTML5**

- `<header>`, `<nav>`, `<main>`, `<article>`, `<footer>` used as landmark elements
- Each content section is an `<article>` with an `aria-labelledby` heading

**Mobile-first responsive layout**

- Base styles target mobile (single column)
- `min-width` media queries expand the layout:
  - Tablet: `768px` → horizontal nav, 2-column grids
  - Desktop: `1024px` → 3-column project grid
- `clamp()` used throughout for fluid typography (headings, hero text)

**CSS Grid vs Flexbox**

- **Grid** used for macro/page-level layout: about section, skills grid, projects grid, contact section
- **Flexbox** used for micro-components: header bar, nav list, hero action buttons, form fields, footer

**2025 design palette**

- Mocha Mousse `#A5856F` — primary accent (buttons, eyebrow text)
- Ethereal Blue `#A0D4E0` / deep blue `#4A7C88` — links, tags, focus states
- Moonlit Grey `#F2F0EA` — background surface
- Max 2 font families: Inter (display/headings) + Roboto (body), 3 weights total

**JavaScript logic**

- Mobile hamburger menu with `aria-expanded` state management
- Dark mode toggle that swaps CSS custom properties via `data-theme`
- Client-side contact form validation with inline error messages

**Accessibility / Audit**

- Skip-to-content link
- Visible keyboard focus outlines (`:focus-visible`)
- `aria-live` status region for form feedback
- `prefers-reduced-motion` respected
- Sufficient color contrast on text/background pairs

## Notes

- Fonts are loaded from Google Fonts via `<link>` — swap for self-hosted fonts if offline use is required.
- The contact form is a front-end demo only; it does not send data anywhere. Wire it up to a backend endpoint when you get to the full-stack phase.
