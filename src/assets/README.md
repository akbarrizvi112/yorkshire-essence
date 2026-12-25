# Brand assets

Drop real Yorkshire Essence assets here, then wire them up:

- **Perfume bottle photography** → import the image in
  `src/components/Hero.jsx` and render it in place of `<PerfumeBottle />`.
  A PNG/WebP with a transparent or ivory background works best with the
  existing warm halo and shadow treatment.
- **Brand logo** → replace the typographic lockup in
  `src/components/Wordmark.jsx` with an `<img>`, keeping its `aria-label`.

Until real assets are supplied, the page uses a tasteful vector bottle
(`PerfumeBottle.jsx`) and a typographic wordmark so there are no broken images.

Social links live in one place: `src/brand.js`.
