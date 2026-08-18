package com.plato.qa.pages;

import org.openqa.selenium.WebDriver;
import com.plato.qa.objects.ProductsObjects;
import com.plato.qa.actions.ProductsActions;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * ProductsPage - Page Object for Products Page
 * PLAT-2 Test Automation - TC-PLAT-2-001, TC-PLAT-2-014
 * 
 * Responsibility: Represents the logical Products page and composes:
 * - ProductsObjects (locators)
 * - ProductsActions (user interactions)
 * 
 * Used to verify successful login and post-login functionality
 * This class does NOT contain:
 * - Raw selectors (use ProductsObjects)
 * - Business logic (use ProductsActions)
 */
public class ProductsPage {

    private WebDriver driver;
    private ProductsActions actions;
    private static final Logger logger = LoggerFactory.getLogger(ProductsPage.class);

    public ProductsPage(WebDriver driver) {
        this.driver = driver;
        this.actions = new ProductsActions(driver);
        logger.info("ProductsPage initialized");
    }

    /**
     * Get the ProductsActions instance
     * Tests use this to access all user interaction methods
     */
    public ProductsActions getActions() {
        return actions;
    }

    /**
     * Verify that the Products page is fully loaded and functional
     * TC-PLAT-2-001: Successful login shows Products page
     * TC-PLAT-2-014: Verify all required elements are present
     */
    public boolean verifyProductsPageLoaded() {
        logger.info("Verifying products page is loaded");
        actions.waitForPageLoad();
        return actions.isProductsPageDisplayed() && 
               actions.isProductsListVisible() && 
               actions.isPageContainerDisplayed();
    }

    /**
     * Verify user is in authenticated state
     * TC-PLAT-2-001: Session is active after login
     */
    public boolean verifyAuthenticatedState() {
        logger.info("Verifying authenticated state");
        return actions.isLogoutButtonPresent() && 
               actions.isProductsPageDisplayed();
    }
}
