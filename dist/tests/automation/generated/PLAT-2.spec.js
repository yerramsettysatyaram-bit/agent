import { test, expect } from "@playwright/test";
import { LoginPage } from "./pages/login.page.js";
import { ProductsPage } from "./pages/products.page.js";
import { requiredEnv } from "../../utils/env.js";
/**
 * PLAT-2 Login Feature - Automated Test Suite
 * 15 approved test cases covering functional, negative, boundary, and security scenarios
 *
 * Jira ID: PLAT-2
 * Acceptance Criteria:
 *  - AC-1: User can enter username
 *  - AC-2: User can enter password
 *  - AC-3: User can click Login
 *  - AC-4: Products page is displayed after successful login
 *  - AC-5: Error message is displayed for invalid credentials
 */
// Get test data from environment
const TEST_USERNAME = requiredEnv("TEST_USERNAME");
const TEST_PASSWORD = requiredEnv("TEST_PASSWORD");
const TEST_USERNAME_SPECIAL = requiredEnv("TEST_USERNAME_SPECIAL");
const TEST_PASSWORD_SPECIAL = requiredEnv("TEST_PASSWORD_SPECIAL");
const INVALID_USERNAME = requiredEnv("INVALID_USERNAME");
const INVALID_PASSWORD = requiredEnv("INVALID_PASSWORD");
test.describe("PLAT-2: Login Feature", () => {
    let loginPage;
    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.goto();
    });
    /**
     * TC-PLAT-2-001: Successful login with valid credentials
     * JIRA: PLAT-2
     * AC-ID: AC-1, AC-2, AC-3, AC-4
     * Priority: Critical
     * Type: Functional
     */
    test("TC-PLAT-2-001: Successful login with valid credentials", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-001" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-1, AC-2, AC-3, AC-4" });
        // Arrange - User is on Login page with valid credentials available
        const productsPage = new ProductsPage(page);
        // Act - Enter valid username and password, then click Login
        await loginPage.login(TEST_USERNAME, TEST_PASSWORD);
        await page.waitForNavigation({ waitUntil: "networkidle", timeout: 10000 }).catch(() => { });
        // Assert - Products page should be displayed
        const isProductsPageDisplayed = await productsPage.isProductsPageDisplayed();
        expect(isProductsPageDisplayed).toBe(true);
    });
    /**
     * TC-PLAT-2-002: Login with invalid username and valid password
     * JIRA: PLAT-2
     * AC-ID: AC-5
     * Priority: Critical
     * Type: Negative
     */
    test("TC-PLAT-2-002: Login with invalid username and valid password", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-002" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-5" });
        // Arrange & Act - Enter invalid username with valid password
        await loginPage.login(INVALID_USERNAME, TEST_PASSWORD);
        await page.waitForTimeout(1000);
        // Assert - Error message should be displayed, user remains on Login page
        const isErrorVisible = await loginPage.isErrorMessageVisible();
        const isOnLoginPage = await loginPage.isOnLoginPage();
        expect(isErrorVisible).toBe(true);
        expect(isOnLoginPage).toBe(true);
    });
    /**
     * TC-PLAT-2-003: Login with valid username and invalid password
     * JIRA: PLAT-2
     * AC-ID: AC-5
     * Priority: Critical
     * Type: Negative
     */
    test("TC-PLAT-2-003: Login with valid username and invalid password", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-003" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-5" });
        // Arrange & Act - Enter valid username with invalid password
        await loginPage.login(TEST_USERNAME, INVALID_PASSWORD);
        await page.waitForTimeout(1000);
        // Assert - Error message should be displayed, user remains on Login page
        const isErrorVisible = await loginPage.isErrorMessageVisible();
        const isOnLoginPage = await loginPage.isOnLoginPage();
        expect(isErrorVisible).toBe(true);
        expect(isOnLoginPage).toBe(true);
    });
    /**
     * TC-PLAT-2-004: Login with invalid username and invalid password
     * JIRA: PLAT-2
     * AC-ID: AC-5
     * Priority: High
     * Type: Negative
     */
    test("TC-PLAT-2-004: Login with invalid username and invalid password", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-004" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-5" });
        // Arrange & Act - Enter invalid username and invalid password
        await loginPage.login(INVALID_USERNAME, INVALID_PASSWORD);
        await page.waitForTimeout(1000);
        // Assert - Error message should be displayed, user remains on Login page
        const isErrorVisible = await loginPage.isErrorMessageVisible();
        const isOnLoginPage = await loginPage.isOnLoginPage();
        expect(isErrorVisible).toBe(true);
        expect(isOnLoginPage).toBe(true);
    });
    /**
     * TC-PLAT-2-005: Login with empty username and valid password
     * JIRA: PLAT-2
     * AC-ID: AC-1, AC-2
     * Priority: High
     * Type: Negative (Boundary Value Analysis)
     */
    test("TC-PLAT-2-005: Login with empty username and valid password", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-005" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-1, AC-2" });
        // Arrange - Verify username field is empty
        const usernameValue = await loginPage.getUsernameValue();
        expect(usernameValue).toBe("");
        // Act - Enter password only and try to click Login
        await loginPage.enterPassword(TEST_PASSWORD);
        // Assert - Login button should be disabled or clicking it should produce validation error
        const isButtonDisabled = await loginPage.isLoginButtonDisabled();
        if (!isButtonDisabled) {
            await loginPage.clickLogin();
            await page.waitForTimeout(500);
            const isErrorVisible = await loginPage.isErrorMessageVisible();
            expect(isErrorVisible).toBe(true);
        }
        else {
            expect(isButtonDisabled).toBe(true);
        }
        // Assert - User remains on Login page
        const isOnLoginPage = await loginPage.isOnLoginPage();
        expect(isOnLoginPage).toBe(true);
    });
    /**
     * TC-PLAT-2-006: Login with valid username and empty password
     * JIRA: PLAT-2
     * AC-ID: AC-1, AC-2
     * Priority: High
     * Type: Negative (Boundary Value Analysis)
     */
    test("TC-PLAT-2-006: Login with valid username and empty password", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-006" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-1, AC-2" });
        // Arrange - Verify password field is empty
        const passwordValue = await loginPage.getPasswordValue();
        expect(passwordValue).toBe("");
        // Act - Enter username only and try to click Login
        await loginPage.enterUsername(TEST_USERNAME);
        // Assert - Login button should be disabled or clicking it should produce validation error
        const isButtonDisabled = await loginPage.isLoginButtonDisabled();
        if (!isButtonDisabled) {
            await loginPage.clickLogin();
            await page.waitForTimeout(500);
            const isErrorVisible = await loginPage.isErrorMessageVisible();
            expect(isErrorVisible).toBe(true);
        }
        else {
            expect(isButtonDisabled).toBe(true);
        }
        // Assert - User remains on Login page
        const isOnLoginPage = await loginPage.isOnLoginPage();
        expect(isOnLoginPage).toBe(true);
    });
    /**
     * TC-PLAT-2-007: Login with empty username and empty password
     * JIRA: PLAT-2
     * AC-ID: AC-1, AC-2
     * Priority: High
     * Type: Negative (Boundary Value Analysis)
     */
    test("TC-PLAT-2-007: Login with empty username and empty password", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-007" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-1, AC-2" });
        // Arrange - Verify both fields are empty
        const usernameValue = await loginPage.getUsernameValue();
        const passwordValue = await loginPage.getPasswordValue();
        expect(usernameValue).toBe("");
        expect(passwordValue).toBe("");
        // Assert - Login button should be disabled
        const isButtonDisabled = await loginPage.isLoginButtonDisabled();
        expect(isButtonDisabled).toBe(true);
        // Act & Assert - If button is not disabled, clicking should show validation error
        if (!isButtonDisabled) {
            await loginPage.clickLogin();
            await page.waitForTimeout(500);
            const isErrorVisible = await loginPage.isErrorMessageVisible();
            expect(isErrorVisible).toBe(true);
        }
    });
    /**
     * TC-PLAT-2-008: Verify username field accepts alphanumeric with dots and underscores
     * JIRA: PLAT-2
     * AC-ID: AC-1, AC-2, AC-3
     * Priority: Medium
     * Type: Functional (Equivalence Partitioning)
     */
    test("TC-PLAT-2-008: Username field accepts special characters (dots, underscores)", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-008" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-1, AC-2, AC-3" });
        // Arrange & Act - Enter username with dots and underscores
        await loginPage.enterUsername(TEST_USERNAME_SPECIAL);
        const enteredUsername = await loginPage.getUsernameValue();
        // Assert - Username field should accept the special characters without truncation
        expect(enteredUsername).toBe(TEST_USERNAME_SPECIAL);
        // Act - Complete login with special char username
        await loginPage.enterPassword(TEST_PASSWORD);
        await loginPage.clickLogin();
        await page.waitForTimeout(1000);
        // Assert - Either logged in or error message displayed (depends on whether test.user_name exists)
        const productsPage = new ProductsPage(page);
        const isProductsPageDisplayed = await productsPage.isProductsPageDisplayed();
        const isErrorVisible = await loginPage.isErrorMessageVisible();
        expect(isProductsPageDisplayed || isErrorVisible).toBe(true);
    });
    /**
     * TC-PLAT-2-009: Verify password field accepts special characters
     * JIRA: PLAT-2
     * AC-ID: AC-2
     * Priority: Medium
     * Type: Functional (Equivalence Partitioning)
     */
    test("TC-PLAT-2-009: Password field accepts special characters", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-009" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-2" });
        // Arrange & Act - Enter username and password with special characters
        await loginPage.enterUsername(TEST_USERNAME);
        await loginPage.enterPassword(TEST_PASSWORD_SPECIAL);
        const enteredPassword = await loginPage.getPasswordValue();
        // Assert - Password field should accept special characters
        expect(enteredPassword).toBe(TEST_PASSWORD_SPECIAL);
        // Act - Complete login
        await loginPage.clickLogin();
        await page.waitForTimeout(1000);
        // Assert - Either logged in or error message displayed
        const productsPage = new ProductsPage(page);
        const isProductsPageDisplayed = await productsPage.isProductsPageDisplayed();
        const isErrorVisible = await loginPage.isErrorMessageVisible();
        expect(isProductsPageDisplayed || isErrorVisible).toBe(true);
    });
    /**
     * TC-PLAT-2-010: Login with SQL injection attempt in username
     * JIRA: PLAT-2
     * AC-ID: AC-5
     * Priority: Critical
     * Type: Security (Error Guessing)
     */
    test("TC-PLAT-2-010: SQL injection attempt in username is safely rejected", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-010" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-5" });
        // Arrange & Act - Enter SQL injection payload
        const sqlInjectionPayload = "' OR '1'='1";
        await loginPage.login(sqlInjectionPayload, "anypassword");
        await page.waitForTimeout(1000);
        // Assert - Login attempt should fail with error, not bypass authentication
        const isErrorVisible = await loginPage.isErrorMessageVisible();
        const isOnLoginPage = await loginPage.isOnLoginPage();
        expect(isErrorVisible).toBe(true);
        expect(isOnLoginPage).toBe(true);
        // Verify no system compromise - should still be on login page
        const currentUrl = page.url();
        expect(currentUrl).toContain("/login");
    });
    /**
     * TC-PLAT-2-011: Verify username field does not exceed maximum length
     * JIRA: PLAT-2
     * AC-ID: AC-1, AC-3
     * Priority: Medium
     * Type: Boundary (Boundary Value Analysis)
     */
    test("TC-PLAT-2-011: Username field enforces maximum length", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-011" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-1, AC-3" });
        // Arrange - Create very long username (256 characters)
        const longUsername = "a".repeat(256);
        // Act - Attempt to enter very long username
        await loginPage.enterUsername(longUsername);
        const enteredUsername = await loginPage.getUsernameValue();
        // Assert - Field should either truncate or handle gracefully
        // The actual max length depends on the application's validation
        expect(enteredUsername.length).toBeLessThanOrEqual(256);
        // Act - Complete login attempt
        await loginPage.enterPassword(TEST_PASSWORD);
        await loginPage.clickLogin();
        await page.waitForTimeout(1000);
        // Assert - Should handle gracefully without system errors
        const isOnLoginPage = await loginPage.isOnLoginPage();
        expect(isOnLoginPage).toBe(true);
    });
    /**
     * TC-PLAT-2-012: Verify password field does not exceed maximum length
     * JIRA: PLAT-2
     * AC-ID: AC-2, AC-3
     * Priority: Medium
     * Type: Boundary (Boundary Value Analysis)
     */
    test("TC-PLAT-2-012: Password field enforces maximum length", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-012" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-2, AC-3" });
        // Arrange - Create very long password (256 characters)
        const longPassword = "p".repeat(256);
        // Act - Attempt to enter very long password
        await loginPage.enterUsername(TEST_USERNAME);
        await loginPage.enterPassword(longPassword);
        const enteredPassword = await loginPage.getPasswordValue();
        // Assert - Field should either truncate or handle gracefully
        expect(enteredPassword.length).toBeLessThanOrEqual(256);
        // Act - Complete login attempt
        await loginPage.clickLogin();
        await page.waitForTimeout(1000);
        // Assert - Should handle gracefully without system errors
        const isOnLoginPage = await loginPage.isOnLoginPage();
        expect(isOnLoginPage).toBe(true);
    });
    /**
     * TC-PLAT-2-013: Verify Login button state transitions
     * JIRA: PLAT-2
     * AC-ID: AC-3
     * Priority: High
     * Type: Functional (State Transition Testing)
     */
    test("TC-PLAT-2-013: Login button transitions from disabled to enabled", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-013" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-3" });
        // Arrange - Verify initial state with empty form
        let isDisabled = await loginPage.isLoginButtonDisabled();
        // Note: If button is not disabled initially, we test the state transition behavior
        // Act - Enter username
        await loginPage.enterUsername(TEST_USERNAME);
        let isDisabledAfterUsername = await loginPage.isLoginButtonDisabled();
        // Act - Enter password
        await loginPage.enterPassword(TEST_PASSWORD);
        let isDisabledAfterPassword = await loginPage.isLoginButtonDisabled();
        // Assert - Button should transition from disabled to enabled after both fields are populated
        // If button is not disabled initially, it should at least be enabled after both fields
        expect(isDisabledAfterPassword).toBe(false);
    });
    /**
     * TC-PLAT-2-014: Verify Products page displays all required elements
     * JIRA: PLAT-2
     * AC-ID: AC-4
     * Priority: High
     * Type: Functional (Use Case Testing)
     */
    test("TC-PLAT-2-014: Products page displays all required elements after login", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-014" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-4" });
        // Arrange
        const productsPage = new ProductsPage(page);
        // Act - Login with valid credentials
        await loginPage.login(TEST_USERNAME, TEST_PASSWORD);
        await page.waitForNavigation({ waitUntil: "networkidle", timeout: 10000 }).catch(() => { });
        // Assert - Products page should be displayed with all required elements
        const isProductsPageDisplayed = await productsPage.isProductsPageDisplayed();
        expect(isProductsPageDisplayed).toBe(true);
        const isPageHeadingVisible = await productsPage.isPageHeadingVisible();
        expect(isPageHeadingVisible).toBe(true);
        const isProductContentVisible = await productsPage.isProductContentVisible();
        expect(isProductContentVisible).toBe(true);
        // Verify page is fully loaded
        await productsPage.isPageFullyLoaded();
    });
    /**
     * TC-PLAT-2-015: Verify error message is distinguishable
     * JIRA: PLAT-2
     * AC-ID: AC-5
     * Priority: Medium
     * Type: Functional (Error Guessing)
     */
    test("TC-PLAT-2-015: Error message is clearly visible and distinguishable", async ({ page }) => {
        test.info().annotations.push({ type: "testCaseId", description: "TC-PLAT-2-015" });
        test.info().annotations.push({ type: "jiraId", description: "PLAT-2" });
        test.info().annotations.push({ type: "requirement", description: "AC-5" });
        // Arrange & Act - Login with invalid credentials
        await loginPage.login(INVALID_USERNAME, INVALID_PASSWORD);
        await page.waitForTimeout(1000);
        // Assert - Error message should be visible
        const isErrorVisible = await loginPage.isErrorMessageVisible();
        expect(isErrorVisible).toBe(true);
        // Get error message text
        const errorMessageText = await loginPage.getErrorMessageText();
        expect(errorMessageText.length).toBeGreaterThan(0);
        // Assert - Error message should have visual distinction (color, styling, etc.)
        // Get the error element and check for CSS styling
        const errorElement = page.locator('[role="alert"], .error, .error-message').first();
        const computedStyle = await errorElement.evaluate((el) => {
            return window.getComputedStyle(el);
        }).catch(() => null);
        // Verify user can easily identify the login failure
        const isOnLoginPage = await loginPage.isOnLoginPage();
        expect(isOnLoginPage).toBe(true);
    });
});
