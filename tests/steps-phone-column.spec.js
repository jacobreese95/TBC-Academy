// Steps on phones in landscape / small tablets, plus parent-facing polish (branch ux/steps-phone-column).
// - Below 600px the four enrollment steps stack in one column. Between about 500px and 599px they
//   used to fall into two narrow columns, so the text wrapped every few words.
// - "K-12" never breaks after the dash at the end of a line.
// - From 801px up the Contact card shows office, email and campus side by side under the heading.
// - The "Bible at the center" card uses the same morning opening wording as "A day at TBA".
const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ context }) => {
  await context.route(/formsubmit\.co/, (route) => route.abort());
});

async function boxes(page, selector) {
  return page.locator(selector).evaluateAll((els) =>
    els.map((el) => { const r = el.getBoundingClientRect(); return { top: Math.round(r.top), left: Math.round(r.left), width: Math.round(r.width), height: Math.round(r.height) }; })
  );
}

for (const width of [500, 520, 560, 599]) {
  test("enrollment steps are one wide column at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/index.html");
    const b = await boxes(page, ".steps > li");
    expect(b).toHaveLength(4);
    for (let i = 1; i < b.length; i++) {
      expect(b[i].left).toBe(b[0].left);
      expect(b[i].top).toBeGreaterThan(b[i - 1].top);
    }
    // Each card is nearly as wide as the list, not half of it.
    const list = (await boxes(page, ".steps"))[0];
    expect(b[0].width).toBeGreaterThan(list.width * 0.95);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

test("enrollment steps still form a 2 by 2 grid at 600px", async ({ page }) => {
  await page.setViewportSize({ width: 600, height: 900 });
  await page.goto("/index.html");
  const b = await boxes(page, ".steps > li");
  expect(b[1].top).toBe(b[0].top);
  expect(b[1].left).toBeGreaterThan(b[0].left);
});

for (const width of [320, 390, 768, 1024, 1280]) {
  test("K-12 stays on one line at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/index.html");
    await page.evaluate(() => document.querySelectorAll("#faq details").forEach((d) => (d.open = true)));
    const spans = page.locator(".nowrap");
    expect(await spans.count()).toBe(3);
    const rects = await spans.evaluateAll((els) => els.map((el) => el.getClientRects().length + ":" + el.textContent.trim()));
    for (const r of rects) expect(r).toMatch(/^1:K[\u2013-]12$/);
  });
}

for (const width of [801, 1024, 1280]) {
  test("Contact details sit side by side at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/index.html");
    const b = await boxes(page, "#contact .contact > p");
    expect(b).toHaveLength(3);
    expect(b[1].top).toBe(b[0].top);
    expect(b[2].top).toBe(b[0].top);
    expect(b[1].left).toBeGreaterThan(b[0].left);
    expect(b[2].left).toBeGreaterThan(b[1].left);
    // The details are below the heading, so the card uses its full width.
    const h = (await boxes(page, "#contact-title"))[0];
    expect(b[0].top).toBeGreaterThan(h.top);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
}

for (const width of [390, 768]) {
  test("Contact details stay stacked at " + width + "px", async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/index.html");
    const b = await boxes(page, "#contact .contact > p");
    expect(b[1].left).toBe(b[0].left);
    expect(b[1].top).toBeGreaterThan(b[0].top);
  });
}

test("Bible at the center card uses the same morning opening wording as A day at TBA", async ({ page }) => {
  await page.goto("/index.html");
  const card = (await page.locator(".bible-points").innerText()).replace(/\s+/g, " ");
  expect(card).toContain("each morning opens with pledges, a song and prayer, then students spend time reading God");
});

test("Contact links keep 44px tap targets", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/index.html");
  const hs = await page.locator("#contact .contact a").evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
  for (const h of hs) expect(h).toBeGreaterThanOrEqual(44);
});
