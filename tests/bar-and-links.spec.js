// TBC-Academy: ministry bar stays on one row at tablet widths, and cross-site links resolve.
// Added on test/bar-and-links. Follows the conventions of tests/smoke.spec.js (CommonJS, @playwright/test).
const { test, expect } = require("@playwright/test");

const PAGES = ["/index.html", "/404.html", "/thank-you.html"];

// Row detection for the ministry bar: reads each bar link's offsetTop and returns
// { rows, items, contentHeight, tallest }. One row means rows === 1 and the bar's
// content height is no more than one item.
async function measureBarRows(bar) {
  const items = await bar.locator("a").evaluateAll((els) =>
    els.map((el) => ({ top: el.offsetTop, height: el.offsetHeight, label: el.textContent.trim() }))
  );
  const box = await bar.evaluate((el) => {
    const cs = getComputedStyle(el);
    return { height: el.clientHeight, pad: parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) };
  });
  return {
    rows: new Set(items.map((i) => i.top)).size,
    items,
    contentHeight: box.height - box.pad,
    tallest: Math.max(...items.map((i) => i.height)),
  };
}

test.describe("ministry bar stays on one row from 761 to 860px", () => {
  for (const width of [761, 780, 800, 820, 847, 860]) {
    test("bar is one row at " + width + "px", async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/index.html");
      const bar = page.locator("nav.ministry-bar");
      await expect(bar.locator("a")).toHaveCount(3);
      const m = await measureBarRows(bar);
      expect(m.rows, "items on different rows at " + width + "px: " + JSON.stringify(m.items)).toBe(1);
      // The bar is one row tall: its content height is no more than one item plus its vertical padding.
      expect(m.contentHeight, "bar taller than one row at " + width + "px").toBeLessThanOrEqual(m.tallest + 1);
    });
  }

  // Self-check: prove the row check can fail. Applies, in the page only, the bar layout from before
  // fix/bar-860 (mobile boxes only up to 760px, 3rem gap). Nothing is written to css/styles.css.
  // Set through the CSSOM (element.style) instead of an injected <style> element, so the live
  // Content-Security-Policy (style-src without 'unsafe-inline') does not block it.
  async function forceOldBarLayout(page) {
    await page.locator("nav.ministry-bar").evaluate((bar) => {
      bar.style.setProperty("gap", "3rem", "important");
      if (window.matchMedia("(min-width: 761px)").matches) {
        bar.querySelectorAll("picture").forEach((pic) => {
          pic.style.setProperty("width", "240px", "important");
          pic.style.setProperty("height", "80px", "important");
        });
      }
    });
  }
  for (const width of [761, 800, 847]) {
    test("self-check: forced wrap is detected at " + width + "px", async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/index.html");
      const bar = page.locator("nav.ministry-bar");
      await expect(bar.locator("a")).toHaveCount(3);
      const before = await measureBarRows(bar);
      expect(before.rows, "unmodified bar is one row at " + width + "px").toBe(1);
      await forceOldBarLayout(page);
      const after = await measureBarRows(bar);
      expect(after.rows, "forced wrap detected at " + width + "px: " + JSON.stringify(after.items)).toBeGreaterThan(1);
      expect(after.contentHeight, "forced wrap makes the bar taller than one row").toBeGreaterThan(after.tallest + 1);
    });
  }
});

