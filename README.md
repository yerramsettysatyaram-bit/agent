 # QA Automation Agent

A reusable QA automation setup for executing and reporting automated tests using AI-assisted test execution.

This setup supports multiple automation stacks, including:

* Selenium + Java + Maven + TestNG
* Playwright + Node.js
* Other automation frameworks where the project provides a standard test command

The QA execution agent automatically locates the automation project, determines the framework, executes the tests, captures evidence, and generates reports.

---

# 1. Prerequisites

Install the following software on the machine where the automation project will be executed.

## Required

* Visual Studio Code
* Git
* Java JDK — required for Selenium Java
* Apache Maven — required for Selenium Java/Maven projects
* Node.js — required for Playwright
* npm — installed with Node.js

## Optional

* Chrome or Microsoft Edge for Selenium
* VS Code extensions for Java
* VS Code extensions for Playwright
* GitHub Copilot / AI coding agent, if the project uses an AI coding agent

---

# 2. Install Visual Studio Code

Download and install Visual Studio Code from:

https://code.visualstudio.com/

After installation, verify:

```powershell
code --version
```

Recommended VS Code extensions:

### Java

* Extension Pack for Java
* TestNG support

### Playwright

* Playwright Test for VS Code

### General

* GitHub Pull Requests and Issues
* GitLens, if required

---

# 3. Install Git

Install Git for Windows:

https://git-scm.com/download/win

Verify:

```powershell
git --version
```

Example:

```text
git version 2.x.x
```

---

# 4. Install Java

Selenium Java projects require a JDK.

Verify:

```powershell
java -version
```

Also verify:

```powershell
javac -version
```

For a Maven project, make sure Maven is using the intended Java installation.

Verify:

```powershell
mvn -version
```

Example:

```text
Apache Maven 3.x.x
Java version: xx.x.x
OS: Windows 11 amd64
```

---

# 5. Install Apache Maven

Maven is required for Java/Maven automation projects.

Download Maven from:

https://maven.apache.org/download.cgi

After installation, add Maven's `bin` directory to the Windows PATH.

Verify:

```powershell
mvn -version
```

---

# 6. Install Node.js

Node.js is required for Playwright and other JavaScript/TypeScript automation projects.

Download the LTS version from:

https://nodejs.org/

Verify:

```powershell
node --version
npm --version
```

---

# 7. Install Playwright

For an existing Playwright project, open a terminal at the project root.

Install dependencies:

```powershell
npm install
```

Install Playwright browsers:

```powershell
npx playwright install
```

For Chromium only:

```powershell
npx playwright install chromium
```

Verify:

```powershell
npx playwright --version
```

---

# 8. Clone or Open the Automation Project

Clone the project:

```powershell
git clone <repository-url>
```

Move into the project:

```powershell
cd <project-folder>
```

Or open the existing project in VS Code:

```powershell
code .
```

---

# 9. Project Root

The QA execution agent must identify the automation project's root automatically.

Typical project indicators include:

## Selenium / Java

```text
pom.xml
src/
  main/
  test/
```

## Playwright

```text
package.json
playwright.config.ts
tests/
```

or:

```text
package.json
playwright.config.js
tests/
```

The agent should not require a hard-coded path such as:

```text
C:\1gptAIAgent\tests\automation\generated\selenium
```

It should locate the appropriate project automatically.

---

# 10. Environment Configuration

Environment-specific values must not be hard-coded into the automation framework.

Use a `.env` file where the project supports environment configuration.

Example:

```text
BASE_URL=https://www.example.com
HEADLESS=true
BROWSER=chrome
```

For Playwright, the project may use its own environment/configuration mechanism.

For Selenium Java, the application may use:

```text
.env
```

or Windows environment variables.

Example PowerShell:

```powershell
$env:BASE_URL="https://www.example.com"
```

Verify:

```powershell
$env:BASE_URL
```

Do not commit secrets, passwords, tokens, API keys, or `.env` files to Git.

---

# 11. Headless Execution

Headless execution should be controlled through configuration rather than hard-coded into the test cases.

Example:

```text
HEADLESS=true
```

For visible browser execution:

```text
HEADLESS=false
```

When the user specifically wants to see the application during execution, use:

```text
HEADLESS=false
```

The framework-specific implementation must read this value and configure the browser accordingly.

---

# 12. QA Execution Agent

The common QA execution agent should be placed under:

```text
.github/
└── agents/
    └── qa-test-execution.agent.md
```

The agent contains the common execution rules.

