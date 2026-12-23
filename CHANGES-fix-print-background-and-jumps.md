# CHANGES: fix/print-background-and-jumps

Print stylesheet check of the full page, and two fixes found by it. Only `css/styles.css` changes, plus new tests. Screen display is unchanged.

## What the check found

I printed the live home, thank-you and 404 pages to Letter PDF in Chromium and looked at every page. Most of the earlier print work still holds: the mobile action bar, skip link and Menu button are hidden, the header is not sticky, all six FAQ answers print, cards mostly stay together, and the ministry bar stays teal with its white logos.

Two problems:

1. **Pale teal page background in print.** The original print styles set `body` to white, but the later teal-forward rule `body{background:var(--teal-50)}` comes after it with the same specificity, so it won. Printed pages had a pale teal (#f2f8f8) background in the gaps between sections and below the content, which uses ink for nothing.
2. **Stranded jump buttons.** The "Academics", "Enrollment" and "Contact" buttons between sections (`.section-next`) only scroll down the page on screen. On paper they do nothing, and each one was left alone at the top or bottom of a page: "Academics" alone at the top of page 2, "Enrollment" alone at the bottom of page 3, and "Contact" alone at the bottom of page 7.

## Changes (`css/styles.css`, new `@media print` block at the end)

- `body{background:#fff}` in print, after the teal-forward rule, so printed pages are white again.
- `.section-next{display:none!important}` in print. The header navigation still prints.

Not changed: the Academics and FAQ sections keep their light teal band colour, and the Visit and Upcoming events bands keep teal, as before. The home page still prints on 9 Letter pages, because cards are kept from splitting across pages.

## Other candidates checked (no change needed)

- **No JavaScript:** the live home, thank-you and 404 pages at 390px and 1280px show all content, one visible h1 each, no placeholders, no sideways scroll. The mobile menu opens natively (it is a `<details>` element), the form keeps its normal POST action with the Send button enabled, and the Give links keep their fallback URL.
- **Landmarks and headings:** one h1 per page, no skipped heading levels, and header, nav, main, footer and labelled sections are in place. Nav landmarks are labelled.
- **Cross-links:** Temple Baptist Church, Generation One, YouTube, the app's events page (redirects to /events), Google Maps and Tithely all return 200, and the labels match where they go.

## Tests

`tests/print-styles.spec.js`: 8 tests. The printed background is white and the screen background is unchanged on all three pages; the jump buttons are hidden in print and shown on screen; earlier print rules still apply. 4 fail against the previous CSS.

Full suite: 201 Playwright tests pass (`npm test -- --workers=1`), with syntax, HTML validation and local link checks passing.

Local Lighthouse, home page: mobile 100/100/100/100 (CLS 0.000), desktop 100/100/100/100 (CLS 0.004).

Print PDFs and page images, before and after: `/workspace/tbc-orchestrator/reports/tba-shots/fix-print/`.
