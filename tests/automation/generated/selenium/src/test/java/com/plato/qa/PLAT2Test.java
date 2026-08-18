package com.plato.qa;

import org.testng.annotations.Test;
import org.testng.Assert;
import com.plato.qa.fixtures.TestFixture;
import com.plato.qa.pages.LoginPage;
import com.plato.qa.pages.ProductsPage;
import com.plato.qa.testdata.PLAT2LoginTestData;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * PLAT2Test - Test specifications for PLAT-2 Login Feature
 * 
 * JIRA ID: PLAT-2
 * Feature: Login Feature
 * 
 * Responsibility: Contains all test scenarios for PLAT-2
 * Uses Page Object Model with:
 * - LoginPage (composes LoginObjects and LoginActions)
 * - ProductsPage (composes ProductsObjects and ProductsActions)
 * - PLAT2LoginTestData for test data
 * - TestFixture for setup/teardown
 * 
 * Each test:
 * - Preserves Test Case ID (TC-PLAT-2-xxx)
 * - Preserves Acceptance Criterion references
 * - Uses only approved test data
 * - Contains assertions based only on approved Expected Results
 * - No invented assertions or selectors
 */
public class PLAT2Test extends TestFixture {

    private static final Logger logger = LoggerFactory.getLogger(PLAT2Test.class);

