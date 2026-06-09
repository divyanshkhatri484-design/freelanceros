import { defineConfig } from "@playwright/test";

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";

/**
 * Viewport presets matching standard device sizes.
 */
export const viewports = {
  /** Mobile – matches Tailwind's default <sm breakpoint */
  mobile: { width: 375, height: 812 },
  /** Tablet – matches Tailwind's md breakpoint */
  tablet: { width: 768, height: 1024 },
  /** Desktop – matches Tailwind's xl breakpoint */
  desktop: { width: 1280, height: 800 },
} as const;

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: "list",
  use: {
    baseURL: BASE_URL,
    viewport: viewports.desktop,
    trace: "on-first-retry",
  },
});
