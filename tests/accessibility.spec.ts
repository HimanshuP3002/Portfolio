import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page, type TestInfo } from "@playwright/test";

async function expectNoAccessibilityViolations(
    page: Page,
    testInfo: TestInfo
) {
    const results = await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"])
        .analyze();

    await testInfo.attach("axe-accessibility-results", {
        body: JSON.stringify(results, null, 2),
        contentType: "application/json",
    });

    const violations = results.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        description: violation.description,
        targets: violation.nodes.map((node) => node.target.join(" ")),
    }));

    expect(violations).toEqual([]);
}

test.describe("automated accessibility", () => {
    test("homepage meets WCAG A and AA checks", async ({ page }, testInfo) => {
        await page.goto("/");
        await expect(page.locator("#main-content")).toBeVisible();

        await expectNoAccessibilityViolations(page, testInfo);
    });

    test("project page meets WCAG A and AA checks", async ({ page }, testInfo) => {
        await page.goto("/projects/prepwise");
        await expect(page.locator("#main-content")).toBeVisible();

        await expectNoAccessibilityViolations(page, testInfo);
    });

    test("keyboard users can skip directly to main content", async ({ page }) => {
        await page.goto("/");

        const skipLink = page.getByRole("link", { name: "Skip to main content" });

        await page.keyboard.press("Tab");
        await expect(skipLink).toBeFocused();
        await expect(skipLink).toBeVisible();

        await page.keyboard.press("Enter");
        await expect(page.locator("#main-content")).toBeFocused();
    });
});
