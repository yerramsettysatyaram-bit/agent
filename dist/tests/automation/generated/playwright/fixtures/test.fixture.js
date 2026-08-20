import { test as base } from "@playwright/test";
export const test = base.extend({
    loginPage: async ({ page }, use) => {
        // Navigate to login page before test
        await page.goto("/", { waitUntil: "domcontentloaded" });
        await use(page);
    },
});
export { expect } from "@playwright/test";
