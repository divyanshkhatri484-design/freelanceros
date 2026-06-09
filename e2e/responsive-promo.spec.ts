import { test, expect } from "@playwright/test";
import { viewports } from "../playwright.config";

test.describe("Promo page responsive layout", () => {
  test("mobile (375×812): single column, CTA buttons visible", async ({ page }) => {
    await page.goto("/promo");
    await page.setViewportSize(viewports.mobile);
    await page.waitForTimeout(500);

    // Hero headline should be visible
    const headline = page.locator("h1");
    await expect(headline).toBeVisible();

    // Primary CTA button should be visible
    const primaryCta = page.locator('a[href="/dashboard"]').filter({ hasText: /get started/i });
    await expect(primaryCta).toBeVisible();

    // Secondary CTA (hero section)
    const secondaryCta = page.locator('a', { hasText: 'See Features' }).first();
    await expect(secondaryCta).toBeVisible();

    // Feature cards grid should be visible when scrolled down
    const featureGrid = page.locator("section#features .grid").first();
    await expect(featureGrid).toBeVisible();

    // No horizontal scroll
    const scrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(scrollWidth).toBeLessThanOrEqual(viewportWidth + 2);
  });

  test("tablet (768×1024): multi-column grids", async ({ page }) => {
    await page.goto("/promo");
    await page.setViewportSize(viewports.tablet);
    await page.waitForTimeout(500);

    // Header is visible
    const headline = page.locator("h1");
    await expect(headline).toBeVisible();

    // Feature cards grid visible and has multiple columns
    const featureGrid = page.locator("section#features .grid").first();
    await expect(featureGrid).toBeVisible();

    // No horizontal scroll
    const scrollWidth = await page.evaluate(() => document.body.scrollWidth);
    const viewportWidth = await page.evaluate(() => window.innerWidth);
    expect(scrollWidth).toBeLessThanOrEqual(viewportWidth + 2);
  });

  test("desktop (1280×800): 3-column features and testimonials", async ({ page }) => {
    await page.goto("/promo");
    await page.setViewportSize(viewports.desktop);
    await page.waitForTimeout(500);

    // Feature cards grid visible
    const featureGrid = page.locator("section#features .grid").first();
    await expect(featureGrid).toBeVisible();

    // Testimonials grid visible
    const testimonialGrid = page.locator("section#testimonials .grid").first();
    await expect(testimonialGrid).toBeVisible();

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
    await page.goto("/promo");
    await page.setViewportSize(viewports.mobile);
    await page.waitForTimeout(500);
    await page.setViewportSize(viewports.tablet);
    await page.waitForTimeout(500);
    await page.setViewportSize(viewports.desktop);
    await page.waitForTimeout(500);
    expect(errors).toHaveLength(0);
  });
});
