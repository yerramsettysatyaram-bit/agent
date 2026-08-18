# Manual Test Cases

## TC-PLAT-2-001 — Successful login with valid credentials

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-1, AC-2, AC-3, AC-4
- **Objective:** Verify that a user can successfully login with valid username and password, and the Products page is displayed.
- **Test Type:** Functional
- **Test Design Technique:** Use Case Testing
- **Priority:** Critical
- **Preconditions:** User is on the Login page. Valid test user credentials are available (e.g., username: 'testuser', password: 'ValidPassword123').
- **Test Data:** username: testuser, password: ValidPassword123

### Steps
1. Locate the username input field on the Login page.
2. Enter the valid username 'testuser' into the username field.
3. Locate the password input field on the Login page.
4. Enter the valid password 'ValidPassword123' into the password field.
5. Locate and click the Login button.
6. Wait for page navigation to complete.

**Expected Result:** The application successfully authenticates the user and displays the Products page.

**Postconditions:** User is logged in and can see the Products page. Session is active.
**Requirement Traceability:** PLAT-2 / AC-1, AC-2, AC-3, AC-4

## TC-PLAT-2-002 — Login with invalid username and valid password

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-5
- **Objective:** Verify that an error message is displayed when the user enters an invalid username, even with a valid password.
- **Test Type:** Negative
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** Critical
- **Preconditions:** User is on the Login page. Valid password is known.
- **Test Data:** username: invaliduser, password: ValidPassword123

### Steps
1. Locate the username input field on the Login page.
2. Enter the invalid username 'invaliduser' into the username field.
3. Locate the password input field on the Login page.
4. Enter the valid password 'ValidPassword123' into the password field.
5. Locate and click the Login button.
6. Wait for the server response.

**Expected Result:** An error message is displayed indicating invalid credentials. The user remains on the Login page.

**Postconditions:** User is not logged in. Login form is still visible and ready for retry.
**Requirement Traceability:** PLAT-2 / AC-5

## TC-PLAT-2-003 — Login with valid username and invalid password

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-5
- **Objective:** Verify that an error message is displayed when the user enters a valid username but invalid password.
- **Test Type:** Negative
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** Critical
- **Preconditions:** User is on the Login page. Valid username is known.
- **Test Data:** username: testuser, password: InvalidPassword456

### Steps
1. Locate the username input field on the Login page.
2. Enter the valid username 'testuser' into the username field.
3. Locate the password input field on the Login page.
4. Enter the invalid password 'InvalidPassword456' into the password field.
5. Locate and click the Login button.
6. Wait for the server response.

**Expected Result:** An error message is displayed indicating invalid credentials. The user remains on the Login page.

**Postconditions:** User is not logged in. Login form is still visible and ready for retry.
**Requirement Traceability:** PLAT-2 / AC-5

## TC-PLAT-2-004 — Login with invalid username and invalid password

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-5
- **Objective:** Verify that an error message is displayed when the user enters both invalid username and password.
- **Test Type:** Negative
- **Test Design Technique:** Decision Table Testing
- **Priority:** High
- **Preconditions:** User is on the Login page.
- **Test Data:** username: invaliduser, password: InvalidPassword456

### Steps
1. Locate the username input field on the Login page.
2. Enter the invalid username 'invaliduser' into the username field.
3. Locate the password input field on the Login page.
4. Enter the invalid password 'InvalidPassword456' into the password field.
5. Locate and click the Login button.
6. Wait for the server response.

**Expected Result:** An error message is displayed indicating invalid credentials. The user remains on the Login page.

**Postconditions:** User is not logged in. Login form is still visible and ready for retry.
**Requirement Traceability:** PLAT-2 / AC-5

## TC-PLAT-2-005 — Login with empty username and valid password

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-1, AC-2
- **Objective:** Verify that validation prevents login when the username field is empty, even with a valid password.
- **Test Type:** Negative
- **Test Design Technique:** Boundary Value Analysis
- **Priority:** High
- **Preconditions:** User is on the Login page. Username field is empty by default.
- **Test Data:** username: (empty), password: ValidPassword123

### Steps
1. Verify the username input field is empty.
2. Locate the password input field on the Login page.
3. Enter the valid password 'ValidPassword123' into the password field.
4. Locate the Login button and attempt to click it.

**Expected Result:** The Login button is disabled or clicking it produces a validation error message requiring the username field to be populated.

**Postconditions:** User remains on the Login page. Username field is still empty.
**Requirement Traceability:** PLAT-2 / AC-1, AC-2

## TC-PLAT-2-006 — Login with valid username and empty password

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-1, AC-2
- **Objective:** Verify that validation prevents login when the password field is empty, even with a valid username.
- **Test Type:** Negative
- **Test Design Technique:** Boundary Value Analysis
- **Priority:** High
- **Preconditions:** User is on the Login page. Password field is empty by default.
- **Test Data:** username: testuser, password: (empty)

