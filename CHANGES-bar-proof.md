# CHANGES: test/bar-proof

Base: origin/main b92aa82 (includes polish/visual-flow via PR #21 and test/bar-and-links via PR #22). The 52px section spacing from polish/visual-flow is unchanged.

## What changed

Only `tests/bar-and-links.spec.js`. No site HTML, CSS, workflow, or QA test files were changed.

### 1. Self-check that the ministry bar test catches a wrap

- The bar tests now share a helper, `measureBarRows(bar)`. It returns the number of rows (distinct `offsetTop` values of the bar links), the item positions, the bar's content height, and the tallest item. The existing checks are unchanged: one row, and content height no more than one item.
- Three new tests, "self-check: forced wrap is detected at 761px / 800px / 847px":
  1. Confirm the real bar is one row.
  2. Inject, in the page only, the bar CSS from before fix/bar-860, using `page.addStyleTag`: `.ministry-bar{gap:3rem!important}@media(min-width:761px){.ministry-bar{gap:3rem!important}.ministry-bar picture{width:240px!important;height:80px!important}}`
  3. Assert that the helper now reports more than one row and that the bar is taller than one item.
- If the row check ever stops detecting wraps (for example after a markup change), these self-checks fail.
- The forced wrap is never written to `css/styles.css`.

Manual proof, done outside the repo: a copy of the site had the old CSS restored (gap 3rem, breakpoint 760px). `tests/bar-and-links.spec.js` then failed at 761, 780, 800, 820 and 847px ("Expected: 1 Received: 2", "items on different rows"). It passed at 860px, where the old CSS already fit one row. Result: 5 failed, 8 passed. Log: /workspace/tbc-orchestrator/reports/tba-bar-proof/forced-wrap-failure.txt

### 2. Skipped network link checks are visible in CI

- When a cross-site network check is skipped (network error after 3 tries, or offline), the test now calls `reportSkippedLinkCheck(name, reason)`. That function:
  - adds a Playwright annotation of type `warning`;
  - when `GITHUB_ACTIONS=true`, prints `::warning title=Cross-site link check skipped::...` to stdout, which GitHub shows as a warning annotation on the run;
  - appends a `- :warning: **Cross-site link check skipped** ...` line to `$GITHUB_STEP_SUMMARY`.
- The skip behaviour itself is unchanged: a skip still does not fail the run. It is just no longer silent.
- Test hook: `TBA_SIMULATE_OFFLINE=1` makes the network probe return a simulated network error, so the skip path can be tested locally. CI never sets it.
- The workflow needed no change. `.github/workflows/test.yml` runs `npm test`, and `scripts/run-tests.mjs` runs Playwright with `stdio: "inherit"`, so the `::warning` lines reach the Actions log and are picked up as annotations.

## Verification (local, --workers=1)

- `playwright test --workers=1` on the branch before the rebase: 23 passed, including the 3 self-checks.
- Simulated skip: `GITHUB_ACTIONS=true GITHUB_STEP_SUMMARY=<tmp> TBA_SIMULATE_OFFLINE=1 playwright test tests/bar-and-links.spec.js` gave 12 passed, 4 skipped, exit 0. It printed 4 `::warning` lines and wrote 4 summary lines.
- Online run with `GITHUB_ACTIONS=true`: 16 passed, 0 `::warning` lines, and the summary file stayed empty.
