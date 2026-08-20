# QA Automation Agent

A reusable AI-assisted QA automation framework for:

* Manual test case generation
* Test case analysis and refinement
* Automation test case generation
* Automation code generation
* Automated test execution
* Screenshot and evidence capture
* Test-case-level reporting
* Global execution reporting

The framework supports multiple automation technologies and uses configuration-driven technology selection.

---

# 1. Framework Overview

The QA Agent provides an end-to-end QA workflow:

```text
Requirement / User Story
        |
        v
Manual Test Case Agent
        |
        v
Manual Test Cases
        |
        v
Automation Test Case Agent
        |
        v
Automation Test Cases
        |
        v
Automation Code
        |
        v
QA Test Execution Agent
        |
        v
Test Execution
        |
        +------------------+
        |                  |
        v                  v
Screenshots / Logs    Execution Results
        |                  |
        +--------+---------+
                 |
                 v
        Global Execution Report
```

The goal is to keep the user interaction simple.

For example:

```text
Create test cases for Windows Calculator
```

Then:

```text
Create automation for WIN-CALC-001 to WIN-CALC-005
```

Then:

```text
Execute WIN-CALC-001 to WIN-CALC-005
```

The detailed behavior is defined in the agent instructions and configuration.

---

# 2. Current Automation Technologies

The framework currently supports or is implementing the following:

| Application     | Technology            | Language   | Status      |
| --------------- | --------------------- | ---------- | ----------- |
| Web             | Selenium              | Java       | Completed   |
| Web             | Playwright            | TypeScript | Completed   |
| Windows Desktop | Appium + WinAppDriver | Java       | In Progress |

Technology selection is controlled through:

```text
technologies.yaml
```

The QA Agents must read this file before generating or executing automation.

---

# 3. Complete Framework Files

The reusable framework consists of multiple agent instructions.

The framework should contain:

```text
.github/
└── agents/
    ├── qa-manual-test-case.agent.md
    ├── qa-automation-test-case.agent.md
    └── qa-test-execution.agent.md

technologies.yaml

README.md
```

The exact filenames should match the files in the repository.

---

# 4. Purpose of Each Framework File

## 4.1 Manual Test Case Agent

```text
.github/agents/qa-manual-test-case.agent.md
```

Responsible for:

* Understanding requirements
* Identifying functional scenarios
* Identifying positive scenarios
* Identifying negative scenarios
* Identifying boundary conditions
* Identifying validation scenarios
* Creating manual test cases
* Assigning test case IDs
* Maintaining consistent test case structure

Example user request:

```text
Create test cases for Windows Calculator
```

Expected output includes:

```text
WIN-CALC-001
WIN-CALC-002
WIN-CALC-003
...
```

---

# 5. Automation Test Case Agent

```text
.github/agents/qa-automation-test-case.agent.md
```

Responsible for converting approved test cases into automation-ready scenarios.

It should:

* Read the approved test cases
* Read `technologies.yaml`
* Identify the application type
* Identify the platform
* Select the configured automation technology
* Identify the configured programming language
* Follow the project's automation architecture
* Generate or update automation code
* Reuse existing Page Objects/components
* Reuse fixtures
* Reuse utilities
* Avoid unnecessary duplicate automation code

Example:

```text
Convert WIN-CALC-001 to WIN-CALC-005 into automation tests
```

The agent should determine:

```text
Windows Calculator
        |
        v
Native Desktop
        |
        v
Appium
        |
        v
WinAppDriver
        |
        v
Java
        |
        v
TestNG + Maven
```

---

# 6. QA Test Execution Agent

```text
.github/agents/qa-test-execution.agent.md
```

Responsible for executing approved automation tests.

It should:

1. Locate the automation project.
2. Read `technologies.yaml`.
3. Identify the application type.
4. Check whether the application type is enabled.
5. Identify the configured automation technology.
6. Detect the project framework.
7. Locate the appropriate project configuration.
8. Read environment configuration.
9. Determine headed/headless execution.
10. Clean previous execution artifacts when appropriate.
11. Execute the tests.
12. Capture screenshots.
13. Capture execution duration.
14. Generate test-case-level results.
15. Generate the global execution report.
16. Record pass/fail/skipped status.
17. Record failure reasons.
18. Report artifact locations.
19. Return a concise execution summary.

Example:

```text
Execute WIN-CALC-001 to WIN-CALC-005
```

---

# 7. Technology Configuration

The file:

```text
technologies.yaml
```

defines which automation technologies are available.

Example:

