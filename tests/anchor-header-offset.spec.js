// In-page anchor offset (branch fix/anchor-header-offset).
// After jumping to any in-page anchor, the target's full top edge (including its border and padding)
// must sit at or below the bottom edge of the sticky header. Before this change the top of the target
// sat about 9px under the header at 360-390px, about 33px at 320px, and well under it between 801 and
// 1153px, where the header nav wraps onto two rows.
const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ context }) => {
  await context.route(/formsubmit\.co/, (route) => route.abort());
});

const anchors = ["main", "about", "academics", "day-at-tba", "enroll", "inquiry", "registration-timeline", "visit", "faq", "contact", "events"];

async function landing(page, id) {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.goto("/index.html#" + id);
  await page.waitForTimeout(250);
  return page.evaluate((id) => {
    const t = document.getElementById(id).getBoundingClientRect();
    const h = document.querySelector(".site-header").getBoundingClientRect();
    const atEnd = Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 1;
    return { top: t.top, headerBottom: h.bottom, atEnd };
  }, id);
}

for (const width of [320, 360, 361, 362, 390, 412, 430, 600, 768, 1280]) {
  test("every in-page anchor lands below the sticky header at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/index.html");
    await page.evaluate(() => document.fonts.ready);
    for (const id of anchors) {
      const r = await landing(page, id);
      expect(r.top, "#" + id + " top " + r.top + " vs header bottom " + r.headerBottom).toBeGreaterThanOrEqual(r.headerBottom - 0.5);
      // Not pushed far down either: within 40px of the header, unless the page cannot scroll further.
      if (!r.atEnd) expect(r.top - r.headerBottom, "#" + id + " gap").toBeLessThanOrEqual(40);
    }
  });
}

for (const width of [801, 860, 1024, 1153]) {
  test("every in-page anchor clears the taller wrapped header at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/index.html");
    await page.evaluate(() => document.fonts.ready);
    for (const id of anchors) {
      const r = await landing(page, id);
      expect(r.top, "#" + id + " top " + r.top + " vs header bottom " + r.headerBottom).toBeGreaterThanOrEqual(r.headerBottom - 0.5);
    }
  });
}

for (const width of [390, 1280]) {
  test("clicking header and in-page links lands below the sticky header at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/index.html");
    await page.evaluate(() => document.fonts.ready);
    for (const id of ["day-at-tba", "registration-timeline", "inquiry", "faq"]) {
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.locator('a[href="#' + id + '"]').first().evaluate((a) => a.click());
      await page.waitForTimeout(300);
      const r = await page.evaluate((id) => ({
        top: document.getElementById(id).getBoundingClientRect().top,
        headerBottom: document.querySelector(".site-header").getBoundingClientRect().bottom,
      }), id);
      expect(r.top, "#" + id).toBeGreaterThanOrEqual(r.headerBottom - 0.5);
    }
  });
}

test("anchor offset uses scroll padding on html and no longer needs per-target scroll margins", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/index.html");
  const v = await page.evaluate(() => ({
    pad: getComputedStyle(document.documentElement).scrollPaddingTop,
    margins: ["#about", "#inquiry", "#day-at-tba", "#registration-timeline"].map((s) => getComputedStyle(document.querySelector(s)).scrollMarginTop),
  }));
  expect(parseFloat(v.pad)).toBeGreaterThan(96.6);
  for (const m of v.margins) expect(m).toBe("0px");
});
