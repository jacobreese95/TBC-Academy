// Playwright smoke-test configuration (Chromium only).
const { defineConfig } = require("@playwright/test");
const { execFileSync } = require("node:child_process");
const qa = require("./qa.config.json");

// Never reuse a server that is already listening: on a shared machine it may be
// serving a different checkout, so the tests would silently run against the wrong
// files. Always start this checkout's own server, on QA_PORT if set, otherwise on
// a free port picked now. The chosen port is written back to QA_PORT so every
// process that loads this config (workers, UI mode) uses the same port.
function pickFreePort() {
  const out = execFileSync(process.execPath, ["-e",
    "const s=require('net').createServer();s.listen(0,'127.0.0.1',()=>{console.log(s.address().port);s.close();});",
  ], { encoding: "utf8" });
  return Number(out.trim());
}
const port = Number(process.env.QA_PORT) || pickFreePort();
process.env.QA_PORT = String(port);
const siteRoot = qa.siteRoot || ".";

// Optional BASE_URL: run the suite against another server, for example the live site:
//   BASE_URL=https://tbc-academy.jacobreese95.workers.dev npx playwright test --workers=1
// When set, that address is used and the local web server is not started. When unset, the
// suite starts this checkout's own local server as before.
const externalBaseURL = (process.env.BASE_URL || "").trim().replace(/\/+$/, "");

module.exports = defineConfig({
  testDir: "./tests",
  timeout: 60_000,
  fullyParallel: true,
  workers: process.env.CI ? 2 : undefined,
  retries: 0,
  reporter: process.env.CI ? [["list"], ["github"]] : [["list"]],
  use: {
    baseURL: externalBaseURL || `http://127.0.0.1:${port}`,
    browserName: "chromium",
    serviceWorkers: "block",
  },
  webServer: externalBaseURL ? undefined : {
    command: `node scripts/static-server.mjs "${siteRoot}" ${port}`,
    url: `http://127.0.0.1:${port}/`,
    reuseExistingServer: false,
    timeout: 30_000,
  },
});
