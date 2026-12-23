# CHANGES: content/jacob-answers-1

Branch from `origin/main` 0a2e1ab (after PR #30). Implements Jacob's answers to CONTENT-CHECKLIST items 11, 12 and 13 (relayed Dec 23). Item 8 (grades) is still pending and untouched.

## Item 11: photo banner (decided: yes, top of the home page)

- New banner `#photo-banner` at the top of `<main>`, inside `<template data-scaffold="photo-banner" data-item="11">`, so visitors never see it until photos are added.
- Design: full-width banner (about 3:1 on desktop and tablet, min 240 px, max 520 px; about 4:3 on phones), teal overlay, small kicker "A ministry of Temple Baptist Church" and the heading "Temple Baptist Academy".
  - One photo: static. Two or more: slow CSS-only crossfade, about 6 s per photo (timings for 2, 3, 4, 5 and 6+ photos). No JavaScript.
  - `prefers-reduced-motion: reduce`: no animation, first photo only.
  - Overlay is teal-950 (#002a2e) at 80% or more, so white text is at least 8.18:1 and the soft kicker at least 7.05:1 even over a pure white photo.
  - Height is reserved by CSS `aspect-ratio` plus min/max height, and each `<img>` keeps width/height, so no layout shift.
  - Photos use `<picture>` with WebP `srcset` (800/1600/1920w) and JPG fallback `srcset`.
- Preview (`?preview=content`): shows the banner with a teal gradient brand fallback and the white eagle (not inverted; the seal is not used). A dashed "Placeholder · item 11" flag appears only in preview.
- The old item 11 placeholder (`#photo-band`) is replaced by this banner.
- Drop-in instructions (folder `img/banner/`, file names and sizes, alt text, switching on) are in CONTENT-CHECKLIST.md item 11.

## Item 12: domain

- Decided: stay on workers.dev for now (Jacob, Dec 23). DOMAIN templates untouched.

## Item 13: Give button (decided: yes, Tithely)

- Give button in the desktop nav, the mobile menu, and the footer under Quick Links, on both `index.html` and `404.html`.
- Links to https://tithe.ly/give for now, opens in a new tab with `rel="noopener"` like the main site's "Give with Tithely" button. Accessible name: "Give to Temple Baptist Academy (opens Tithely in a new tab)" (visible label "Give").
- Style: the Academy pill button (`.btn`, same shape as the main site's pill buttons) in teal with white text in the header (9.71:1). On the dark footer it is a white pill with teal text so it stands out from the teal-900 footer.
- One URL constant: `js/giving.js` has `var GIVING_URL = "https://tithe.ly/give";` and sets the href of every `a[data-give]`. Each link also has that URL as its HTML href, so it works without JavaScript. `tests/give-and-banner.spec.js` checks the constant, the HTML fallbacks and the live links all match, so the copies can't drift apart.
- Desktop layout fix: with the extra button, the nav wrapped to a second row while the fallback font was showing and jumped back when Outfit loaded (desktop CLS 0.47, Lighthouse performance 80). From 1180 px the desktop nav link margins drop from 1rem to .75rem and button side padding from 1.3rem to 1.05rem, which keeps one row with the fallback font. Desktop CLS is back to 0.005.
- The item 13 placeholder (`#giving-slot`) is removed, since the real button replaces it.
- CSP unchanged (external link only).

## Tests

- New `tests/give-and-banner.spec.js`: every Give link matches `GIVING_URL` (with and without JavaScript), Give is in desktop nav, mobile menu and footer; header doesn't overflow from 320 to 1280 px (every 20 px); 800/801 px menu breakpoint; ministry bar one row from 761 to 1024 px; banner absent on the normal page and shown in preview.
- `tests/content-scaffolding.spec.js`: updated for the new banner and removed giving slot.
- `tests/bar-and-links.spec.js`: added https://tithe.ly/give to the allowed external links.

## Preview count fix (QA follow-up)

- Cause on main #30: `js/content-preview.js` counted `<template data-scaffold>` elements (14), but `#program-details` (items 1–4) was a bare `<dl>` with no `.scaffold-label`, so only 13 labels showed.
- Fix: wrapped `#program-details` in `<div class="content-scaffold">` with a visible `<p class="scaffold-label">Placeholder · items 1–4: program details</p>`, aligned the item 11 banner flag wording to `Placeholder · item 11: …`, and changed `js/content-preview.js` to count rendered, visible placeholder labels (`.scaffold-label, .photo-banner-flag`) after enabling preview mode.
- On this branch, there are 13 visible labelled placeholders (12 `.scaffold-label` boxes + 1 item 11 `.photo-banner-flag`), and the banner reports `13 placeholders`.
- Added a Playwright test in `tests/content-scaffolding.spec.js` asserting the banner count equals the visible placeholder label count and every `.content-scaffold` has a visible label.
