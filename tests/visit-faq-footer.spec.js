// Visit, FAQ and footer polish (branch ux/visit-faq-footer).
// - The FAQ answers four more questions families ask, using only facts already on the page:
//   curriculum, accreditation, class size and school hours.
// - On phones the footer's quick links sit in two columns, each link still at least 44px tall.
// - Links to #day-at-tba and #registration-timeline no longer hide their target behind the sticky header.
const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ context }) => {
  await context.route(/formsubmit\.co/, (route) => route.abort());
});

const NEW_FAQ = [
  ["What curriculum do you use?", "We mainly use Abeka curriculum for our main and core classes, though not for every class. Bible classes are taught from the Bible itself."],
  ["Is Temple Baptist Academy accredited?", "accredited by the National Association of Private Schools (NAPS)"],
  ["How big are the classes?", "1 to 4 students per grade and fewer than 20 students per teacher"],
  ["What are the school hours?", "8:00 a.m. to 3:50 p.m."],
];

for (const width of [390, 1280]) {
  test("FAQ answers curriculum, accreditation, class size and hours at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/index.html");
    await expect(page.locator("#faq details")).toHaveCount(10);
    for (const [q, a] of NEW_FAQ) {
      const item = page.locator("#faq details").filter({ has: page.locator("summary", { hasText: q }) });
      await expect(item).toHaveCount(1);
      await item.locator("summary").click();
      await expect(item).toHaveAttribute("open", "");
      await expect(item).toContainText(a);
      const box = await item.locator("summary").boundingBox();
      expect(box.height).toBeGreaterThanOrEqual(44);
    }
    // The new questions come before "How do I enroll?", keeping enrollment questions together at the end.
    const qs = await page.locator("#faq summary h3").allInnerTexts();
    expect(qs.indexOf("What are the school hours?")).toBeLessThan(qs.indexOf("How do I enroll?"));
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("FAQ hours answer links to A day at TBA", async ({ page }) => {
  await page.goto("/index.html");
  const link = page.locator('#faq a[href="#day-at-tba"]');
  await expect(link).toHaveCount(1);
});

for (const width of [360, 390, 520]) {
  test("footer quick links are in two columns at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/index.html");
    const links = page.locator('.site-footer nav[aria-label="Footer quick links"] li a');
    await expect(links).toHaveCount(6);
    const b = await links.evaluateAll((els) => els.map((el) => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top), left: Math.round(r.left), h: r.height, w: r.width }; }));
    expect(b[1].top).toBe(b[0].top);
    expect(b[1].left).toBeGreaterThan(b[0].left);
    expect(b[2].top).toBeGreaterThan(b[0].top);
    for (const x of b) {
      expect(x.h).toBeGreaterThanOrEqual(44);
      expect(x.w).toBeGreaterThanOrEqual(44);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("footer quick links stay in one column on wider screens (768px)", async ({ page }) => {
  await page.setViewportSize({ width: 768, height: 900 });
  await page.goto("/index.html");
  const tops = await page.locator('.site-footer nav[aria-label="Footer quick links"] li a').evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().top)));
  expect(new Set(tops).size).toBe(6);
});

for (const width of [390, 768, 1280]) {
  for (const id of ["day-at-tba", "registration-timeline"]) {
    test("#" + id + " lands below the sticky header at " + width + "px", async ({ page }) => {
      await page.setViewportSize({ width, height: 844 });
      await page.goto("/index.html#" + id);
      await page.waitForTimeout(300);
      const top = await page.locator("#" + id).evaluate((el) => el.getBoundingClientRect().top);
      const headerBottom = await page.locator(".site-header").evaluate((el) => el.getBoundingClientRect().bottom);
      // Same offset as the sections use, which can sit a few pixels under the header on phones.
      expect(top).toBeGreaterThanOrEqual(headerBottom - 12);
      expect(top).toBeLessThan(844 / 2);
    });
  }
}