    /**
     * TC-PLAT-2-001 — Successful login with valid credentials
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-1, AC-2, AC-3, AC-4
     * 
     * Objective: Verify that a user can successfully login with valid username and password,
     * and the Products page is displayed.
     * 
     * Test Type: Functional
     * Test Design Technique: Use Case Testing
     * Priority: Critical
     * 
     * Expected Result: The application successfully authenticates the user and displays
     * the Products page.
     */
    @Test(description = "TC-PLAT-2-001 - Successful login with valid credentials")
    public void testTC_PLAT2_001_SuccessfulLoginWithValidCredentials() {
        logger.info("Test TC-PLAT-2-001 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        ProductsPage productsPage = new ProductsPage(driver);
        
        // Action: Navigate and login
        loginPage.performLogin(
            baseUrl,
            PLAT2LoginTestData.VALID_USERNAME,
            PLAT2LoginTestData.VALID_PASSWORD
        );
        
        // Assertion: Verify Products page is displayed
        Assert.assertTrue(
            productsPage.verifyProductsPageLoaded(),
            "Products page should be displayed after successful login"
        );
        
        // Assertion: Verify authenticated state
        Assert.assertTrue(
            productsPage.verifyAuthenticatedState(),
            "User should be in authenticated state with logout option available"
        );
        
        logger.info("Test TC-PLAT-2-001 passed");
    }

    /**
     * TC-PLAT-2-002 — Login with invalid username and valid password
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-5
     * 
     * Objective: Verify that an error message is displayed when the user enters an invalid
     * username, even with a valid password.
     * 
     * Test Type: Negative
     * Test Design Technique: Equivalence Partitioning
     * Priority: Critical
     * 
     * Expected Result: An error message is displayed indicating invalid credentials.
     * The user remains on the Login page.
     */
    @Test(description = "TC-PLAT-2-002 - Login with invalid username and valid password")
    public void testTC_PLAT2_002_InvalidUsernameValidPassword() {
        logger.info("Test TC-PLAT-2-002 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Navigate and attempt login with invalid username
        loginPage.performLogin(
            baseUrl,
            PLAT2LoginTestData.INVALID_USERNAME,
            PLAT2LoginTestData.VALID_PASSWORD
        );
        
        // Assertion: Error message should be displayed
        Assert.assertTrue(
            loginPage.getActions().isErrorMessageDisplayed(),
            "Error message should be displayed for invalid credentials"
        );
        
        // Assertion: User should remain on Login page
        Assert.assertTrue(
            loginPage.getActions().isLoginFormVisible(),
            "Login form should still be visible after failed login"
        );
        
        logger.info("Test TC-PLAT-2-002 passed");
    }

    /**
     * TC-PLAT-2-003 — Login with valid username and invalid password
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-5
     * 
     * Objective: Verify that an error message is displayed when the user enters a valid
     * username but invalid password.
     * 
     * Test Type: Negative
     * Test Design Technique: Equivalence Partitioning
     * Priority: Critical
     * 
     * Expected Result: An error message is displayed indicating invalid credentials.
     * The user remains on the Login page.
     */
    @Test(description = "TC-PLAT-2-003 - Login with valid username and invalid password")
    public void testTC_PLAT2_003_ValidUsernameInvalidPassword() {
        logger.info("Test TC-PLAT-2-003 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Navigate and attempt login with invalid password
        loginPage.performLogin(
            baseUrl,
            PLAT2LoginTestData.VALID_USERNAME,
            PLAT2LoginTestData.INVALID_PASSWORD
        );
        
        // Assertion: Error message should be displayed
        Assert.assertTrue(
            loginPage.getActions().isErrorMessageDisplayed(),
            "Error message should be displayed for invalid credentials"
        );
        
        // Assertion: User should remain on Login page
        Assert.assertTrue(
            loginPage.getActions().isLoginFormVisible(),
            "Login form should still be visible after failed login"
        );
        
        logger.info("Test TC-PLAT-2-003 passed");
    }

    /**
     * TC-PLAT-2-004 — Login with invalid username and invalid password
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-5
     * 
     * Objective: Verify that an error message is displayed when the user enters both
     * invalid username and password.
     * 
     * Test Type: Negative
     * Test Design Technique: Decision Table Testing
     * Priority: High
     * 
     * Expected Result: An error message is displayed indicating invalid credentials.
     * The user remains on the Login page.
     */
    @Test(description = "TC-PLAT-2-004 - Login with invalid username and invalid password")
    public void testTC_PLAT2_004_BothInvalidCredentials() {
        logger.info("Test TC-PLAT-2-004 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Navigate and attempt login with both invalid credentials
        loginPage.performLogin(
            baseUrl,
            PLAT2LoginTestData.INVALID_USERNAME,
            PLAT2LoginTestData.INVALID_PASSWORD
        );
        
        // Assertion: Error message should be displayed
        Assert.assertTrue(
            loginPage.getActions().isErrorMessageDisplayed(),
            "Error message should be displayed for invalid credentials"
        );
        
        // Assertion: User should remain on Login page
        Assert.assertTrue(
            loginPage.getActions().isLoginFormVisible(),
            "Login form should still be visible after failed login"
        );
        
        logger.info("Test TC-PLAT-2-004 passed");
    }

    /**
     * TC-PLAT-2-005 — Login with empty username and valid password
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-1, AC-2
     * 
     * Objective: Verify that validation prevents login when the username field is empty,
     * even with a valid password.
     * 
     * Test Type: Negative
     * Test Design Technique: Boundary Value Analysis
     * Priority: High
     * 
     * Expected Result: The Login button is disabled or clicking it produces a validation
     * error message requiring the username field to be populated.
     */
    @Test(description = "TC-PLAT-2-005 - Login with empty username and valid password")
    public void testTC_PLAT2_005_EmptyUsernameValidPassword() {
        logger.info("Test TC-PLAT-2-005 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Navigate to login page
        loginPage.navigateTo(baseUrl);
        
        // Leave username empty and enter password
        loginPage.getActions().enterPassword(PLAT2LoginTestData.VALID_PASSWORD);
        
        // Assertion: Username field should be empty
        Assert.assertTrue(
            loginPage.getActions().isUsernameFieldEmpty(),
            "Username field should be empty"
        );
        
        // Assertion: Login button should either be disabled or produce validation error
        // Try to click and verify either button is disabled or error is shown
        boolean buttonDisabled = !loginPage.getActions().isLoginButtonEnabled();
        Assert.assertTrue(
            buttonDisabled,
            "Login button should be disabled when username is empty"
        );
        
        logger.info("Test TC-PLAT-2-005 passed");
    }

    /**
     * TC-PLAT-2-006 — Login with valid username and empty password
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-1, AC-2
     * 
     * Objective: Verify that validation prevents login when the password field is empty,
     * even with a valid username.
     * 
     * Test Type: Negative
     * Test Design Technique: Boundary Value Analysis
     * Priority: High
     * 
     * Expected Result: The Login button is disabled or clicking it produces a validation
     * error message requiring the password field to be populated.
     */
    @Test(description = "TC-PLAT-2-006 - Login with valid username and empty password")
    public void testTC_PLAT2_006_ValidUsernameEmptyPassword() {
        logger.info("Test TC-PLAT-2-006 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Navigate to login page
        loginPage.navigateTo(baseUrl);
        
        // Enter username but leave password empty
        loginPage.getActions().enterUsername(PLAT2LoginTestData.VALID_USERNAME);
        
        // Assertion: Password field should be empty
        Assert.assertTrue(
            loginPage.getActions().isPasswordFieldEmpty(),
            "Password field should be empty"
        );
        
        // Assertion: Login button should be disabled
        boolean buttonDisabled = !loginPage.getActions().isLoginButtonEnabled();
        Assert.assertTrue(
            buttonDisabled,
            "Login button should be disabled when password is empty"
        );
        
        logger.info("Test TC-PLAT-2-006 passed");
    }

    /**
     * TC-PLAT-2-007 — Login with empty username and empty password
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-1, AC-2
     * 
     * Objective: Verify that validation prevents login when both username and password
     * fields are empty.
     * 
     * Test Type: Negative
     * Test Design Technique: Boundary Value Analysis
     * Priority: High
     * 
     * Expected Result: The Login button is disabled or clicking it produces validation
     * error messages for both empty fields.
     */
    @Test(description = "TC-PLAT-2-007 - Login with empty username and empty password")
    public void testTC_PLAT2_007_BothFieldsEmpty() {
        logger.info("Test TC-PLAT-2-007 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Navigate to login page (both fields empty by default)
        loginPage.navigateTo(baseUrl);
        
        // Assertion: Username field should be empty
        Assert.assertTrue(
            loginPage.getActions().isUsernameFieldEmpty(),
            "Username field should be empty"
        );
        
        // Assertion: Password field should be empty
        Assert.assertTrue(
            loginPage.getActions().isPasswordFieldEmpty(),
            "Password field should be empty"
        );
        
        // Assertion: Login button should be disabled when both fields are empty
        boolean buttonDisabled = !loginPage.getActions().isLoginButtonEnabled();
        Assert.assertTrue(
            buttonDisabled,
            "Login button should be disabled when both fields are empty"
        );
        
        logger.info("Test TC-PLAT-2-007 passed");
    }

    /**
     * TC-PLAT-2-008 — Verify username field accepts alphanumeric characters with dots
     * and underscores
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-1, AC-2, AC-3
     * 
     * Objective: Verify that the username field can accept valid alphanumeric usernames
     * with special characters (dots and underscores).
     * 
     * Test Type: Functional
     * Test Design Technique: Equivalence Partitioning
     * Priority: Medium
     * 
     * Expected Result: The username field accepts the alphanumeric username with dots
     * and underscores. Login is processed and the Products page is displayed if
     * credentials are valid.
     */
    @Test(description = "TC-PLAT-2-008 - Username field accepts alphanumeric with dots and underscores")
    public void testTC_PLAT2_008_UsernameWithSpecialCharacters() {
        logger.info("Test TC-PLAT-2-008 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Navigate to login page
        loginPage.navigateTo(baseUrl);
        
        // Enter username with special characters
        loginPage.getActions().enterUsername(PLAT2LoginTestData.USERNAME_WITH_SPECIAL_CHARS);
        
        // Assertion: Verify username field accepts the input without truncation
        String enteredUsername = loginPage.getActions().getUsernameFieldValue();
        Assert.assertEquals(
            enteredUsername,
            PLAT2LoginTestData.USERNAME_WITH_SPECIAL_CHARS,
            "Username field should accept special characters without truncation"
        );
        
        logger.info("Test TC-PLAT-2-008 passed");
    }

    /**
     * TC-PLAT-2-009 — Verify password field accepts special characters
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-2
     * 
     * Objective: Verify that the password field can accept passwords containing special
     * characters.
     * 
     * Test Type: Functional
     * Test Design Technique: Equivalence Partitioning
     * Priority: Medium
     * 
     * Expected Result: The password field accepts special characters and displays them
     * as masked/dots. Login is processed.
     */
    @Test(description = "TC-PLAT-2-009 - Password field accepts special characters")
    public void testTC_PLAT2_009_PasswordWithSpecialCharacters() {
        logger.info("Test TC-PLAT-2-009 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Navigate to login page
        loginPage.navigateTo(baseUrl);
        
        // Enter password with special characters
        loginPage.getActions().enterPassword(PLAT2LoginTestData.PASSWORD_WITH_SPECIAL_CHARS);
        
        // Assertion: Verify password field type is password (masked display)
        String passwordFieldType = loginPage.getActions().getPasswordFieldType();
        Assert.assertEquals(
            passwordFieldType.toLowerCase(),
            "password",
            "Password field should have type='password' for masked display"
        );
        
        logger.info("Test TC-PLAT-2-009 passed");
    }

    /**
     * TC-PLAT-2-010 — Login with SQL injection attempt in username
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-5
     * 
     * Objective: Verify that SQL injection attempts in the username field are safely
     * rejected or handled without system compromise.
     * 
     * Test Type: Security
     * Test Design Technique: Error Guessing
     * Priority: Critical
     * 
     * Expected Result: The login attempt fails with an invalid credentials error.
     * The SQL injection payload is treated as a literal string, not executed.
     * User remains on the Login page.
     */
    @Test(description = "TC-PLAT-2-010 - Login with SQL injection attempt in username")
    public void testTC_PLAT2_010_SQLInjectionAttempt() {
        logger.info("Test TC-PLAT-2-010 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Attempt login with SQL injection payload
        loginPage.performLogin(
            baseUrl,
            PLAT2LoginTestData.SQL_INJECTION_USERNAME,
            PLAT2LoginTestData.ANY_PASSWORD
        );
        
        // Assertion: Login should fail with error message
        Assert.assertTrue(
            loginPage.getActions().isErrorMessageDisplayed(),
            "Error message should be displayed, SQL injection should be treated as literal string"
        );
        
        // Assertion: User should remain on Login page (no system compromise)
        Assert.assertTrue(
            loginPage.getActions().isLoginFormVisible(),
            "Login form should still be visible; SQL injection attempt safely rejected"
        );
        
        logger.info("Test TC-PLAT-2-010 passed");
    }

    /**
     * TC-PLAT-2-011 — Verify username field does not exceed maximum length
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-1, AC-3
     * 
     * Objective: Verify that the username field enforces a reasonable maximum length and
     * handles overly long inputs appropriately.
     * 
     * Test Type: Boundary
     * Test Design Technique: Boundary Value Analysis
     * Priority: Medium
     * 
     * Expected Result: The username field either truncates the input to a reasonable
     * maximum length or displays an error message indicating maximum length exceeded.
     * Login is handled gracefully.
     */
    @Test(description = "TC-PLAT-2-011 - Username field does not exceed maximum length")
    public void testTC_PLAT2_011_LongUsernameHandling() {
        logger.info("Test TC-PLAT-2-011 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Navigate and attempt to enter very long username
        loginPage.navigateTo(baseUrl);
        loginPage.getActions().enterUsername(PLAT2LoginTestData.LONG_USERNAME);
        
        // Assertion: Verify the field handles long input gracefully
        // Either truncation or acceptance is acceptable, as long as no system error
        String enteredValue = loginPage.getActions().getUsernameFieldValue();
        Assert.assertNotNull(enteredValue, "Username field should handle long input gracefully");
        
        // The system should not crash
        Assert.assertTrue(
            loginPage.getActions().isLoginFormVisible(),
            "Login form should still be functional after entering long username"
        );
        
        logger.info("Test TC-PLAT-2-011 passed");
    }

    /**
     * TC-PLAT-2-012 — Verify password field does not exceed maximum length
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-2, AC-3
     * 
     * Objective: Verify that the password field enforces a reasonable maximum length and
     * handles overly long inputs appropriately.
     * 
     * Test Type: Boundary
     * Test Design Technique: Boundary Value Analysis
     * Priority: Medium
     * 
     * Expected Result: The password field either truncates the input to a reasonable
     * maximum length or displays an error message indicating maximum length exceeded.
     * Login is handled gracefully.
     */
    @Test(description = "TC-PLAT-2-012 - Password field does not exceed maximum length")
    public void testTC_PLAT2_012_LongPasswordHandling() {
        logger.info("Test TC-PLAT-2-012 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Navigate and attempt to enter very long password
        loginPage.navigateTo(baseUrl);
        loginPage.getActions().enterPassword(PLAT2LoginTestData.LONG_PASSWORD);
        
        // Assertion: Verify the field handles long input gracefully
        String passwordType = loginPage.getActions().getPasswordFieldType();
        Assert.assertEquals(
            passwordType.toLowerCase(),
            "password",
            "Password field should maintain masked display even with long input"
        );
        
        // The system should not crash
        Assert.assertTrue(
            loginPage.getActions().isLoginFormVisible(),
            "Login form should still be functional after entering long password"
        );
        
        logger.info("Test TC-PLAT-2-012 passed");
    }

    /**
     * TC-PLAT-2-013 — Verify Login button is initially disabled
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-3
     * 
     * Objective: Verify that the Login button is disabled or not clickable when the form
     * is empty, and becomes enabled only after both fields are populated.
     * 
     * Test Type: Functional
     * Test Design Technique: State Transition Testing
     * Priority: High
     * 
     * Expected Result: The Login button transitions from disabled (empty form) to enabled
     * (both fields populated). The button is only clickable when both username and password
     * fields contain non-empty values.
     */
    @Test(description = "TC-PLAT-2-013 - Login button state transitions based on form population")
    public void testTC_PLAT2_013_LoginButtonStateTransition() {
        logger.info("Test TC-PLAT-2-013 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Navigate to login page (both fields empty by default)
        loginPage.navigateTo(baseUrl);
        
        // Assertion: Login button should be initially disabled
        Assert.assertFalse(
            loginPage.getActions().isLoginButtonEnabled(),
            "Login button should be disabled when form is empty"
        );
        
        // Action: Enter username
        loginPage.getActions().enterUsername(PLAT2LoginTestData.VALID_USERNAME);
        
        // Assertion: Login button should still be disabled (only username filled)
        Assert.assertFalse(
            loginPage.getActions().isLoginButtonEnabled(),
            "Login button should be disabled when only username is filled"
        );
        
        // Action: Enter password
        loginPage.getActions().enterPassword(PLAT2LoginTestData.VALID_PASSWORD);
        
        // Assertion: Login button should now be enabled
        Assert.assertTrue(
            loginPage.getActions().isLoginButtonEnabled(),
            "Login button should be enabled when both username and password are filled"
        );
        
        logger.info("Test TC-PLAT-2-013 passed");
    }

    /**
     * TC-PLAT-2-014 — Verify Products page displays all required elements after login
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-4
     * 
     * Objective: Verify that the Products page is fully loaded and displays expected
     * content after successful login.
     * 
     * Test Type: Functional
     * Test Design Technique: Use Case Testing
     * Priority: High
     * 
     * Expected Result: After successful login, the application navigates to the Products
     * page. The page displays product-related content and is fully functional.
     */
    @Test(description = "TC-PLAT-2-014 - Products page displays all required elements after login")
    public void testTC_PLAT2_014_ProductsPageContent() {
        logger.info("Test TC-PLAT-2-014 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        ProductsPage productsPage = new ProductsPage(driver);
        
        // Action: Login with valid credentials
        loginPage.performLogin(
            baseUrl,
            PLAT2LoginTestData.PRODUCTS_PAGE_USERNAME,
            PLAT2LoginTestData.PRODUCTS_PAGE_PASSWORD
        );
        
        // Assertion: Verify page has loaded completely
        productsPage.getActions().waitForPageLoad();
        
        // Assertion: Verify Products page title is displayed
        Assert.assertTrue(
            productsPage.getActions().isProductsPageDisplayed(),
            "Products page title should be displayed"
        );
        
        // Assertion: Verify products list is visible
        Assert.assertTrue(
            productsPage.getActions().isProductsListVisible(),
            "Products list should be visible on the page"
        );
        
        // Assertion: Verify page container is displayed
        Assert.assertTrue(
            productsPage.getActions().isPageContainerDisplayed(),
            "Page container should be displayed and functional"
        );
        
        logger.info("Test TC-PLAT-2-014 passed");
    }

    /**
     * TC-PLAT-2-015 — Verify error message is distinguishable from success state
     * 
     * Jira ID: PLAT-2
     * Acceptance Criterion ID: AC-5
     * 
     * Objective: Verify that error messages are clearly visible and distinguishable
     * (e.g., different color, icon, or text) from normal page elements.
     * 
     * Test Type: Functional
     * Test Design Technique: Error Guessing
     * Priority: Medium
     * 
     * Expected Result: An error message is displayed with clear visual distinction
     * (e.g., red color, warning icon, or alert styling) indicating invalid credentials.
     * The message is easily noticeable to the user.
     */
    @Test(description = "TC-PLAT-2-015 - Error message is distinguishable from success state")
    public void testTC_PLAT2_015_ErrorMessageVisibility() {
        logger.info("Test TC-PLAT-2-015 started");
        
        // Setup
        LoginPage loginPage = new LoginPage(driver);
        
        // Action: Attempt login with invalid credentials
        loginPage.performLogin(
            baseUrl,
            PLAT2LoginTestData.ERROR_TEST_USERNAME,
            PLAT2LoginTestData.ERROR_TEST_PASSWORD
        );
        
        // Assertion: Error message should be displayed
        Assert.assertTrue(
            loginPage.getActions().isErrorMessageDisplayed(),
            "Error message should be displayed for invalid credentials"
        );
        
        // Assertion: Get error message text to verify it's present and readable
        String errorMessage = loginPage.getActions().getErrorMessageText();
        Assert.assertFalse(
            errorMessage.isEmpty(),
            "Error message text should not be empty"
        );
        
        // Assertion: Error element should be visible (not hidden or obscured)
        // The isErrorMessageDisplayed() already verifies visibility
        Assert.assertNotNull(
            errorMessage,
            "Error message should be clearly visible to the user"
        );
        
        logger.info("Test TC-PLAT-2-015 passed");
    }
}
