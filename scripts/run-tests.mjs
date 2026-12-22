#!/usr/bin/env node
// Runs every check in order and reports a summary. Unlike `a && b && c`, a
// failing step does not hide the results of later steps. Exit code is non-zero
// if any step failed.
//
// Extra CLI arguments are passed through to the Playwright step only, so
// `npm test -- --workers=1` or `npm test -- --grep bar` work. Each argument
// is single-quoted for the shell, so spaces and special characters are kept.
import { spawnSync } from "node:child_process";

const steps = JSON.parse(process.env.QA_STEPS || "null") || [
  ["JS syntax (node --check)", "node scripts/check-syntax.mjs"],
  ["HTML validation (html-validate)", "npm run --silent test:html"],
  ["Local links and assets", "node scripts/check-links.mjs"],
  ["Playwright smoke tests", "npx playwright test"],
];

const extraArgs = process.argv.slice(2);
const quote = (arg) => "'" + String(arg).replace(/'/g, "'\\''") + "'";
const isPlaywright = (cmd) => /(^|\s)playwright\s+test(\s|$)/.test(cmd);

const results = [];
for (const [name, baseCmd] of steps) {
  const passThrough = extraArgs.length > 0 && isPlaywright(baseCmd);
  const cmd = passThrough ? baseCmd + " " + extraArgs.map(quote).join(" ") : baseCmd;
  console.log(`\n${"=".repeat(70)}\n== ${name}: ${cmd}\n${"=".repeat(70)}`);
  const r = spawnSync(cmd, { shell: true, stdio: "inherit", env: process.env });
  results.push([name, r.status === 0]);
}
console.log(`\n${"=".repeat(70)}\n== Summary\n${"=".repeat(70)}`);
for (const [name, ok] of results) console.log(`${ok ? "PASS" : "FAIL"}  ${name}`);
process.exit(results.every(([, ok]) => ok) ? 0 : 1);
