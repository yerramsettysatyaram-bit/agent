package com.plato.qa.pages;

import org.openqa.selenium.WebDriver;
import com.plato.qa.objects.LoginObjects;
import com.plato.qa.actions.LoginActions;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * LoginPage - Page Object for Login Page
 * PLAT-2 Test Automation
 * 
 * Responsibility: Represents the logical Login page and composes:
 * - LoginObjects (locators)
 * - LoginActions (user interactions)
 * 
 * This class does NOT contain:
 * - Raw selectors (use LoginObjects)
 * - Business logic (use LoginActions)
 * - Test data (use PLAT2LoginTestData)
 */
public class LoginPage {

    private WebDriver driver;
    private LoginActions actions;
    private static final Logger logger = LoggerFactory.getLogger(LoginPage.class);

    public LoginPage(WebDriver driver) {
        this.driver = driver;
        this.actions = new LoginActions(driver);
        logger.info("LoginPage initialized");
    }

    /**
     * Get the LoginActions instance
     * Tests use this to access all user interaction methods
     */
    public LoginActions getActions() {
        return actions;
    }

    /**
     * Convenience method: Navigate to login page
     */
    public void navigateTo(String baseUrl) {
        actions.navigateToLoginPage(baseUrl);
    }

    /**
     * Convenience method: Perform login with credentials
     * Combines multiple actions: navigate -> enter username -> enter password -> click login
     */
    public void performLogin(String baseUrl, String username, String password) {
        actions.login(baseUrl, username, password);
    }
}
