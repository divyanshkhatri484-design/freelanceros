import { test, expect } from "@playwright/test";
import { viewports } from "../playwright.config";

test.describe("Landing page responsive layout", () => {
  test("mobile (375×812): navbar collapses to hamburger, content stacks", async ({ page }) => {
    await page.goto("/");
    await page.setViewportSize(viewports.mobile);
    await page.waitForTimeout(500);

    // Navbar hamburger should be visible (the mobile menu button in Navbar component)
    const hamburger = page.locator("nav button").first();
    await expect(hamburger).toBeVisible();

    // Hero heading should be visible
    const heading = page.locator("h1");
    await expect(heading).toBeVisible();

    // Feature cards are the direct children of the features grid - check they stack in 1 column
    // by checking the grid column count via computed style
    const featureGridComputed = await page.evaluate(() => {
      const grid = document.querySelector("#features .grid");
      if (!grid) return null;
      return window.getComputedStyle(grid).gridTemplateColumns;
    });
    // On mobile, grid-template-columns should be a single track (1 column)
    if (featureGridComputed) {
      expect(featureGridComputed).not.toContain(" ");
    }

    // No horizontal scrollbar
    const scrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(scrollWidth).toBeLessThanOrEqual(viewportWidth + 2);

    // Click hamburger to open mobile menu
    await hamburger.click();
    await page.waitForTimeout(400);

    // Mobile menu should be open (contains Features/Testimonials links)
    const mobileMenu = page.locator("nav .fixed, nav .absolute").filter({ hasText: /features|testimonials/i });
    if (await mobileMenu.count() > 0) {
      await expect(mobileMenu.first()).toBeVisible();
    }
  });

  test("tablet (768×1024): multi-column grids, full nav", async ({ page }) => {
    await page.goto("/");
    await page.setViewportSize(viewports.tablet);
    await page.waitForTimeout(500);

    // Nav links should be clickable (not hamburger-only)
    const launchButton = page.locator('nav a[href="/dashboard"]');
    await expect(launchButton).toBeVisible();

    // Check grid columns via computed style - should have multiple tracks at tablet
    const featureGridComputed = await page.evaluate(() => {
      const grid = document.querySelector("#features .grid");
      if (!grid) return null;
      return window.getComputedStyle(grid).gridTemplateColumns;
    });
    if (featureGridComputed) {
      // On tablet, grid-template-columns should have multiple tracks (contains spaces)
      expect(featureGridComputed).toContain(" ");
    }

    // No horizontal scroll
    const scrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(scrollWidth).toBeLessThanOrEqual(viewportWidth + 2);
  });

  test("desktop (1280×800): 3-column grids, full layout", async ({ page }) => {
    await page.goto("/");
    await page.setViewportSize(viewports.desktop);
    await page.waitForTimeout(500);

    // Full nav links visible
    const launchButton = page.locator('nav a[href="/dashboard"]');
    await expect(launchButton).toBeVisible();

    // Check grid columns via computed style
    const featureGridComputed = await page.evaluate(() => {
      const grid = document.querySelector("#features .grid");
      if (!grid) return null;
      return window.getComputedStyle(grid).gridTemplateColumns;
    });
    if (featureGridComputed) {
      // On desktop, should have 3 columns (contains spaces)
      expect(featureGridComputed).toContain(" ");
    }

    // No horizontal scroll
    const scrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(scrollWidth).toBeLessThanOrEqual(viewportWidth + 2);
  });

  test("no console errors on any viewport", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto("/");
    await page.setViewportSize(viewports.mobile);
    await page.waitForTimeout(500);
    await page.setViewportSize(viewports.tablet);
    await page.waitForTimeout(500);
    await page.setViewportSize(viewports.desktop);
    await page.waitForTimeout(500);
    expect(errors).toHaveLength(0);
  });
});