```yaml
automation:
  active:

    web:
      enabled: false
      technologies:
        - technology: Selenium
          language: Java
          status: completed

        - technology: Playwright
          language: TypeScript
          status: completed

    windows_desktop:
      enabled: true
      technologies:
        - technology: Appium
          driver: WinAppDriver
          language: Java
          status: in_progress
```

The `enabled` property determines whether the application type can currently be executed.

The `status` property represents the implementation state.

Supported statuses:

```text
completed
in_progress
planned
```

---

# 8. Framework Architecture

The common architecture is:

```text
                    QA Agent Framework
                           |
          +----------------+----------------+
          |                |                |
          v                v                v
     Manual TC        Automation TC      Execution
       Agent              Agent            Agent
          |                |                |
          v                v                v
   Manual Test        Automation Code   Test Results
      Cases                |                |
                           |                |
                           +-------+--------+
                                   |
                                   v
                              Reporting
```

---

# 9. Automation Architecture

The automation framework uses:

* Page Object Model
* Fixtures
* Reusable utilities
* TestNG
* Maven
* Maven Surefire reporting
* Technology-driven execution
* Application-type detection
* Driver Factory
* Page/component abstraction
* Screenshot capture
* Per-test-case reporting
* Global execution reporting
* Execution time tracking
* Failure reason tracking

---

# 10. Selenium + Java

For Selenium Java projects, the target project should contain:

```text
pom.xml

src/
├── main/
└── test/
```

Prerequisites:

* Java JDK
* Maven
* Chrome, Edge, or Firefox
* Selenium project
* TestNG where applicable

Verify:

```powershell
java -version
javac -version
mvn -version
```

Typical execution:

```powershell
mvn clean test
```

---

# 11. Playwright + TypeScript

For Playwright projects, the target project should contain:

```text
package.json
playwright.config.ts
tests/
```

Prerequisites:

* Node.js
* npm
* Playwright
* Playwright browsers

Verify:

```powershell
node --version
npm --version
```

Install dependencies:

```powershell
npm install
```

Install browsers:

```powershell
npx playwright install
```

Verify:

```powershell
npx playwright --version
```

Typical execution:

```powershell
npx playwright test
```

Headed execution:

```powershell
npx playwright test --headed
```

---

# 12. Windows Desktop + Appium

The current Windows Desktop configuration is:

```yaml
windows_desktop:
  enabled: true
  technologies:
    - technology: Appium
      driver: WinAppDriver
      language: Java
      status: in_progress
```

Prerequisites:

* Windows
* Java JDK
* Maven
* Appium
* WinAppDriver-compatible environment
* Windows desktop application
* Java automation project

Typical project structure:

```text
pom.xml

src/
├── main/
└── test/
```

The intended technology mapping is:

```text
Native Windows Application
        |
        v
Appium
        |
        v
WinAppDriver
        |
        v
Java
        |
        v
TestNG + Maven
```

Selenium and Playwright must not be used for native Windows desktop applications.

---

# 13. General Prerequisites

## Required

Install:

* Visual Studio Code
* Git
* AI coding agent supported by the environment

Verify:

```powershell
code --version
git --version
```

Additional prerequisites depend on the automation technology.

---

# 14. Visual Studio Code

Download Visual Studio Code from:

https://code.visualstudio.com/

Recommended extensions:

### Java

* Extension Pack for Java
* TestNG support

### Playwright

* Playwright Test for VS Code

### General

* GitHub Pull Requests and Issues
* GitLens, if required

---

# 15. Git

Install Git for Windows from:

https://git-scm.com/download/win

Verify:

```powershell
git --version
```

---

# 16. Java

Verify:

```powershell
java -version
```

and:

```powershell
javac -version
```

For Maven projects:

```powershell
mvn -version
```

Make sure Maven is using the intended Java installation.

---

# 17. Maven

Download Maven from:

https://maven.apache.org/download.cgi

Add Maven's `bin` directory to the Windows PATH.

Verify:

```powershell
mvn -version
```

---

# 18. Node.js

Required for Playwright and other JavaScript/TypeScript automation frameworks.

Download Node.js from:

https://nodejs.org/

Verify:

```powershell
node --version
npm --version
```

---

# 19. Project Root Detection

The QA Agents must locate the project automatically.

They must not depend on hard-coded paths such as:

```text
C:\1gptAIAgent\tests\automation\generated\selenium
```

Typical indicators:

### Selenium / Java

```text
pom.xml
```

### Playwright

```text
package.json
playwright.config.ts
```

### Windows Desktop / Java

```text
pom.xml
```

The agent should execute commands from the correct project root.

---

# 20. Environment Configuration

Environment-specific values must not be hard-coded.

Projects may use:

```text
.env
```

Example:

```text
BASE_URL=https://www.example.com
HEADLESS=true
BROWSER=chrome
```

PowerShell:

```powershell
$env:BASE_URL="https://www.example.com"
```

Verify:

```powershell
$env:BASE_URL
```

Never commit:

* Passwords
* API keys
* Access tokens
* Credentials
* Secrets
* Production configuration

Use:

```text
.env.example
```

for safe sample values.

---

# 21. Headless / Headed Execution

Browser execution should be configuration-driven.

Headless:

```text
HEADLESS=true
```

Headed:

```text
HEADLESS=false
```

The automation framework must actually consume this setting.

---

# 22. End-to-End QA Workflow

The complete workflow is:

```text
Requirement
    |
    v
Manual Test Case Agent
    |
    v
Manual Test Cases
    |
    v
Review / Approval
    |
    v
Automation Test Case Agent
    |
    v
Automation Code
    |
    v
Review / Approval
    |
    v
QA Test Execution Agent
    |
    v
Execution
    |
    +---- Screenshots
    |
    +---- Logs
    |
    +---- Test Case Reports
    |
    +---- Global Report
    |
    v
Execution Summary
```

---

# 23. Example End-to-End Usage

## Step 1 — Create manual test cases

User:

```text
Create test cases for Windows Calculator
```

Agent:

```text
WIN-CALC-001
WIN-CALC-002
WIN-CALC-003
...
```

---

## Step 2 — Create automation

User:

```text
Create automation for WIN-CALC-001 to WIN-CALC-005
```

The Automation Test Case Agent reads:

```text
technologies.yaml
```

and identifies:

```text
Windows Desktop
→ Appium
→ WinAppDriver
→ Java
```

---

## Step 3 — Execute

User:

```text
Execute WIN-CALC-001 to WIN-CALC-005
```

The Execution Agent:

```text
Locate project
    ↓
Read configuration
    ↓
Identify framework
    ↓
Execute tests
    ↓
Capture screenshots
    ↓
Record duration
    ↓
Generate reports
```

---

# 24. Reporting

Every execution should generate:

* Global execution report
* Test-case-level reports
* Screenshots/evidence
* Execution duration
* Failure reason
* Execution summary

Recommended structure:

```text
reports/
│
├── global/
│   ├── execution-report.html
│   └── execution-summary.json
│
├── WIN-CALC-001/
│   ├── report.html
│   ├── screenshot.png
│   └── execution.log
│
├── WIN-CALC-002/
│   ├── report.html
│   ├── screenshot.png
│   └── execution.log
│
└── WIN-CALC-003/
    ├── report.html
    ├── screenshot.png
    └── execution.log
```

The folder name must use the test case ID.

Avoid generated names such as:

```text
PLAT2LoginTest_verifyUserCanLoginWithValidCredentialsAndPassword...
```

Use:

```text
TC001
```

or the project's actual test case ID.

---

# 25. Screenshot Requirements

Screenshots should be captured:

* On failure
* When a significant validation fails
* When evidence is required
* On completion when configured

Example:

```text
WIN-CALC-001/
├── report.html
├── 01-calculator.png
├── 02-input.png
└── 03-result.png
```

---

# 26. Execution Time

The global report must contain:

```text
Start Time:
End Time:
Total Duration:
```

Individual reports should contain:

```text
Test Case: WIN-CALC-001
Status: PASS
Duration: 4.82 seconds
```

---

# 27. Failure Reporting

A failure must contain a meaningful reason.

Example:

```text
Test Case: WIN-CALC-004
Status: FAILED
Duration: 8.21 seconds

Failure Reason:
Expected result: 10
Actual result: 12

Failed Step:
Verify calculator result

Screenshot:
reports/WIN-CALC-004/screenshot.png
```

Where available, include:

* Assertion
* Expected result
* Actual result
* Failed step
* Exception
* Screenshot
* Relevant log
* Stack trace

---

# 28. Global Execution Report

Example:

```text
QA Automation Execution Report

Application:
Windows Calculator

Framework:
Appium + WinAppDriver + Java + TestNG

Execution:
2026-08-20

Start:
10:15:20

End:
10:16:42

Duration:
1m 22s

Total:
5

Passed:
4

Failed:
1

Skipped:
0

Pass Rate:
80%
```

Test summary:

```text
Test Case       Status    Duration    Failure Reason
-----------------------------------------------------
WIN-CALC-001    PASS      3.42 sec    -
WIN-CALC-002    PASS      3.11 sec    -
WIN-CALC-003    PASS      3.25 sec    -
WIN-CALC-004    FAILED    4.81 sec    Expected 10, found 12
WIN-CALC-005    PASS      2.98 sec    -
```