### Steps
1. Locate the username input field on the Login page.
2. Enter the valid username 'testuser' into the username field.
3. Verify the password input field is empty.
4. Locate the Login button and attempt to click it.

**Expected Result:** The Login button is disabled or clicking it produces a validation error message requiring the password field to be populated.

**Postconditions:** User remains on the Login page. Password field is still empty.
**Requirement Traceability:** PLAT-2 / AC-1, AC-2

## TC-PLAT-2-007 — Login with empty username and empty password

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-1, AC-2
- **Objective:** Verify that validation prevents login when both username and password fields are empty.
- **Test Type:** Negative
- **Test Design Technique:** Boundary Value Analysis
- **Priority:** High
- **Preconditions:** User is on the Login page. Both username and password fields are empty by default.
- **Test Data:** username: (empty), password: (empty)

### Steps
1. Verify the username input field is empty.
2. Verify the password input field is empty.
3. Locate the Login button and attempt to click it.

**Expected Result:** The Login button is disabled or clicking it produces validation error messages for both empty fields.

**Postconditions:** User remains on the Login page. Both fields remain empty.
**Requirement Traceability:** PLAT-2 / AC-1, AC-2

## TC-PLAT-2-008 — Verify username field accepts alphanumeric characters with dots and underscores

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-1, AC-2, AC-3
- **Objective:** Verify that the username field can accept valid alphanumeric usernames with special characters (dots and underscores).
- **Test Type:** Functional
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** Medium
- **Preconditions:** User is on the Login page. A test user with dot/underscore in username exists (e.g., 'test.user_name').
- **Test Data:** username: test.user_name, password: ValidPassword123

### Steps
1. Locate the username input field on the Login page.
2. Enter the username 'test.user_name' (containing dot and underscore) into the username field.
3. Verify the username field accepts the input without truncation or error.
4. Locate the password input field.
5. Enter the corresponding valid password.
6. Click the Login button.

**Expected Result:** The username field accepts the alphanumeric username with dots and underscores. Login is processed and the Products page is displayed if credentials are valid.

**Postconditions:** Username with special characters was properly accepted. User is logged in (if credentials are valid).
**Requirement Traceability:** PLAT-2 / AC-1, AC-2, AC-3

## TC-PLAT-2-009 — Verify password field accepts special characters

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-2
- **Objective:** Verify that the password field can accept passwords containing special characters.
- **Test Type:** Functional
- **Test Design Technique:** Equivalence Partitioning
- **Priority:** Medium
- **Preconditions:** User is on the Login page. A test user with a password containing special characters exists.
- **Test Data:** username: testuser, password: P@ssw0rd!#$%

