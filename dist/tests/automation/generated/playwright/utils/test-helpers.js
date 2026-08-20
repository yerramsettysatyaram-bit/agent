/**
 * Utility function to extract error messages from various possible DOM structures
 */
export async function getErrorMessageText(page) {
    const errorLocators = [
        page.locator('[role="alert"]'),
        page.locator('.error'),
        page.locator('.alert-danger'),
        page.locator('[class*="error-message"]'),
    ];
    for (const locator of errorLocators) {
        try {
            if (await locator.isVisible().catch(() => false)) {
                return await locator.textContent().catch(() => "");
            }
        }
        catch {
            // Continue to next locator
        }
    }
    return "";
}
/**
 * Utility to wait for page navigation with timeout
 */
export async function waitForPageTransition(page, timeoutMs = 5000) {
    try {
        await page.waitForLoadState("domcontentloaded", { timeout: timeoutMs });
    }
    catch {
        // Page might have already loaded
    }
}
/**
 * Utility to verify user is on login page
 */
export function isLoginPageUrl(url) {
    return /.*login.*/i.test(url);
}
/**
 * Utility to verify user is on products/dashboard page
 */
export function isProductsPageUrl(url) {
    return /.*(?:products|home|dashboard).*/i.test(url);
}
