# Changes: test/bar-and-links

Branch off main `b393269`. Test-only change: adds `tests/bar-and-links.spec.js`. No site files changed, and QA's existing tests (`tests/smoke.spec.js`, `smoke-pages.js`, `smoke-helpers.js`) and config are untouched. The new file is picked up automatically by `playwright test` (testDir `./tests`), so it runs in `npm test` and CI.

## Tests
- Ministry bar stays on one row at 761, 780, 800, 820, 847 and 860 px: the three bar links share one `offsetTop`, and the bar's content height is no more than one item.
- `tel:` links on `index.html` and `404.html` are exactly `tel:+13163480260`; `mailto:` links go to `tbcwichita@gmail.com` (optionally with a query such as a subject). Format check only.
- External links on both pages, other than Google Fonts and Google Maps, are only the Church site, Generation One, the app calendar and YouTube.
- Network: Church (https://tbc-website.jacobreese95.workers.dev/), Generation One (https://generationoneict.com/), app calendar (https://tbc-app.jacobreese95.workers.dev/events.html) and YouTube (https://www.youtube.com/@TBCWichita1) are requested with redirects followed and must end at HTTP 200. A 404 or 410 fails. Network errors, 5xx and 429 are retried up to 3 times; if they persist the test is skipped with a message saying whether the machine is offline or the host refused (not a 404).