### Steps
1. Locate the username input field on the Login page.
2. Enter a valid username.
3. Locate the password input field.
4. Enter the password 'P@ssw0rd!#$%' containing special characters (@, !, #, $, %).
5. Verify the password field accepts the input (displayed as masked characters).
6. Click the Login button.

**Expected Result:** The password field accepts special characters and displays them as masked/dots. Login is processed.

**Postconditions:** Password with special characters was properly accepted. User is logged in or receives appropriate authentication feedback.
**Requirement Traceability:** PLAT-2 / AC-2

## TC-PLAT-2-010 — Login with SQL injection attempt in username

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-5
- **Objective:** Verify that SQL injection attempts in the username field are safely rejected or handled without system compromise.
- **Test Type:** Security
- **Test Design Technique:** Error Guessing
- **Priority:** Critical
- **Preconditions:** User is on the Login page.
- **Test Data:** username: ' OR '1'='1, password: anypassword

### Steps
1. Locate the username input field on the Login page.
2. Enter the SQL injection payload: ' OR '1'='1
3. Locate the password input field.
4. Enter any value in the password field.
5. Click the Login button.
6. Wait for the server response.

**Expected Result:** The login attempt fails with an invalid credentials error. The SQL injection payload is treated as a literal string, not executed. User remains on the Login page.

**Postconditions:** User is not logged in. No system compromise or data leakage occurs.
**Requirement Traceability:** PLAT-2 / AC-5

## TC-PLAT-2-011 — Verify username field does not exceed maximum length

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-1, AC-3
- **Objective:** Verify that the username field enforces a reasonable maximum length and handles overly long inputs appropriately.
- **Test Type:** Boundary
- **Test Design Technique:** Boundary Value Analysis
- **Priority:** Medium
- **Preconditions:** User is on the Login page. System has a defined maximum username length.
- **Test Data:** username: (256 characters of 'a'), password: ValidPassword123

### Steps
1. Locate the username input field on the Login page.
2. Attempt to enter a very long username (256 characters of 'a').
3. Observe the field behavior (truncation, rejection, or acceptance).
4. Locate the password input field.
5. Enter a valid password.
6. Click the Login button.

**Expected Result:** The username field either truncates the input to a reasonable maximum length or displays an error message indicating maximum length exceeded. Login is handled gracefully.

**Postconditions:** Username input is handled safely without system errors. User receives clear feedback about input constraints.
**Requirement Traceability:** PLAT-2 / AC-1, AC-3

## TC-PLAT-2-012 — Verify password field does not exceed maximum length

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-2, AC-3
- **Objective:** Verify that the password field enforces a reasonable maximum length and handles overly long inputs appropriately.
- **Test Type:** Boundary
- **Test Design Technique:** Boundary Value Analysis
- **Priority:** Medium
- **Preconditions:** User is on the Login page. System has a defined maximum password length.
- **Test Data:** username: testuser, password: (256 characters of 'p')

### Steps
1. Locate the username input field on the Login page.
2. Enter a valid username.
3. Locate the password input field.
4. Attempt to enter a very long password (256 characters of 'p').
5. Observe the field behavior (truncation, rejection, or acceptance).
6. Click the Login button.

**Expected Result:** The password field either truncates the input to a reasonable maximum length or displays an error message indicating maximum length exceeded. Login is handled gracefully.

**Postconditions:** Password input is handled safely without system errors. User receives clear feedback about input constraints.
**Requirement Traceability:** PLAT-2 / AC-2, AC-3

## TC-PLAT-2-013 — Verify Login button is initially disabled

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-3
- **Objective:** Verify that the Login button is disabled or not clickable when the form is empty, and becomes enabled only after both fields are populated.
- **Test Type:** Functional
- **Test Design Technique:** State Transition Testing
- **Priority:** High
- **Preconditions:** User is on the Login page. Both username and password fields are empty.
- **Test Data:** username: testuser, password: ValidPassword123

### Steps
1. Observe the Login button state when the page first loads.
2. Verify the Login button is disabled (greyed out or non-clickable).
3. Locate the username input field and enter 'testuser'.
4. Observe the Login button state after entering username.
5. Locate the password input field and enter 'ValidPassword123'.
6. Observe the Login button state after entering password.
7. Verify the Login button is now enabled (clickable).

**Expected Result:** The Login button transitions from disabled (empty form) to enabled (both fields populated). The button is only clickable when both username and password fields contain non-empty values.

**Postconditions:** Login button state correctly reflects form population status. User is able to click the Login button when both fields are filled.
**Requirement Traceability:** PLAT-2 / AC-3

## TC-PLAT-2-014 — Verify Products page displays all required elements after login

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-4
- **Objective:** Verify that the Products page is fully loaded and displays expected content after successful login.
- **Test Type:** Functional
- **Test Design Technique:** Use Case Testing
- **Priority:** High
- **Preconditions:** User is on the Login page. Valid test user credentials are available.
- **Test Data:** username: testuser, password: ValidPassword123

### Steps
1. Enter valid username 'testuser' in the username field.
2. Enter valid password 'ValidPassword123' in the password field.
3. Click the Login button.
4. Wait for page navigation to complete.
5. Verify the current page URL changes to Products page (or expected post-login URL).
6. Verify the page displays a heading or title indicating Products page.
7. Verify product listings or product content is visible.

**Expected Result:** After successful login, the application navigates to the Products page. The page displays product-related content and is fully functional.

**Postconditions:** User is on the Products page. User session is active. Logout or other authenticated actions are available.
**Requirement Traceability:** PLAT-2 / AC-4

## TC-PLAT-2-015 — Verify error message is distinguishable from success state

- **Jira ID:** PLAT-2
- **Acceptance Criterion ID:** AC-5
- **Objective:** Verify that error messages are clearly visible and distinguishable (e.g., different color, icon, or text) from normal page elements.
- **Test Type:** Functional
- **Test Design Technique:** Error Guessing
- **Priority:** Medium
- **Preconditions:** User is on the Login page. Invalid credentials are known.
- **Test Data:** username: invaliduser, password: InvalidPassword456

### Steps
1. Enter an invalid username.
2. Enter an invalid password.
3. Click the Login button.
4. Wait for the server response.
5. Observe the error message display (color, styling, icon, position).
6. Verify the error message is clearly distinguishable from normal page elements.

**Expected Result:** An error message is displayed with clear visual distinction (e.g., red color, warning icon, or alert styling) indicating invalid credentials. The message is easily noticeable to the user.

**Postconditions:** User can easily identify the login failure. User can attempt login again.
**Requirement Traceability:** PLAT-2 / AC-5
