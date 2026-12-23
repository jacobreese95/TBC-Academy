// TBC-Academy: layout-shift (CLS) regression checks (branch perf/header-cls).
// 1. Web fonts arrive late (display=swap): the metric-matched fallback faces keep the
//    header and text wrapping the same, so the page must not shift (404 mobile was 0.305).
// 2. ?preview=content: the preview script arrives late; the page stays unpainted until the
//    banner and scaffolds are inserted, so nothing shifts (preview was 0.77 mobile).
// formsubmit.co is blocked in every test.
const { test, expect, chromium } = require("@playwright/test");

const PAGES = [
  ["index", "/index.html"],
  ["index preview", "/index.html?preview=content"],
  ["thank-you", "/thank-you.html"],
  ["404", "/404.html"],
];
const VIEWPORTS = [
  ["mobile", { width: 412, height: 823 }],
  ["desktop", { width: 1350, height: 940 }],
];

// Layout-shift measurement runs in a fresh full Chromium (channel "chromium"), the same
// build Lighthouse uses. The headless shell lays out the 44px inline links differently and
// does not show the 404 shift (0.025 there vs 0.305 in full Chromium).
async function measureCls(viewport, url, { delayFonts = false, delayPreview = false } = {}) {
  let browser;
  try {
    browser = await chromium.launch({ channel: "chromium" });
  } catch {
    browser = await chromium.launch();
  }
  try {
    const context = await browser.newContext({ viewport, deviceScaleFactor: viewport.width < 800 ? 1.75 : 1 });
    await context.route(/formsubmit\.co/, (route) => route.abort());
    if (delayFonts) {
      await context.route(/fonts\.gstatic\.com/, async (route) => {
        await new Promise((r) => setTimeout(r, 1200));
        await route.continue();
      });
    }
    if (delayPreview) {
      await context.route(/content-preview\.js/, async (route) => {
        await new Promise((r) => setTimeout(r, 1200));
        await route.continue();
      });
    }
    await context.addInitScript(() => {
      window.__cls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) if (!e.hadRecentInput) window.__cls += e.value;
      }).observe({ type: "layout-shift", buffered: true });
    });
    const page = await context.newPage();
    await page.goto(url, { waitUntil: "networkidle" });
    await page.waitForTimeout(800);
    const result = await page.evaluate(() => ({
      cls: window.__cls,
      previewBanner: !!document.querySelector(".preview-banner"),
      pending: document.documentElement.classList.contains("preview-pending"),
    }));
    return result;
  } finally {
    await browser.close();
  }
}

for (const [vpName, viewport] of VIEWPORTS) {
  for (const [name, path] of PAGES) {
    test(`CLS stays under 0.1 with late web fonts: ${name} ${vpName}`, async ({ baseURL }) => {
      const r = await measureCls(viewport, baseURL + path, { delayFonts: true });
      expect(r.cls, `layout shift with late fonts on ${name} ${vpName}`).toBeLessThan(0.1);
    });
  }

  test(`CLS stays under 0.1 when the preview script is late: ${vpName}`, async ({ baseURL }) => {
    const r = await measureCls(viewport, baseURL + "/index.html?preview=content", { delayPreview: true });
    expect(r.previewBanner, "preview banner inserted").toBe(true);
    expect(r.pending, "preview guard released").toBe(false);
    expect(r.cls, `layout shift with late preview script ${vpName}`).toBeLessThan(0.1);
  });
}

test("normal pages are never hidden by the preview guard", async ({ page }) => {
  for (const url of ["/index.html", "/index.html?preview=1", "/thank-you.html", "/404.html"]) {
    await page.goto(url);
    await expect(page.locator("html"), url).not.toHaveClass(/preview-pending/);
    expect(await page.evaluate(() => getComputedStyle(document.body).visibility), url).toBe("visible");
  }
});

test("preview still shows if the preview script fails to load (guard releases)", async ({ page, context }) => {
  await context.route(/content-preview\.js/, (route) => route.abort());
  await page.goto("/index.html?preview=content");
  await expect(page.locator("html")).toHaveClass(/preview-pending/);
  // The guard makes the body transparent (opacity 0), which keeps layout and placeholder counts intact.
  const opacity = () => page.evaluate(() => getComputedStyle(document.body).opacity);
  expect(await opacity()).toBe("0");
  await expect(page.locator("html")).not.toHaveClass(/preview-pending/, { timeout: 5000 });
  expect(await opacity()).toBe("1");
});
