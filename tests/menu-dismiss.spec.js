// Mobile header menu closes when the user moves on (a11y/menu-form-keyboard).
// Nothing here submits the inquiry form; requests to formsubmit.co are blocked anyway.
const { test, expect } = require("@playwright/test");

test.beforeEach(async ({ context }) => {
  await context.route(/formsubmit\.co/, (route) => route.abort());
});

const PAGES = ["/index.html", "/thank-you.html", "/404.html"];
const isOpen = (page) => page.locator("details.nav-menu").evaluate((m) => m.open);

async function openMenu(page) {
  await page.locator("summary.nav-toggle").click();
  expect(await isOpen(page)).toBe(true);
}

for (const width of [390, 800]) {
  test.describe("mobile menu dismiss at " + width + "px", () => {
    test.use({ viewport: { width, height: 844 } });

    for (const path of PAGES) {
      test(path + ": Tab past the last menu item closes the menu", async ({ page }) => {
        await page.goto(path);
        await openMenu(page);
        await page.locator("details.nav-menu nav a").last().focus();
        await page.keyboard.press("Tab");
        expect(await page.evaluate(() => !!document.activeElement.closest("details.nav-menu"))).toBe(false);
        expect(await isOpen(page)).toBe(false);
      });

      test(path + ": Shift+Tab back before the Menu button closes the menu", async ({ page }) => {
        await page.goto(path);
        await openMenu(page);
        await page.locator("summary.nav-toggle").focus();
        await page.keyboard.press("Shift+Tab");
        expect(await page.evaluate(() => !!document.activeElement.closest("details.nav-menu"))).toBe(false);
        expect(await isOpen(page)).toBe(false);
      });

      test(path + ": tapping outside the open menu closes it", async ({ page }) => {
        await page.goto(path);
        await openMenu(page);
        await page.mouse.click(20, 600);
        expect(await isOpen(page)).toBe(false);
      });
    }

    test("moving focus inside the menu keeps it open", async ({ page }) => {
      await page.goto("/index.html");
      await openMenu(page);
      await page.keyboard.press("Tab");
      await expect(page.locator("details.nav-menu nav a").first()).toBeFocused();
      for (let i = 0; i < 3; i++) await page.keyboard.press("Tab");
      expect(await page.evaluate(() => !!document.activeElement.closest("details.nav-menu"))).toBe(true);
      expect(await isOpen(page)).toBe(true);
      await page.keyboard.press("Shift+Tab");
      expect(await isOpen(page)).toBe(true);
    });

    test("tapping inside the open menu keeps it open, and Menu still toggles it shut", async ({ page }) => {
      await page.goto("/index.html");
      await openMenu(page);
      const box = await page.locator("details.nav-menu nav").boundingBox();
      await page.mouse.click(box.x + 4, box.y + 4); // padding, not a link
      expect(await isOpen(page)).toBe(true);
      await page.locator("summary.nav-toggle").click();
      expect(await isOpen(page)).toBe(false);
      await page.locator("summary.nav-toggle").click();
      expect(await isOpen(page)).toBe(true);
    });

    test("Escape still closes the menu and returns focus to Menu", async ({ page }) => {
      await page.goto("/index.html");
      await openMenu(page);
      await page.keyboard.press("Tab");
      await page.keyboard.press("Escape");
      expect(await isOpen(page)).toBe(false);
      await expect(page.locator("summary.nav-toggle")).toBeFocused();
    });

    test("choosing a menu link still closes the menu and jumps to the section", async ({ page }) => {
      await page.goto("/index.html");
      await openMenu(page);
      await page.locator("details.nav-menu nav a[href='#faq']").click();
      await expect(page).toHaveURL(/#faq$/);
      expect(await isOpen(page)).toBe(false);
    });
  });
}

test.describe("desktop: menu script does not interfere", () => {
  test.use({ viewport: { width: 1280, height: 900 } });
  test("desktop nav stays visible after outside clicks and Tab", async ({ page }) => {
    await page.goto("/index.html");
    await expect(page.locator(".nav-desktop")).toBeVisible();
    await page.mouse.click(20, 600);
    await page.keyboard.press("Tab");
    await expect(page.locator(".nav-desktop a[href='#faq']")).toBeVisible();
    await expect(page.locator("summary.nav-toggle")).toBeHidden();
  });
});
