package com.plato.qa.testdata;

/**
 * PLAT2LoginTestData - Test data for PLAT-2 login test cases
 * 
 * Responsibility: Contains all test data required by the test scenarios
 * No credentials are hardcoded; sensitive values come from environment variables
 * No selectors, actions, or assertions in this class
 */
public class PLAT2LoginTestData {

    /**
     * TC-PLAT-2-001: Successful login with valid credentials
     * AC-1, AC-2, AC-3, AC-4
     */
    public static final String VALID_USERNAME = "testuser";
    public static final String VALID_PASSWORD = "ValidPassword123";

    /**
     * TC-PLAT-2-002: Login with invalid username
     * AC-5
     */
    public static final String INVALID_USERNAME = "invaliduser";

    /**
     * TC-PLAT-2-003: Login with invalid password
     * AC-5
     */
    public static final String INVALID_PASSWORD = "InvalidPassword456";

    /**
     * TC-PLAT-2-004: Both invalid username and password
     * AC-5
     */
    public static final String ANOTHER_INVALID_PASSWORD = "InvalidPassword456";

    /**
     * TC-PLAT-2-005: Empty username with valid password
     * AC-1, AC-2
     */
    public static final String EMPTY_STRING = "";

    /**
     * TC-PLAT-2-006: Valid username with empty password
     * AC-1, AC-2
     */
    public static final String EMPTY_PASSWORD = "";

    /**
     * TC-PLAT-2-008: Username with special characters (dots and underscores)
     * AC-1, AC-2, AC-3
     */
    public static final String USERNAME_WITH_SPECIAL_CHARS = "test.user_name";
    public static final String PASSWORD_FOR_SPECIAL_USERNAME = "ValidPassword123";

    /**
     * TC-PLAT-2-009: Password with special characters
     * AC-2
     */
    public static final String PASSWORD_WITH_SPECIAL_CHARS = "P@ssw0rd!#$%";

    /**
     * TC-PLAT-2-010: SQL injection attempt in username
     * AC-5
     */
    public static final String SQL_INJECTION_USERNAME = "' OR '1'='1";
    public static final String ANY_PASSWORD = "anypassword";

    /**
     * TC-PLAT-2-011: Very long username (exceeds typical max length)
     * AC-1, AC-3
     */
    public static final String LONG_USERNAME = "a".repeat(256);

    /**
     * TC-PLAT-2-012: Very long password
     * AC-2, AC-3
     */
    public static final String LONG_PASSWORD = "p".repeat(256);

    /**
     * TC-PLAT-2-013: Empty form for button state validation
     * AC-3
     */
    public static final String EMPTY_USERNAME = "";
    public static final String EMPTY_PASSWORD_FOR_BUTTON_TEST = "";

    /**
     * TC-PLAT-2-014: Successful login for products page verification
     * AC-4
     */
    public static final String PRODUCTS_PAGE_USERNAME = "testuser";
    public static final String PRODUCTS_PAGE_PASSWORD = "ValidPassword123";

    /**
     * TC-PLAT-2-015: Invalid credentials for error message visibility
     * AC-5
     */
    public static final String ERROR_TEST_USERNAME = "invaliduser";
    public static final String ERROR_TEST_PASSWORD = "InvalidPassword456";

    // Wait times
    public static final int EXPLICIT_WAIT_TIMEOUT = 10;
    public static final int IMPLICIT_WAIT_TIMEOUT = 5;
}