It should be framework-independent wherever possible.

The agent is responsible for:

1. Locate the automation project.
2. Identify the automation framework.
3. Locate the appropriate project configuration.
4. Read environment configuration.
5. Clean the previous execution when requested.
6. Execute the approved tests.
7. Run in headless or headed mode according to configuration.
8. Capture screenshots for applicable test cases.
9. Capture execution duration.
10. Generate test-case-level results.
11. Generate a global execution report.
12. Record pass/fail/skipped status.
13. Record failure reasons.
14. Report the location of generated artifacts.
15. Return a concise execution summary.

---

# 13. Framework Detection

The agent should determine the framework from the project structure.

## Selenium Java / Maven

Look for:

```text
pom.xml
```

Typical execution:

```powershell
mvn clean test
```

The agent should execute Maven from the directory containing `pom.xml`.

It must not run Maven from a parent directory that does not contain the project's `pom.xml`.

Example:

```powershell
cd <selenium-project-root>
mvn clean test
```

---

## Playwright

Look for:

```text
package.json
```

and:

```text
playwright.config.ts
```

or:

```text
playwright.config.js
```

Typical execution:

```powershell
npm install
npx playwright test
```

Headless:

```powershell
npx playwright test
```

Headed:

```powershell
npx playwright test --headed
```

---

# 14. Do Not Hard-Code Framework Commands

The agent must not assume that every project uses Maven.

Examples:

| Framework     | Project Indicator                  | Typical Command       |
| ------------- | ---------------------------------- | --------------------- |
| Selenium Java | `pom.xml`                          | `mvn clean test`      |
| Playwright    | `package.json` + Playwright config | `npx playwright test` |
| Cypress       | `package.json` + Cypress config    | `npx cypress run`     |

The agent should identify the framework first and then use the appropriate execution mechanism.

If the framework cannot be determined safely, the agent should report that instead of guessing.

---

# 15. Test Execution

The preferred user command should remain simple.

Example:

```text
Run PLAT-2 tests
```

The agent should obtain the detailed execution behavior from:

```text
.github/agents/qa-test-execution.agent.md
```

The user should not need to provide a long prompt every time.

For example, the user should not have to repeatedly specify:

```text
Execute the approved PLAT-2 automation tests using the QA test execution instructions. Clean the previous execution, run the tests, capture screenshots and generate the complete reports.
```

The agent instructions should already define those requirements.

---

# 16. Clean Previous Execution

When starting a new execution, the agent should clean previous generated execution artifacts where appropriate.

Examples:

## Maven

```powershell
mvn clean test
```

The `clean` phase removes the previous Maven `target` directory.

## Playwright

The agent should clean only generated execution artifacts that are safe to remove.

Do not delete:

* source code
* test cases
* configuration
* `.env`
* test data
* project dependencies unless explicitly requested

---

# 17. Reporting Requirements

Every execution should generate two levels of reporting.

## Global Report

A single report summarizing the complete execution.

Example:

```text
reports/
├── global/
│   └── execution-report.html
```

The global report should contain:

* Project
* Application URL
* Framework
* Execution date/time
* Start time
* End time
* Total execution time
* Total test cases
* Passed
* Failed
* Skipped
* Pass percentage
* Failed test case IDs
* Failure reasons
* Links to screenshots/evidence

---

# 18. Test Case Reports

Each test case should have its own folder.

The folder name should use the **test case ID**, not the complete test method name.

Example:

```text
reports/
├── global/
│   └── execution-report.html
│
├── TC001/
│   ├── report.html
│   ├── screenshot.png
│   └── execution.log
│
├── TC002/
│   ├── report.html
│   ├── screenshot.png
│   └── execution.log
│
└── TC003/
    ├── report.html
    ├── screenshot.png
    └── execution.log
```

Do not create folders such as:

```text
PLAT2LoginTest_verifyUserCanLoginWithValidCredentialsAndPassword...
```

Use:

```text
TC001
```

or the actual test case ID defined by the project.

---

# 19. Screenshot Requirements

Screenshots should be captured for applicable UI automation tests.

At minimum, capture screenshots when:

* A test fails
* A significant validation step fails
* A browser/application state is important for evidence

If the framework supports successful-step screenshots and the project requires them, they may also be captured.

Screenshots must be stored under the corresponding test case directory.

Example:

```text
reports/
├── TC001/
│   ├── report.html
│   └── screenshot.png
```

For multiple screenshots:

