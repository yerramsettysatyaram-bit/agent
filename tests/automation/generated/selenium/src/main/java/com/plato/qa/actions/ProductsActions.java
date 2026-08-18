package com.plato.qa.actions;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;
import com.plato.qa.objects.ProductsObjects;
import com.plato.qa.utils.WaitUtils;
import java.time.Duration;
import java.util.List;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * ProductsActions - User interaction methods for Products Page
 * PLAT-2 Test Automation - TC-PLAT-2-014 verification
 * 
 * Responsibility: Implements reusable user actions on the Products page
 * Used to verify successful login and post-login state
 * Uses ProductsObjects for locators
 */
public class ProductsActions {

    private WebDriver driver;
    private WebDriverWait wait;
    private static final Logger logger = LoggerFactory.getLogger(ProductsActions.class);

    public ProductsActions(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    /**
     * Verify that the Products page is displayed
     * TC-PLAT-2-001: Expected result after successful login
     * TC-PLAT-2-014: Verify page loads correctly
     */
    public boolean isProductsPageDisplayed() {
        logger.info("Checking if products page is displayed");
        try {
            WebElement pageTitle = wait.until(ExpectedConditions.visibilityOfElementLocated(ProductsObjects.PAGE_TITLE));
            return pageTitle.isDisplayed();
        } catch (Exception e) {
            logger.warn("Products page is not displayed");
            return false;
        }
    }

    /**
     * Get the Products page title
     * TC-PLAT-2-014: Verify page title
     */
    public String getPageTitle() {
        logger.info("Retrieving page title");
        try {
            WebElement pageTitle = wait.until(ExpectedConditions.visibilityOfElementLocated(ProductsObjects.PAGE_TITLE));
            return pageTitle.getText();
        } catch (Exception e) {
            logger.error("Failed to get page title", e);
            return "";
        }
    }

    /**
     * Check if products list is visible
     * TC-PLAT-2-014: Verify product listings are displayed
     */
    public boolean isProductsListVisible() {
        logger.info("Checking if products list is visible");
        try {
            WebElement productsList = wait.until(ExpectedConditions.visibilityOfElementLocated(ProductsObjects.PRODUCTS_LIST));
            return productsList.isDisplayed();
        } catch (Exception e) {
            logger.warn("Products list is not visible");
            return false;
        }
    }

    /**
     * Get the count of product items displayed
     * TC-PLAT-2-014: Verify products are rendered
     */
    public int getProductItemsCount() {
        logger.info("Retrieving product items count");
        try {
            List<WebElement> productItems = wait.until(ExpectedConditions.presenceOfAllElementsLocatedBy(ProductsObjects.PRODUCT_ITEMS));
            return productItems.size();
        } catch (Exception e) {
            logger.warn("Failed to get product items count");
            return 0;
        }
    }

    /**
     * Check if the page container is displayed
     * TC-PLAT-2-014: Verify page is fully loaded
     */
    public boolean isPageContainerDisplayed() {
        logger.info("Checking if page container is displayed");
        try {
            WebElement pageContainer = wait.until(ExpectedConditions.visibilityOfElementLocated(ProductsObjects.PAGE_CONTAINER));
            return pageContainer.isDisplayed();
        } catch (Exception e) {
            logger.warn("Page container is not displayed");
            return false;
        }
    }

    /**
     * Check if Logout button is present (indicates authenticated state)
     * TC-PLAT-2-001: User session is active
     * TC-PLAT-2-014: Verify authenticated actions are available
     */
    public boolean isLogoutButtonPresent() {
        logger.info("Checking if logout button is present");
        try {
            WebElement logoutButton = wait.until(ExpectedConditions.presenceOfElementLocated(ProductsObjects.LOGOUT_BUTTON));
            return logoutButton.isDisplayed();
        } catch (Exception e) {
            logger.warn("Logout button is not present");
            return false;
        }
    }

    /**
     * Get the current URL
     * TC-PLAT-2-014: Verify page navigation
     */
    public String getCurrentUrl() {
        logger.info("Retrieving current URL");
        return driver.getCurrentUrl();
    }

    /**
     * Wait for page to load completely
     * TC-PLAT-2-001, TC-PLAT-2-014: Wait for page navigation to complete
     */
    public void waitForPageLoad() {
        logger.info("Waiting for products page to load");
        wait.until(ExpectedConditions.visibilityOfElementLocated(ProductsObjects.PAGE_TITLE));
    }
}