test.describe("phone, email and cross-site link targets", () => {
  for (const path of PAGES) {
    test("tel: and mailto: links on " + path + " use the office phone and email", async ({ page }) => {
      await page.goto(path);
      const hrefs = await page
        .locator('a[href^="tel:"], a[href^="mailto:"]')
        .evaluateAll((els) => els.map((a) => a.getAttribute("href")));
      const tels = hrefs.filter((h) => h.startsWith("tel:"));
      const mails = hrefs.filter((h) => h.startsWith("mailto:"));
      expect(tels.length, "page has tel: links").toBeGreaterThan(0);
      expect(mails.length, "page has mailto: links").toBeGreaterThan(0);
      for (const h of tels) expect(h, "tel: link " + h).toMatch(/^tel:\+13163480260$/);
      for (const h of mails) expect(h, "mailto: link " + h).toMatch(/^mailto:tbcwichita@gmail\.com(\?[^#]*)?$/);
    });
  }

  test("cross-site links point only to the known Church, Gen One, calendar, YouTube and Tithely Give addresses", async ({ page }) => {
    const found = new Set();
    for (const path of PAGES) {
      await page.goto(path);
      for (const h of await page.locator('a[href^="http"]').evaluateAll((els) => els.map((a) => a.href))) {
        if (!/fonts\.(googleapis|gstatic)\.com|google\.com\/maps/.test(h)) found.add(h);
      }
    }
    const allowed = [
      "https://tbc-website.jacobreese95.workers.dev/",
      "https://generationoneict.com/",
      "https://tbc-app.jacobreese95.workers.dev/events",
      "https://www.youtube.com/@TBCWichita1",
      "https://tithe.ly/give", // Give button (item 13, content/jacob-answers-1); placeholder giving URL
    ];
    for (const h of found) expect(allowed, "unexpected external link " + h).toContain(h);
    expect([...found]).toContain("https://tbc-website.jacobreese95.workers.dev/");
    expect([...found]).toContain("https://generationoneict.com/");
    expect([...found]).toContain("https://tbc-app.jacobreese95.workers.dev/events");
  });
});

// Network checks. Each URL is requested with redirects followed and passes when the final
// response is 200. A 404 (or 410) fails. Other failures (network errors, 5xx, 429 rate limits)
// are retried up to 3 times; if they persist the test is skipped with a clear message.
const CROSS_SITE = [
  ["Church (main site)", "https://tbc-website.jacobreese95.workers.dev/"],
  ["Generation One", "https://generationoneict.com/"],
  ["App calendar (Upcoming events)", "https://tbc-app.jacobreese95.workers.dev/events"],
  ["YouTube", "https://www.youtube.com/@TBCWichita1"],
];

// A skipped network check must not disappear silently in CI: emit a GitHub Actions warning
// annotation, append a line to the job summary, and add a Playwright annotation.
async function reportSkippedLinkCheck(name, reason) {
  const fs = require("node:fs");
  test.info().annotations.push({ type: "warning", description: reason });
  if (process.env.GITHUB_ACTIONS === "true") {
    const esc = (s) => String(s).replace(/%/g, "%25").replace(/\r/g, "%0D").replace(/\n/g, "%0A");
    process.stdout.write("::warning title=Cross-site link check skipped::" + esc(reason) + "\n");
    if (process.env.GITHUB_STEP_SUMMARY) {
      fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, "- :warning: **Cross-site link check skipped** (" + name + "): " + reason + "\n");
    }
  }
}

async function probe(request, url) {
  if (process.env.TBA_SIMULATE_OFFLINE === "1") {
    return { kind: "error", detail: "simulated offline (TBA_SIMULATE_OFFLINE=1)" };
  }
  try {
    const res = await request.get(url, { maxRedirects: 10, timeout: 20_000 });
    const status = res.status();
    if (status === 200) return { kind: "ok", detail: "200 " + res.url() };
    if (status === 404 || status === 410) return { kind: "missing", detail: "HTTP " + status + " " + res.url() };
    return { kind: "error", detail: "HTTP " + status + " " + res.url() };
  } catch (e) {
    return { kind: "error", detail: String(e.message || e).split("\n")[0] };
  }
}

async function online(request) {
  try {
    const res = await request.get("https://www.google.com/generate_204", { timeout: 10_000 });
    return res.status() < 500;
  } catch {
    return false;
  }
}

test.describe("cross-site links resolve over the network", () => {
  for (const [name, url] of CROSS_SITE) {
    test(name + ": " + url + " ends at HTTP 200", async ({ request }) => {
      let last;
      for (let attempt = 1; attempt <= 3; attempt++) {
        last = await probe(request, url);
        if (last.kind !== "error") break;
        await new Promise((r) => setTimeout(r, 1500 * attempt));
      }
      if (last.kind === "missing") {
        expect(last.kind, name + " " + url + " is missing: " + last.detail).toBe("ok");
      }
      if (last.kind === "error") {
        const isOnline = await online(request);
        const reason = isOnline
          ? "SKIPPED " + name + ": " + url + " could not be checked after 3 tries (" + last.detail + "); not a 404."
          : "SKIPPED " + name + ": no network connection, " + url + " not checked (" + last.detail + ").";
        await reportSkippedLinkCheck(name, reason);
        test.skip(true, reason);
      }
      expect(last.kind, name + ": " + last.detail).toBe("ok");
    });
  }
});