```text
reports/
└── TC001/
    ├── report.html
    ├── 01-login-page.png
    ├── 02-login-submitted.png
    └── 03-dashboard.png
```

---

# 20. Execution Time

Execution time must be captured.

The global report should show:

```text
Start Time:
End Time:
Total Duration:
```

Example:

```text
Start Time:    2026-08-19 10:15:20
End Time:      2026-08-19 10:16:42
Total Duration: 1m 22s
```

Individual test case reports should also show duration.

Example:

```text
Test Case: TC001
Status: PASS
Duration: 4.82 seconds
```

---

# 21. Failure Reporting

A failure must contain a useful reason.

Do not report only:

```text
FAILED
```

Instead include:

```text
Test Case: TC005
Status: FAILED
Duration: 8.21 seconds

Failure Reason:
Expected dashboard title "Products" but actual title was "Login".

Screenshot:
reports/TC005/screenshot.png
```

Where available, include:

* Assertion message
* Exception
* Failed step
* Expected result
* Actual result
* Screenshot
* Stack trace or relevant log information

---

# 22. Global Report Example

The global report should provide a summary similar to:

```text
PLAT-2 Automation Execution Report

Application:
https://www.example.com

Framework:
Selenium + Java + TestNG

Execution:
2026-08-19

Start:
10:15:20

End:
10:16:42

Duration:
1m 22s

Total:
17

Passed:
15

Failed:
1

Skipped:
1

Pass Rate:
88.24%
```

Then provide a table:

```text
Test Case | Status  | Duration | Failure Reason
------------------------------------------------
TC001     | PASS    | 4.82 sec | -
TC002     | PASS    | 3.91 sec | -
TC003     | FAILED  | 8.21 sec | Expected X but found Y
TC004     | SKIPPED | -        | Dependency skipped
```

Each test case should link to its detailed report.

---

# 23. Recommended Report Structure

Use:

```text
reports/
│
├── global/
│   ├── execution-report.html
│   └── execution-summary.json
│
├── TC001/
│   ├── report.html
│   ├── screenshot.png
│   └── execution.log
│
├── TC002/
│   ├── report.html
│   ├── screenshot.png
│   └── execution.log
│
└── TC003/
    ├── report.html
    ├── screenshot.png
    └── execution.log
```

The exact generated files may vary by framework.

The important requirement is:

* One global report
* One folder per test case
* Test case ID as folder name
* Screenshots stored with the test case
* Execution time recorded
* Failure reason recorded

---

# 24. Git Ignore

Generated reports, screenshots, logs, dependencies, and environment files should normally not be committed unless the project specifically requires them.

Example `.gitignore`:

```gitignore
node_modules/
.env
.env.*
!.env.example

playwright-report/
test-results/

reports/*
!reports/.gitkeep

target/
*.log

.DS_Store
```

For Java/Maven projects, `target/` should normally be ignored.

---

# 25. Environment Example

Provide a safe example file:

```text
.env.example
```

Example:

```text
BASE_URL=https://www.example.com
HEADLESS=true
BROWSER=chrome
```

Never put real passwords, tokens, or credentials in `.env.example`.

---

# 26. Using This QA Agent in Another Project

The QA execution agent can be reused in another automation project.

The person does **not** need to copy the entire existing automation project.

They need to copy the agent instruction file:

```text
.github/
└── agents/
    └── qa-test-execution.agent.md
```

Then place it under the corresponding `.github/agents/` directory of their project.

The actual automation framework remains in their own project.

---

# 27. Files Needed When Reusing the Agent

## Common file

Copy:

```text
.github/agents/qa-test-execution.agent.md
```

This contains the common QA execution behavior.

## Selenium project

The target project should already contain its Selenium implementation, for example:

```text
pom.xml
src/
  main/
  test/
```

The agent does not replace the Selenium test framework.

## Playwright project

The target project should already contain:

```text
package.json
playwright.config.ts
tests/
```

or the equivalent JavaScript configuration.

The agent does not replace the Playwright test framework.

---

# 28. What Does NOT Need to Be Copied

When reusing the agent, do not copy:

```text
target/
node_modules/
reports/
test-results/
playwright-report/
screenshots/
```

Do not copy another project's:

```text
.env
```

because environment values are project-specific.

Instead create the target project's own `.env`.

---

# 29. Example Reuse Structure

A Selenium project could look like:

```text
my-selenium-project/
│
├── .github/
│   └── agents/
│       └── qa-test-execution.agent.md
│
├── pom.xml
├── .env
├── .env.example
│
├── src/
│   ├── main/
│   └── test/
│
└── reports/
```

