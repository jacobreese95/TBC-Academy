# Changes: a11y/contrast-focus

Branch off main `1a3c7fa`. Matches the main church site's `a11y/contrast-focus` standard (TBC-Website PR #11, merged as ae23839).

## Already in place on main (kept)
- Skip link "Skip to content" to `#main` on the home page and `404.html`; `<main id="main" tabindex="-1">`. Keyboard check: Tab shows the skip link at the top of the viewport, Enter moves focus to `main`.
- Global `:focus-visible { outline: 3px solid var(--teal); outline-offset: 3px }`, white outline in the teal ministry bar. A keyboard sweep of all 45 Tab stops at 390px and 1280px found no focused element without a visible outline.

## Changed (css/styles.css only)
- Muted text: `--muted` #5d7073 -> #516077, the same colour the main site uses. Contrast: 5.96:1 on #f7f7f7 (was 4.86:1), 6.38:1 on white (was 5.21:1), 5.87:1 on the #f3f6f6 hero (was 4.79:1).
- Focus rings: rounded corners on the ring (4px; 10px on FAQ summaries and the Menu button), and `.skip-link:focus-visible` also reveals the skip link.
- `prefers-reduced-motion: reduce` turns off the skip-link and button transitions and smooth scrolling.

## Checks
- npm test: all pass (JS syntax, html-validate, local links, Playwright smoke).
- axe-core 4.14.1 (WCAG 2.0/2.1/2.2 A/AA + best practice), with FAQ items open, at 390px and 1280px: home 0, 404 page 0.
- Lighthouse: home mobile 100/100/100/100, desktop 100/100/100/100. 404 page: accessibility 100 on mobile and desktop; SEO 63 only because the 404 page carries `noindex` on purpose.
