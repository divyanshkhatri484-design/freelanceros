import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test.describe("Landing page accessibility audit", () => {
  test("should have no critical or serious accessibility violations", async ({ page }) => {
    await page.goto("/");
    await page.waitForTimeout(1500); // wait for animations to settle

    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "best-practice"])
      .analyze();

    // Print summary
    console.log(`\nAccessibility violations found: ${results.violations.length}`);
    console.log(`Passes: ${results.passes.length}`);
    console.log(`Incomplete: ${results.incomplete.length}`);

    // Print detailed violations
    for (const violation of results.violations) {
      console.log(`\n❌ ${violation.impact?.toUpperCase()}: ${violation.help}`);
      console.log(`   ${violation.helpUrl}`);
      console.log(`   Elements affected: ${violation.nodes.length}`);
      for (const node of violation.nodes.slice(0, 3)) {
        console.log(`   - ${node.html.slice(0, 120)}`);
        if (node.failureSummary) {
          console.log(`     ${node.failureSummary.slice(0, 150)}`);
        }
      }
    }

    // We only fail on critical and serious violations
    const criticalSerious = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );

    expect(criticalSerious).toHaveLength(0);
  });
});