A Playwright project could look like:

```text
my-playwright-project/
│
├── .github/
│   └── agents/
│       └── qa-test-execution.agent.md
│
├── package.json
├── playwright.config.ts
├── .env
├── .env.example
│
├── tests/
│
└── reports/
```

The same common agent can be used in both projects.

---

# 30. Running Selenium Manually

From the directory containing `pom.xml`:

```powershell
mvn clean test
```

If the application URL is supplied through PowerShell:

```powershell
$env:BASE_URL="https://www.example.com"
mvn clean test
```

Verify:

```powershell
$env:BASE_URL
```

---

# 31. Running Playwright Manually

From the directory containing `package.json`:

```powershell
npm install
npx playwright install
npx playwright test
```

For headed execution:

```powershell
npx playwright test --headed
```

For a specific test:

```powershell
npx playwright test tests/example.spec.ts
```

---

# 32. Running Through the QA Agent

Once the project and agent are configured, the user should be able to use a short request such as:

```text
Run PLAT-2 tests
```

The agent should then:

1. Locate the project.
2. Identify Selenium, Playwright, or another supported framework.
3. Locate the appropriate configuration.
4. Load the environment configuration.
5. Determine headed/headless mode.
6. Clean previous execution artifacts when appropriate.
7. Execute the tests.
8. Capture screenshots.
9. Record execution time.
10. Generate the global report.
11. Generate individual test-case reports.
12. Summarize pass/fail/skip results.
13. Provide the report location.

The user should not have to provide the Maven command, Playwright command, project path, report requirements, or screenshot requirements every time.

---

# 33. Troubleshooting — Maven

If Maven reports:

```text
The goal you specified requires a project to execute but there is no POM in this directory
```

you are running Maven from the wrong directory.

Locate the directory containing:

```text
pom.xml
```

Then:

```powershell
cd <directory-containing-pom.xml>
mvn clean test
```

---

# 34. Troubleshooting — BASE_URL

If you see:

```text
Missing required environment variable: BASE_URL
```

set the environment variable:

```powershell
$env:BASE_URL="https://www.example.com"
```

Verify:

```powershell
$env:BASE_URL
```

Then execute the tests again.

---

# 35. Troubleshooting — .env

If you see:

```text
Failed to load .env
```

check:

1. `.env` exists in the expected location.
2. The environment variable names are correct.
3. The application is not expecting a different `.env` path.
4. The required variables are available as system/environment variables.

If the application intentionally supports environment variables as a fallback, the `.env` warning itself may not be fatal.

The important error is whether required configuration such as `BASE_URL` is available.

---

# 36. Troubleshooting — Browser Does Not Appear

If Selenium or Playwright runs without showing the browser, check:

```text
HEADLESS=true
```

To see the browser:

```text
HEADLESS=false
```

The test framework must actually read this configuration.

Changing `.env` alone will not help if the framework does not use the `HEADLESS` value.

---

# 37. Troubleshooting — No Screenshots

Check:

1. Screenshot logic exists in the framework.
2. The screenshot directory exists or can be created.
3. The test framework has permission to write files.
4. The execution agent is instructed to preserve generated screenshots.
5. The framework configuration is not deleting screenshots after execution.

For failed tests, screenshot capture should normally happen before the browser is closed.

---

# 38. Troubleshooting — No Global Report

The framework's default report is not necessarily the same as the required QA execution report.

The QA execution process should produce:

```text
reports/
└── global/
    └── execution-report.html
```

in addition to framework-native reports where applicable.

Framework-native reports may include:

```text
target/surefire-reports/
```

for Maven/TestNG or:

```text
playwright-report/
```

for Playwright.

These are useful but should not replace the required global QA execution report if the project requires one.

---

# 39. Final Execution Principle

The automation framework is responsible for executing tests.

The QA execution agent is responsible for orchestrating the execution and producing a consistent result.

Therefore:

```text
User
  |
  | "Run PLAT-2 tests"
  v
QA Execution Agent
  |
  +--> Identify framework
  |
  +--> Locate project
  |
  +--> Read configuration
  |
  +--> Clean previous execution
  |
  +--> Execute tests
  |
  +--> Capture screenshots
  |
  +--> Measure execution time
  |
  +--> Generate test-case reports
  |
  +--> Generate global report
  |
  +--> Summarize results
  v
User
```

This keeps the user interaction simple while allowing the same QA execution process to be reused across Selenium, Playwright, and other supported automation stacks.
