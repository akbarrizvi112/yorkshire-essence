# Yorkshire Essence — Coming Soon

A premium "Coming Soon" landing experience for the Yorkshire Essence fragrance
brand. Built as a lightweight, production-ready, frontend-only site.

> _An Expression of Elegance._

## Tech stack

- **React 18** + **Vite 6**
- **Tailwind CSS 3** — centralized brand tokens in `tailwind.config.js`
- **Framer Motion** — restrained, reduced-motion-aware animation
- **Lucide React** — icons

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Project structure

```
src/
  components/
    Header.jsx            Section 01 — brand header
    Hero.jsx              Section 02 — main hero (split-screen editorial)
    DevelopmentStatus.jsx Section 03 — anticipation, no false promises
    BrandStatement.jsx    Section 04 — editorial statement
    SocialLinks.jsx       Section 05 — social connection
    Footer.jsx            Section 06 — footer
    Wordmark.jsx          Typographic logo (replace with real logo)
    PerfumeBottle.jsx     Vector product placeholder (replace with photo)
  lib/motion.js           Shared Framer Motion presets
  assets/                 Drop real brand assets here (see assets/README.md)
  brand.js                Centralized links + tagline (edit the Instagram URL)
  App.jsx
  main.jsx
  index.css
```

## Customizing

- **Social links** — edit `src/brand.js`. Update the Instagram URL to the
  brand's real profile; the on-page handle is derived automatically.
- **Colors & fonts** — `tailwind.config.js` (palette) and `index.html`
  (Google Fonts: Cormorant Garamond + DM Sans).
- **Real imagery** — see `src/assets/README.md`.

## Notes

- No fabricated launch dates or completion percentages are shown.
- Animations respect `prefers-reduced-motion`.
- Responsive from 360px → 1440px+ with layouts re-composed per breakpoint
  (not merely scaled down).
