package com.plato.qa.actions;

import org.openqa.selenium.WebDriver;
import org.openqa.selenium.WebElement;
import org.openqa.selenium.support.ui.WebDriverWait;
import org.openqa.selenium.support.ui.ExpectedConditions;
import com.plato.qa.objects.LoginObjects;
import com.plato.qa.utils.WaitUtils;
import java.time.Duration;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * LoginActions - User interaction methods for Login Page
 * PLAT-2 Test Automation
 * 
 * Responsibility: Implements reusable user actions and workflows on the Login page
 * Uses LoginObjects for locators
 * No selectors defined in this class - all selectors come from LoginObjects
 */
public class LoginActions {

    private WebDriver driver;
    private WebDriverWait wait;
    private static final Logger logger = LoggerFactory.getLogger(LoginActions.class);

    public LoginActions(WebDriver driver) {
        this.driver = driver;
        this.wait = new WebDriverWait(driver, Duration.ofSeconds(10));
    }

    /**
     * Navigate to the Login page
     * Used as precondition for all login test cases
     */
    public void navigateToLoginPage(String baseUrl) {
        logger.info("Navigating to login page: {}", baseUrl);
        driver.navigate().to(baseUrl);
    }

    /**
     * Enter username into the username field
     * TC-PLAT-2-001, TC-PLAT-2-002, TC-PLAT-2-003, etc.
     */
    public void enterUsername(String username) {
        logger.info("Entering username");
        WebElement usernameField = WaitUtils.waitForElement(driver, LoginObjects.USERNAME_INPUT, 10);
        usernameField.clear();
        usernameField.sendKeys(username);
    }

    /**
     * Enter password into the password field
     * TC-PLAT-2-001, TC-PLAT-2-002, TC-PLAT-2-003, etc.
     */
    public void enterPassword(String password) {
        logger.info("Entering password");
        WebElement passwordField = WaitUtils.waitForElement(driver, LoginObjects.PASSWORD_INPUT, 10);
        passwordField.clear();
        passwordField.sendKeys(password);
    }

    /**
     * Click the Login button
     * Used in all login test cases
     */
    public void clickLoginButton() {
        logger.info("Clicking login button");
        WebElement loginButton = WaitUtils.waitForElement(driver, LoginObjects.LOGIN_BUTTON, 10);
        loginButton.click();
    }

    /**
     * Perform complete login with username and password
     * Combines: navigate -> enterUsername -> enterPassword -> clickLoginButton
     * TC-PLAT-2-001: Successful login
     */
    public void login(String baseUrl, String username, String password) {
        logger.info("Performing login with username: {}", username);
        navigateToLoginPage(baseUrl);
        enterUsername(username);
        enterPassword(password);
        clickLoginButton();
    }

    /**
     * Check if error message is displayed
     * TC-PLAT-2-002, TC-PLAT-2-003, TC-PLAT-2-004: Invalid credentials
     * TC-PLAT-2-010: SQL injection attempt
     */
    public boolean isErrorMessageDisplayed() {
        logger.info("Checking if error message is displayed");
        try {
            WebElement errorElement = wait.until(ExpectedConditions.visibilityOfElementLocated(LoginObjects.ERROR_MESSAGE));
            return errorElement.isDisplayed();
        } catch (Exception e) {
            logger.warn("Error message not found");
            return false;
        }
    }

    /**
     * Get the error message text
     * TC-PLAT-2-002, TC-PLAT-2-003, TC-PLAT-2-004, TC-PLAT-2-010, TC-PLAT-2-015
     */
    public String getErrorMessageText() {
        logger.info("Retrieving error message text");
        try {
            WebElement errorElement = wait.until(ExpectedConditions.visibilityOfElementLocated(LoginObjects.ERROR_MESSAGE));
            return errorElement.getText();
        } catch (Exception e) {
            logger.error("Failed to get error message text", e);
            return "";
        }
    }

    /**
     * Check if username field is empty
     * TC-PLAT-2-005, TC-PLAT-2-007: Validate empty username handling
     */
    public boolean isUsernameFieldEmpty() {
        logger.info("Checking if username field is empty");
        WebElement usernameField = WaitUtils.waitForElement(driver, LoginObjects.USERNAME_INPUT, 10);
        return usernameField.getAttribute("value").isEmpty();
    }

    /**
     * Check if password field is empty
     * TC-PLAT-2-006, TC-PLAT-2-007: Validate empty password handling
     */
    public boolean isPasswordFieldEmpty() {
        logger.info("Checking if password field is empty");
        WebElement passwordField = WaitUtils.waitForElement(driver, LoginObjects.PASSWORD_INPUT, 10);
        return passwordField.getAttribute("value").isEmpty();
    }

    /**
     * Check if Login button is enabled
     * TC-PLAT-2-005, TC-PLAT-2-006, TC-PLAT-2-007, TC-PLAT-2-013: Button state validation
     */
    public boolean isLoginButtonEnabled() {
        logger.info("Checking if login button is enabled");
        WebElement loginButton = WaitUtils.waitForElement(driver, LoginObjects.LOGIN_BUTTON, 10);
        return loginButton.isEnabled();
    }

    /**
     * Check if Login button is clickable (enabled and displayed)
     * TC-PLAT-2-013: Verify button state transitions
     */
    public boolean isLoginButtonClickable() {
        logger.info("Checking if login button is clickable");
        try {
            WebElement loginButton = wait.until(ExpectedConditions.elementToBeClickable(LoginObjects.LOGIN_BUTTON));
            return true;
        } catch (Exception e) {
            logger.warn("Login button is not clickable");
            return false;
        }
    }

    /**
     * Verify that user is still on Login page (form visible)
     * TC-PLAT-2-002, TC-PLAT-2-003, TC-PLAT-2-004: Login failure remains on login page
     */
    public boolean isLoginFormVisible() {
        logger.info("Checking if login form is visible");
        try {
            WebElement form = wait.until(ExpectedConditions.visibilityOfElementLocated(LoginObjects.LOGIN_FORM));
            return form.isDisplayed();
        } catch (Exception e) {
            logger.warn("Login form is not visible");
            return false;
        }
    }

    /**
     * Get the value of the username field
     * TC-PLAT-2-008: Verify username field accepts special characters
     */
    public String getUsernameFieldValue() {
        logger.info("Retrieving username field value");
        WebElement usernameField = WaitUtils.waitForElement(driver, LoginObjects.USERNAME_INPUT, 10);
        return usernameField.getAttribute("value");
    }

    /**
     * Check if password field is masked
     * TC-PLAT-2-009: Verify password field displays as masked
     */
    public String getPasswordFieldType() {
        logger.info("Retrieving password field type");
        WebElement passwordField = WaitUtils.waitForElement(driver, LoginObjects.PASSWORD_INPUT, 10);
        return passwordField.getAttribute("type");
    }

    /**
     * Get the current URL
     * TC-PLAT-2-014: Verify page navigation after successful login
     */
    public String getCurrentUrl() {
        logger.info("Retrieving current URL");
        return driver.getCurrentUrl();
    }
}
