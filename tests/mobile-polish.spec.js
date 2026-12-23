// Mobile polish (branch ux/mobile-polish).
// - The phone quick-action bar's main button goes straight to the enrollment inquiry form.
// - The hero's second button says "Ask about enrollment", the same words as the header buttons,
//   instead of "Enroll / Schedule a tour".
// - The About section no longer repeats the hero's opening sentence word for word, and uses
//   only approved facts (K-12, 1 to 4 students per grade).
const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ context }) => {
  await context.route(/formsubmit\.co/, (route) => route.abort());
});

for (const width of [360, 390, 600]) {
  test("phone quick-action bar at " + width + "px: Ask about enrollment jumps to the inquiry form", async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/index.html");
    const bar = page.locator("nav.mobile-cta");
    await expect(bar).toBeVisible();
    const main = bar.locator("a.btn:not(.btn-secondary)");
    await expect(main).toHaveText("Ask about enrollment");
    await expect(main).toHaveAttribute("href", "#inquiry");
    await expect(bar.locator('a[href^="tel:"]')).toHaveAttribute("href", "tel:+13163480260");
    const box = await main.boundingBox();
    expect(box.height).toBeGreaterThanOrEqual(44);
    const size = await main.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeGreaterThanOrEqual(16);
    await main.click();
    await expect(page).toHaveURL(/#inquiry$/);
    await expect(page.locator("#inquiry-form")).toBeInViewport();
    // The form heading is below the sticky header, not hidden behind it.
    const top = await page.locator("#inquiry-form").evaluate((el) => el.getBoundingClientRect().top);
    const headerBottom = await page.locator(".site-header").evaluate((el) => el.getBoundingClientRect().bottom);
    expect(top).toBeGreaterThanOrEqual(headerBottom - 1);
  });
}

test("hero second button says Ask about enrollment and goes to the enrollment section", async ({ page }) => {
  await page.goto("/index.html");
  const btn = page.locator(".hero-actions a.btn-secondary");
  await expect(btn).toHaveText("Ask about enrollment");
  await expect(btn).toHaveAttribute("href", "#enroll");
  await expect(page.locator(".hero-actions")).not.toContainText("Schedule a tour");
});

test("About section lead does not repeat the hero lead and uses approved facts", async ({ page }) => {
  await page.goto("/index.html");
  const hero = (await page.locator(".hero .lead").innerText()).trim();
  const about = (await page.locator("#about .section-lead").innerText()).trim();
  expect(about).not.toBe(hero);
  expect(about).toContain("Kindergarten through 12th grade (K–12)");
  expect(about).toContain("1 to 4 students per grade");
});

// Layout stability: the longer "Ask about enrollment" labels must not change the layout when
// the web font arrives late (the late-font CLS check runs at 412px wide).
for (const width of [320, 360, 390, 412]) {
  test("phone quick-action labels stay on one line at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 823 });
    await page.goto("/index.html");
    const bar = page.locator("nav.mobile-cta");
    const heights = await bar.locator("a.btn").evaluateAll((els) => els.map((el) => el.getBoundingClientRect().height));
    for (const h of heights) expect(h).toBeLessThan(60);
    const wraps = await bar.locator("a.btn").evaluateAll((els) => els.map((el) => getComputedStyle(el).whiteSpace));
    expect(wraps.every((w) => w === "nowrap")).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

for (const width of [360, 390, 412, 430]) {
  test("hero buttons are stacked full width at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 823 });
    await page.goto("/index.html");
    const boxes = await page.locator(".hero-actions a.btn").evaluateAll((els) =>
      els.map((el) => { const r = el.getBoundingClientRect(); return { top: r.top, width: r.width }; })
    );
    const actionsWidth = await page.locator(".hero-actions").evaluate((el) => el.getBoundingClientRect().width);
    expect(boxes[1].top).toBeGreaterThanOrEqual(boxes[0].top + 40);
    for (const b of boxes) expect(Math.abs(b.width - actionsWidth)).toBeLessThanOrEqual(1);
  });
}

test("hero buttons sit side by side on wider screens (600px)", async ({ page }) => {
  await page.setViewportSize({ width: 600, height: 823 });
  await page.goto("/index.html");
  const tops = await page.locator(".hero-actions a.btn").evaluateAll((els) => els.map((el) => el.getBoundingClientRect().top));
  expect(Math.abs(tops[0] - tops[1])).toBeLessThanOrEqual(2);
});