---

# 29. What Another Person Needs to Copy

For someone who wants to try this framework, copy the **complete QA Agent framework files**:

```text
.github/
└── agents/
    ├── qa-manual-test-case.agent.md
    ├── qa-automation-test-case.agent.md
    └── qa-test-execution.agent.md

technologies.yaml
```

Also copy any additional agent/support files that exist in the repository and are referenced by these agents.

Do **not** copy another project's generated artifacts or secrets.

---

# 30. What Another Person Needs to Create

The person trying the framework must provide their own:

```text
Automation Project
        +
Technology Dependencies
        +
Environment Configuration
        +
Test Data
        +
Application Access
```

For example, for Selenium:

```text
pom.xml
src/
.env
```

For Playwright:

```text
package.json
playwright.config.ts
tests/
.env
```

For Windows Desktop:

```text
pom.xml
src/
.env
Windows application
Appium/WinAppDriver environment
```

---

# 31. What Should NOT Be Copied

Do not copy:

```text
target/
node_modules/
reports/
test-results/
playwright-report/
screenshots/
.env
```

Do not copy project-specific:

* Application URLs
* Credentials
* Test data
* Database connections
* API keys
* Environment secrets
* Application-specific Page Objects

These belong to the target automation project.

---

# 32. Quick Start for a New User

A new user should be able to follow this process:

### 1. Clone their automation project

```powershell
git clone <repository-url>
```

### 2. Enter the project

```powershell
cd <project-folder>
```

### 3. Copy the QA Agent framework

```text
.github/agents/
    qa-manual-test-case.agent.md
    qa-automation-test-case.agent.md
    qa-test-execution.agent.md

technologies.yaml
```

### 4. Install the prerequisites for the selected automation technology.

### 5. Configure `technologies.yaml`.

### 6. Configure the project's own `.env` if required.

### 7. Open the project.

```powershell
code .
```

### 8. Generate manual test cases.

```text
Create test cases for Windows Calculator
```

### 9. Generate automation.

```text
Create automation for WIN-CALC-001 to WIN-CALC-005
```

### 10. Execute.

```text
Execute WIN-CALC-001 to WIN-CALC-005
```

---

# 33. Manual Execution

## Selenium / Java

From the directory containing `pom.xml`:

```powershell
mvn clean test
```

## Playwright

From the directory containing `package.json`:

```powershell
npm install
npx playwright install
npx playwright test
```

## Windows Desktop / Java

From the directory containing `pom.xml`:

```powershell
mvn clean test
```

The configured Windows Desktop automation environment must be available.

---

# 34. Troubleshooting — Maven

If Maven reports:

```text
The goal you specified requires a project to execute but there is no POM in this directory
```

run Maven from the directory containing:

```text
pom.xml
```

Example:

```powershell
cd <project-root>
mvn clean test
```

---

# 35. Troubleshooting — BASE_URL

If:

```text
Missing required environment variable: BASE_URL
```

set:

```powershell
$env:BASE_URL="https://www.example.com"
```

Verify:

```powershell
$env:BASE_URL
```

---

# 36. Troubleshooting — Browser Does Not Appear

Check:

```text
HEADLESS=true
```

For visible execution:

```text
HEADLESS=false
```

The framework must consume this setting.

---

# 37. Troubleshooting — No Screenshots

Check:

1. Screenshot implementation exists.
2. Screenshot directory can be created.
3. The process has write permission.
4. Screenshots are not deleted after execution.
5. Screenshot capture occurs before browser/application teardown.

---

# 38. Troubleshooting — No Global Report

Framework-native reports do not necessarily replace the standardized QA report.

Maven may generate:

```text
target/surefire-reports/
```

Playwright may generate:

```text
playwright-report/
```

The QA Agent should additionally generate:

```text
reports/global/execution-report.html
```

when global reporting is enabled.

---

# 39. Git Ignore

Recommended:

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

---

# 40. Final Principle

The QA Agent framework separates **QA intelligence** from **automation implementation**.

```text
Manual Test Case Agent
        |
        v
Automation Test Case Agent
        |
        v
Existing Automation Framework
        |
        v
Execution Agent
        |
        v
Standardized Evidence + Reporting
```

The automation project remains responsible for:

* Application interaction
* Page Objects
* Fixtures
* Utilities
* Test implementation
* Driver implementation

The QA Agent framework is responsible for:

* Test-case generation
* Automation orchestration
* Technology selection
* Test execution
* Evidence capture
* Reporting
* Execution summarization

This allows the same QA Agent framework to be reused across multiple automation projects and technologies without requiring the user to provide detailed execution instructions every time.
