# CHANGES: chore/test-runner

Base: origin/main ec98e6c (includes test/bar-proof, PR #23).

## 1. `npm test -- --workers=1` now reaches Playwright

- `scripts/run-tests.mjs` ignored extra CLI arguments, so `npm test -- --workers=1` ran Playwright with its default workers.
- It now takes `process.argv.slice(2)` and appends those arguments to the Playwright step only (`npx playwright test`). The JS syntax, HTML validation and local link steps run exactly as before.
- Each argument is single-quoted before it goes to the shell, so values with spaces or special characters arrive unchanged.
- CI is unaffected: the workflow runs plain `npm test` with no extra arguments.
- If `QA_STEPS` overrides the step list, the arguments go to whichever step runs `playwright test`.

Verified locally:
- `npm test -- --workers=1` printed `== Playwright smoke tests: npx playwright test '--workers=1'` and `Running 23 tests using 1 worker`. 23 passed, exit 0.
- `npm test -- --grep "self-check" --workers=1 --reporter=line` ran `npx playwright test '--grep' 'self-check' '--workers=1' '--reporter=line'`. 3 passed, exit 0.
- Plain `npm test` still printed `npx playwright test` with no extra arguments. 23 passed with 4 workers (the local default), exit 0.
- In all three runs the other three steps passed and received no extra arguments.

## 2. GitHub Actions bumped to v5

- `.github/workflows/test.yml`: `actions/checkout@v4` -> `@v5`, `actions/setup-node@v4` -> `@v5`. Nothing else changed. This is the only workflow file.
- Checked first: the `v5` tag exists for both actions, and both v5 versions run on `node24`, which removes the Node 20 deprecation warning. v5 still has the inputs the workflow uses (`node-version`, `cache`).
