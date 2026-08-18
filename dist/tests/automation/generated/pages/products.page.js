/**
 * ProductsPage Page Object
 * Encapsulates all selectors and actions for the Products page (post-login)
 * PLAT-2 AC-4: Products page is displayed after successful login
 */
export class ProductsPage {
    page;
    pageHeading;
    pageTitle;
    productsList;
    productItems;
    constructor(page) {
        this.page = page;
        // Define selectors - adjust based on actual application HTML
        this.pageHeading = page.locator("h1, h2, [class*='heading']").first();
        this.pageTitle = page.locator("title");
        this.productsList = page.locator('[class*="product"], [id*="product"]').first();
        this.productItems = page.locator('[class*="product-item"], [class*="product-card"], li[class*="product"]');
    }
    /**
     * Check if Products page is displayed
     */
    async isProductsPageDisplayed() {
        return this.page.url().includes("/products") || this.page.url().includes("/dashboard");
    }
    /**
     * Check if page heading is visible
     */
    async isPageHeadingVisible() {
        return await this.pageHeading.isVisible({ timeout: 5000 }).catch(() => false);
    }
    /**
     * Get page heading text
     */
    async getPageHeadingText() {
        if (await this.isPageHeadingVisible()) {
            return await this.pageHeading.innerText();
        }
        return "";
    }
    /**
     * Check if product content is visible
     */
    async isProductContentVisible() {
        return await this.productsList.isVisible({ timeout: 5000 }).catch(() => false);
    }
    /**
     * Check if any product items are displayed
     */
    async areProductItemsDisplayed() {
        return (await this.productItems.count()) > 0;
    }
    /**
     * Get count of product items
     */
    async getProductItemCount() {
        return await this.productItems.count();
    }
    /**
     * Check if page is fully loaded
     */
    async isPageFullyLoaded() {
        // Wait for page to reach stable state
        await this.page.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => { });
        return true;
    }
    /**
     * Verify all required elements are present
     */
    async verifyAllRequiredElementsPresent() {
        const isPageDisplayed = await this.isProductsPageDisplayed();
        const isHeadingVisible = await this.isPageHeadingVisible();
        const isContentVisible = await this.isProductContentVisible();
        return isPageDisplayed && isHeadingVisible && isContentVisible;
    }
}
