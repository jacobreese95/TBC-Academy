// Print fixes (branch fix/print-background-and-jumps).
// 1. Printed pages had a pale teal background because the teal-forward body background came after the
//    original print rule that set the body to white.
// 2. The "Academics", "Enrollment" and "Contact" jump buttons between sections (.section-next) were
//    printed, sometimes alone at the top or bottom of a page, although they do nothing on paper.
const { test, expect } = require("@playwright/test");

const PAGES = ["/index.html", "/thank-you.html", "/404.html"];

test.beforeEach(async ({ context }) => {
  await context.route(/formsubmit\.co/, (route) => route.abort());
});

for (const path of PAGES) {
  test(path + ": printed page background is white", async ({ page }) => {
    await page.goto(path);
    await page.emulateMedia({ media: "print" });
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(255, 255, 255)");
  });

  test(path + ": screen page background is unchanged (pale teal)", async ({ page }) => {
    await page.goto(path);
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe("rgb(242, 248, 248)");
  });
}

test("home page: the jump buttons between sections are hidden in print and shown on screen", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/index.html");
  const next = page.locator(".section-next");
  await expect(next).toHaveCount(3);
  for (let i = 0; i < 3; i++) await expect(next.nth(i)).toBeVisible();
  await page.emulateMedia({ media: "print" });
  for (let i = 0; i < 3; i++) await expect(next.nth(i)).toBeHidden();
  // The section links in the header still print, so the printed page keeps its navigation labels.
  await expect(page.locator(".nav-desktop a[href='#academics']")).toBeVisible();
});

test("home page: earlier print rules still apply", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto("/index.html");
  await page.emulateMedia({ media: "print" });
  await expect(page.locator(".skip-link")).toBeHidden();
  await expect(page.locator(".site-header")).toHaveCSS("position", "static");
  await expect(page.locator(".ministry-bar")).toHaveCSS("background-color", "rgb(0, 76, 84)");
  await expect(page.locator(".site-footer")).toHaveCSS("background-color", "rgb(255, 255, 255)");
});
