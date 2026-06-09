import { test, expect } from "@playwright/test";
import { viewports } from "../playwright.config";

const APP_PAGES = [
  { path: "/dashboard", name: "Dashboard" },
  { path: "/clients", name: "Clients" },
  { path: "/projects", name: "Projects" },
  { path: "/invoices", name: "Invoices" },
  { path: "/settings", name: "Settings" },
] as const;

test.describe("App pages responsive layout", () => {
  for (const { path, name } of APP_PAGES) {
    test(`${name} mobile (375×812): fits viewport, no horizontal scroll`, async ({ page }) => {
      await page.goto(path);
      await page.setViewportSize(viewports.mobile);
      await page.waitForTimeout(300);

      // The sidebar is an <aside> with bg-sidebar class.
      // On mobile it starts closed (w-0 overflow-hidden).
      // Look for the hamburger/menu toggle button in the header
      const menuButton = page.locator('header button[aria-label="Toggle sidebar"]');
      await expect(menuButton).toBeVisible();

      // Main content should be visible
      const main = page.locator("main");
      await expect(main).toBeVisible();

      // No horizontal page scrollbar
      const scrollWidth = await page.evaluate(() => document.body.scrollWidth);
      const viewportWidth = await page.evaluate(() => window.innerWidth);
      expect(scrollWidth).toBeLessThanOrEqual(viewportWidth + 2);

      // Toggle sidebar open - click hamburger button
      await menuButton.click({ force: true });
      await page.waitForTimeout(400);

      // Sidebar should now be visible as overlay (w-[260px])
      // Check by verifying the sidebar has a positive width after toggle
      const sidebar = page.locator("aside.bg-sidebar");
      const sidebarBox = await sidebar.boundingBox();
      expect(sidebarBox).not.toBeNull();
      expect(sidebarBox!.width).toBeGreaterThanOrEqual(200);
    });

    test(`${name} tablet (768×1024): readable, no scroll`, async ({ page }) => {
      await page.goto(path);
      await page.setViewportSize(viewports.tablet);
      await page.waitForTimeout(300);

      // Main content should be visible
      const main = page.locator("main");
      await expect(main).toBeVisible();

      // No horizontal scroll
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const viewportWidth = await page.evaluate(() => window.innerWidth);
      expect(scrollWidth).toBeLessThanOrEqual(viewportWidth + 16);
    });

    test(`${name} desktop (1280×800): full sidebar, complete layout`, async ({ page }) => {
      await page.goto(path);
      await page.setViewportSize(viewports.desktop);
      await page.waitForTimeout(300);

      // Sidebar should be visible and full-width (static, not overlay)
      const sidebar = page.locator("aside.bg-sidebar");
      await expect(sidebar).toBeVisible();
      const sidebarBox = await sidebar.boundingBox();
      expect(sidebarBox?.width).toBeGreaterThanOrEqual(250);

      // Sidebar should have nav links visible
      const navLinks = sidebar.locator("a");
      await expect(navLinks.first()).toBeVisible();

      // Main content should fill the remaining space
      const main = page.locator("main");
      await expect(main).toBeVisible();

      // No horizontal page scroll
      const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
      const viewportWidth = await page.evaluate(() => window.innerWidth);
      expect(scrollWidth).toBeLessThanOrEqual(viewportWidth + 2);

      // Header should NOT have the mobile hamburger button (hidden at md+)
      const hamburger = page.locator('header button[aria-label="Toggle sidebar"]');
      await expect(hamburger).not.toBeVisible();
    });
  }

  test("no console errors on app pages at mobile", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    for (const { path } of APP_PAGES) {
      await page.goto(path);
      await page.setViewportSize(viewports.mobile);
      await page.waitForTimeout(300);
    }
    expect(errors).toHaveLength(0);
  });

  test("no console errors on app pages at desktop", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    for (const { path } of APP_PAGES) {
      await page.goto(path);
      await page.setViewportSize(viewports.desktop);
      await page.waitForTimeout(300);
    }
    expect(errors).toHaveLength(0);
  });
});
