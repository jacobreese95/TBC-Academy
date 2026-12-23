# CHANGES: seo/share-card-1200

A 1200x630 share card for link previews, approved by the Orchestrator: the existing seal centred on brand teal #004c54, with no new artwork.

## Image

- New file: `img/share/tba-share-1200x630.png`, 1200x630, 36,152 bytes (about 35 KB), well under 300 KB.
- Source: `img/logo/tba-seal-1024.png`, the largest seal with a transparent background. (`TBA-color.png` is 2000x2000 but has the teal background baked in and is excluded from deploys.)
- The seal is scaled down (never up) so its circle is 480px across, about 76% of the 630px height, which leaves comfortable padding above and below. It is centred on a solid #004c54 background.
- The seal is not inverted, recoloured or redrawn, and no text was added.
- Optimised as a palette PNG with pngquant. The background stays exactly #004c54, and the result looks the same as the full-colour version.

## Judgment call: no white backing circle

The seal's outer ring is black, not teal. Black against #004c54 is only about 2.2:1, but the ring reads as a darker edge, and the silver face of the seal (about 5.4:1) and its white lettering (about 9.7:1) stand out clearly. I tried a version with a thin white ring behind the seal, like the white circle behind the footer seal. It looked like an extra outline around the artwork, so I kept the plain version: the seal directly on teal, as it appears in the header and hero. Both versions are saved for review in `/workspace/tbc-orchestrator/reports/tba-shots/seo-share-card-1200/`.

## Tags (index.html, thank-you.html, 404.html)

- `og:image` and `twitter:image`: `https://tbc-academy.jacobreese95.workers.dev/img/share/tba-share-1200x630.png`
- `twitter:card`: `summary` changed to `summary_large_image`, so previews show the wide card.
- `og:image:type` = `image/png` (added), `og:image:width` = 1200, `og:image:height` = 630 (were 1024), `og:image:alt` = "Temple Baptist Academy seal on a teal background".
- `twitter:image:alt` added with the same text.
- Unchanged: the commented DOMAIN template for a future Academy domain (item 12) still names the old square seal. The square seal itself stays in use as the header, hero and structured-data logo.

## Tests

- `tests/share-card.spec.js` (5 tests): on all three pages the share tags point at the new card with the right type, size and alt text and `summary_large_image`; the file is served as a 1200x630 PNG under 300 KB; the background is #004c54 at the corners and edges and the seal is centred and sized at about 70-80% of the height.
- `tests/seo-metadata.spec.js`: the share image URL now points at the new card.
- Full suite: 193 Playwright tests pass (`npm test -- --workers=1`), with syntax, HTML validation and local link checks passing.

Local Lighthouse, home page: mobile 100/100/100/100 (CLS 0.000), desktop 100/100/100/100 (CLS 0.004).
