import { expect, test } from "@playwright/test";

const viewports = [
    { name: "small mobile", width: 360, height: 800 },
    { name: "mobile", width: 390, height: 844 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "laptop", width: 1024, height: 768 },
    { name: "desktop", width: 1440, height: 900 },
] as const;

test.describe("responsive layout", () => {
    for (const viewport of viewports) {
        test(`${viewport.name} (${viewport.width}px) has no horizontal overflow`, async ({ page }) => {
            await page.setViewportSize({
                width: viewport.width,
                height: viewport.height,
            });
            await page.goto("/");

            await expect(page.locator("#home")).toBeVisible();
            await expect(page.locator("#main-content")).toBeVisible();

            const layout = await page.evaluate(() => {
                const root = document.documentElement;
                const body = document.body;
                const header = document.querySelector("header")?.getBoundingClientRect();
                const heroHeading = document.querySelector("#home h1")?.getBoundingClientRect();

                return {
                    viewportWidth: window.innerWidth,
                    documentWidth: Math.max(root.scrollWidth, body.scrollWidth),
                    headerLeft: header?.left ?? 0,
                    headerRight: header?.right ?? 0,
                    headingLeft: heroHeading?.left ?? 0,
                    headingRight: heroHeading?.right ?? 0,
                };
            });

            expect(layout.documentWidth).toBeLessThanOrEqual(layout.viewportWidth + 1);
            expect(layout.headerLeft).toBeGreaterThanOrEqual(0);
            expect(layout.headerRight).toBeLessThanOrEqual(layout.viewportWidth + 1);
            expect(layout.headingLeft).toBeGreaterThanOrEqual(0);
            expect(layout.headingRight).toBeLessThanOrEqual(layout.viewportWidth + 1);

            const desktopNavigation = page.getByRole("navigation", { name: "Main navigation" });
            const menuButton = page.getByRole("button", { name: "Open menu" });

            if (viewport.width >= 1280) {
                await expect(desktopNavigation).toBeVisible();
                await expect(menuButton).toBeHidden();
            } else {
                await expect(desktopNavigation).toBeHidden();
                await expect(menuButton).toBeVisible();

                const buttonBox = await menuButton.boundingBox();

                expect(buttonBox?.width).toBeGreaterThanOrEqual(44);
                expect(buttonBox?.height).toBeGreaterThanOrEqual(44);
            }
        });
    }

    test("mobile navigation opens without changing page width", async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 });
        await page.goto("/");

        const menuButton = page.getByRole("button", { name: "Open menu" });

        await expect(menuButton).toBeEnabled();
        await menuButton.click();

        await expect(page.getByRole("navigation", { name: "Mobile navigation" })).toBeVisible();
        await expect(page.getByRole("button", { name: "Close menu" })).toBeVisible();

        const widths = await page.evaluate(() => ({
            viewport: window.innerWidth,
            document: document.documentElement.scrollWidth,
        }));

        expect(widths.document).toBeLessThanOrEqual(widths.viewport + 1);
    });
});
