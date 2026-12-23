// Desktop cards polish (branch ux/desktop-cards-polish).
// - From 600px up the four enrollment steps sit in a 2 by 2 grid, so steps 1 and 2 are not mostly
//   empty next to steps 3 and 4, and step 4 is not left alone on a row at tablet widths.
// - The "Bible at the center" card lists approved facts (Bible classes from the Bible, Abeka for
//   core classes, morning reading of God's Word).
// - The enrollment call-to-action heading says "Ask about enrollment", like the other enrollment buttons.
const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ context }) => {
  await context.route(/formsubmit\.co/, (route) => route.abort());
});

async function stepBoxes(page) {
  return page.locator(".steps > li").evaluateAll((els) =>
    els.map((el) => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top), left: Math.round(r.left), width: Math.round(r.width), height: Math.round(r.height) }; })
  );
}

for (const width of [768, 1024, 1280]) {
  test("enrollment steps form a 2 by 2 grid at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/index.html");
    const b = await stepBoxes(page);
    expect(b).toHaveLength(4);
    expect(b[1].top).toBe(b[0].top);
    expect(b[1].left).toBeGreaterThan(b[0].left);
    expect(b[2].top).toBeGreaterThan(b[0].top);
    expect(b[2].left).toBe(b[0].left);
    expect(b[3].top).toBe(b[2].top);
    expect(b[3].left).toBe(b[1].left);
    // Cards in the same row are the same height.
    expect(b[1].height).toBe(b[0].height);
    expect(b[3].height).toBe(b[2].height);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("enrollment steps stay in one column on a phone (390px)", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/index.html");
  const b = await stepBoxes(page);
  for (let i = 1; i < 4; i++) {
    expect(b[i].left).toBe(b[0].left);
    expect(b[i].top).toBeGreaterThan(b[i - 1].top);
  }
});

test("steps keep their order in the 2 by 2 grid", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/index.html");
  const headings = await page.locator(".steps > li > h3").allInnerTexts();
  expect(headings).toEqual(["Contact us", "Visit or tour", "Application", "Enrollment"]);
});

for (const width of [390, 1280]) {
  test("Bible at the center card lists approved facts at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/index.html");
    const card = page.locator("#academics .grid-2 > article").first();
    await expect(card.locator("h3")).toHaveText("Bible at the center");
    const items = card.locator(".bible-points li");
    await expect(items).toHaveCount(3);
    await expect(items.nth(0)).toContainText("taught from the Bible itself");
    await expect(items.nth(1)).toContainText("Abeka");
    await expect(items.nth(2)).toContainText("reading God’s Word");
    const size = await items.first().evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
    expect(size).toBeGreaterThanOrEqual(16);
  });
}

test("enrollment call-to-action heading says Ask about enrollment", async ({ page }) => {
  await page.goto("/index.html");
  await expect(page.locator("#inquiry-title")).toHaveText("Ask about enrollment");
  await expect(page.locator("body")).not.toContainText("Enroll / Schedule a tour");
});
