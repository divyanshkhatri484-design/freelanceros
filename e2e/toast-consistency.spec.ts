import { test, expect } from "@playwright/test";

test.describe("Toast notification consistency across app pages", () => {
  const checkToast = async (page: any, expectedText?: string) => {
    // The toast container is a fixed div at bottom-right
    // It contains the toast message and a close button
    const toastContainer = page.locator(".fixed.bottom-4.right-4.z-50");
    const toast = toastContainer.locator("> div").first();

    // Wait for toast to appear (slide-in animation)
    await expect(toast).toBeVisible({ timeout: 3000 });

    // Check it has the animate-slide-in class
    await expect(toast).toHaveClass(/animate-slide-in/);

    // Check it has rounded corners and shadow
    await expect(toast).toHaveClass(/rounded-lg/);
    await expect(toast).toHaveClass(/shadow-lg/);

    // Check it has white text
    await expect(toast).toHaveClass(/text-white/);

    // Check it has a close button with X
    const closeButton = toast.locator("button");
    await expect(closeButton).toBeVisible();
    await expect(closeButton).toHaveText("✕");

    // Verify the message text if provided
    if (expectedText) {
      await expect(toast).toContainText(expectedText);
    }

    // Click close and verify toast disappears
    await closeButton.click();
    await expect(toast).not.toBeVisible({ timeout: 2000 });
  };

  test("clients page: View button triggers info toast", async ({ page }) => {
    await page.goto("/clients");
    await page.waitForTimeout(500);

    // Click the first "View" button in the client table
    const viewButton = page.locator("button", { hasText: "View" }).first();
    await viewButton.click();

    await checkToast(page, "Viewing details for");
  });

  test("projects page: View button triggers info toast", async ({ page }) => {
    await page.goto("/projects");
    await page.waitForTimeout(500);

    // Click the first "View" button in the project table
    const viewButton = page.locator("button", { hasText: "View" }).first();
    await viewButton.click();

    await checkToast(page, "Viewing details for");
  });

  test("settings page: Save Changes triggers success toast", async ({ page }) => {
    await page.goto("/settings");
    await page.waitForTimeout(500);

    // Click "Save Changes" button in the Profile section
    const saveButton = page.locator("button", { hasText: "Save Changes" });
    await saveButton.click();

    // Success toast should appear (green/emerald background)
    const toastContainer = page.locator(".fixed.bottom-4.right-4.z-50");
    const toast = toastContainer.locator("> div").first();
    await expect(toast).toBeVisible({ timeout: 3000 });
    await expect(toast).toHaveClass(/animate-slide-in/);
    await expect(toast).toContainText("Profile saved successfully");

    // Success variant should use emerald background
    await expect(toast).toHaveClass(/bg-emerald/);

    // Dismiss
    const closeButton = toast.locator("button");
    await closeButton.click();
    await expect(toast).not.toBeVisible({ timeout: 2000 });
  });

  test("settings page: notification toggle triggers info toast", async ({ page }) => {
    await page.goto("/settings");
    await page.waitForTimeout(500);

    // Click the first notification toggle switch
    const toggle = page.locator("section#notifications button.relative").first();
    await toggle.click();

    const toastContainer = page.locator(".fixed.bottom-4.right-4.z-50");
    const toast = toastContainer.locator("> div").first();
    await expect(toast).toBeVisible({ timeout: 3000 });
    await expect(toast).toHaveClass(/animate-slide-in/);

    // Info variant should use blue background
    await expect(toast).toHaveClass(/bg-blue/);

    // Dismiss
    const closeButton = toast.locator("button");
    await closeButton.click();
    await expect(toast).not.toBeVisible({ timeout: 2000 });
  });

  test("no console errors during toast lifecycle", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    // Test toasts across all 3 pages
    await page.goto("/clients");
    await page.waitForTimeout(300);
    await page.locator("button", { hasText: "View" }).first().click();
    await page.waitForTimeout(500);
    await page.locator(".fixed.bottom-4.right-4.z-50 button").first().click();

    await page.goto("/projects");
    await page.waitForTimeout(300);
    await page.locator("button", { hasText: "View" }).first().click();
    await page.waitForTimeout(500);
    await page.locator(".fixed.bottom-4.right-4.z-50 button").first().click();

    await page.goto("/settings");
    await page.waitForTimeout(300);
    await page.locator("button", { hasText: "Save Changes" }).click();
    await page.waitForTimeout(500);
    await page.locator(".fixed.bottom-4.right-4.z-50 button").first().click();

    expect(errors).toHaveLength(0);
  });
});
