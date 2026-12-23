# CHANGES: content/scaffolding

Branch from `origin/main` 6e38777 (after PR #29). Adds review-only placeholders for the 13 open CONTENT-CHECKLIST items (item 14, bar colour, is already resolved).

## What changed

- `index.html`: 15 `<template data-scaffold="..." data-item="N">` elements holding the placeholders for items 1–13. Each `TODO(Jacob)` comment now names its item number and scaffold id. Browsers never render template contents, so the page visitors see is unchanged.
  - Items 1–4: `#program-details` list in the Academics "Program details" card.
  - Item 5: `#scaffold-tours-step` (Enroll step 2), `#scaffold-tours-visit` (Plan a visit), `#scaffold-tours-faq`.
  - Items 6–7: `#scaffold-application`, `#scaffold-enrollment`, `#scaffold-documents`, `#scaffold-enroll-faq`.
  - Items 8–10: `#scaffold-grades`, `#scaffold-tuition`, `#scaffold-dates` inside the Enrollment details list, plus `#scaffold-grades-faq`.
  - Item 11: `#photo-band`, an image slot with a fixed 3:1 aspect ratio (space reserved) and alt-text guidance, after the hero.
  - Item 12: `#domain-note` preview note, plus a commented template in `<head>` with a DOMAIN token for canonical, og:url, absolute og:image and twitter:image. sitemap.xml and robots.txt templates are in CONTENT-CHECKLIST.md item 12. None of these are live.
  - Item 13: `#giving-slot`, a dashed Give button slot in the footer.
- `js/content-preview.js` (new, external file, CSP `script-src 'self'`): does nothing unless the URL has `?preview=content`. With it, it copies each template's content into the page, opens FAQ answers that hold scaffolds, adds a teal "Content preview" banner (`<aside aria-label>`) and a `noindex` robots meta.
  - Templates inside the Enrollment details `<dl>` are placed inside the matching `<dd>`, so the list keeps valid dt/dd order.
- `css/styles.css`: appended preview styles only (dashed teal boxes, labels, photo slot, footer Give slot). No selector matches anything on the normal page. Bar colour, logo sizing and the seal are untouched.
- `CONTENT-CHECKLIST.md`: table mapping each item to its scaffold id(s), how to review with `?preview=content`, and a fill-in instruction per item.
- `tests/content-scaffolding.spec.js` (new): the normal `/index.html` and `/404.html` show no placeholder/TBD text and no scaffolds; scaffolds stay inert templates; `?preview=content` shows every scaffold; `?preview=1` shows none.

## Why templates instead of `hidden`

A `hidden` element is still in the DOM and its text is in the HTML source. Template contents are inert: not rendered, not in `innerText`, not exposed to assistive technology, and not read as page content. The normal page's visible text, meta tags and JSON-LD are byte-identical to main.

## Checks

- `npm test -- --workers=1`: all pass (28 Playwright tests, including the 5 new ones).
- axe: 0 violations on normal home and 404 (390 and 1280), and 0 on `?preview=content` (390 and 1280).
- Lighthouse, normal home: see the report (one mobile run dipped while the box was busy; repeats scored 100).
