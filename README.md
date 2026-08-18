# QA AI Agent Framework POC

Configuration-driven QA framework for Jira/Confluence requirement retrieval, manual test-case generation, human approval, automation generation, execution, reporting, and defect analysis.

## 1. Workflow

```text
Jira / Confluence
      ↓
QA Test Case Generator
      ↓
tests/manual/
      ↓
Human Review / Approval
      ↓
QA Test Automation Generator
      ↓
config/technologies.yaml
      ↓
Playwright + TypeScript / Selenium + Java / other configured technology
      ↓
Page Object Model
      ├── pages/
      ├── objects/
      ├── actions/
      ├── test-data/
      ├── fixtures/
      └── utils/
      ↓
Tests
      ↓
Reports
```

## 2. Agent-to-Command Mapping

| Agent | Purpose | Command |
|---|---|---|
| `qa-test-case-generator.agent.md` | Jira/Confluence → manual test cases | `npm run qa:testcases -- PLAT-2` |
| `qa-test-automation-generator.agent.md` | Approved manual tests → automation | `npm run qa:automation -- PLAT-2` |
| `qa-test-execution.agent.md` | Execute automation | `npm run qa:test -- PLAT-2` |
| `qa-defect-analyzer.agent.md` | Analyze failures | `npm run qa:analyze -- PLAT-2` |
| `qa-github-agent.agent.md` | GitHub workflow | `npm run qa:github -- ...` |

These commands must exist in `package.json` before they can be used. Check with:

```powershell
npm run
```

Agents are an AI interface; npm scripts provide a repeatable command-line interface.

## 3. Recommended Project Structure

```text
1gptAIAgent/
├── .github/
│   └── agents/
│       ├── qa-defect-analyzer.agent.md
│       ├── qa-github-agent.agent.md
│       ├── qa-test-automation-generator.agent.md
│       ├── qa-test-case-generator.agent.md
│       └── qa-test-execution.agent.md
├── .vscode/
│   └── mcp.json
├── config/
│   ├── environments.yaml
│   ├── framework.yaml
│   └── technologies.yaml
├── docs/
├── mcp-server/
├── scripts/
├── tests/
│   ├── manual/
│   └── automation/
│       └── generated/
│           ├── playwright/
│           └── selenium/
├── reports/
├── tmp/
├── .env
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

## 4. Installation Prerequisites

Install:

- Visual Studio Code
- Git for Windows
- Node.js LTS
- Java JDK when Selenium + Java is used
- Maven when the Selenium Java project uses Maven
- Required browser(s)
- Required VS Code extensions

Use PowerShell, Windows Terminal, or Git Bash.

## 5. Visual Studio Code

Install VS Code, then open:

```text
C:gptAIAgent
```

From a terminal:

```powershell
cd C:gptAIAgent
code .
```

If `code` is unavailable, use:

```text
File → Open Folder → C:gptAIAgent
```

Recommended extensions:

- GitHub Pull Requests and Issues
- YAML
- ESLint, if configured
- Prettier, if configured
- Java Extension Pack when Selenium + Java is used
- Playwright extension when Playwright is active

Install only extensions required by the project.

## 6. Git

Verify:

```powershell
git --version
```

Configure identity:

```powershell
git config --global user.name "Your Name"
git config --global user.email "your-email@example.com"
```

Check:

```powershell
git config --global --list
```

## 7. GitHub

Sign into GitHub from VS Code using the Accounts menu.

Check the repository remote:

```powershell
git remote -v
```

For HTTPS Git authentication:

```powershell
git config --global credential.helper manager
```

Push:

```powershell
git push -u origin main
```

GitHub does not accept a normal account password for Git HTTPS operations. Use GitHub-supported authentication or Git Credential Manager.

Use a private repository for internal QA projects.

## 8. Node.js

Install a Node.js LTS version supported by the project.

Verify:

```powershell
node --version
npm --version
```

## 9. Install Project Dependencies

From the project root:

```powershell
cd C:gptAIAgent
npm install
```

For a clean installation using the lock file:

```powershell
npm ci
```

List available commands:

```powershell
npm run
```

## 10. TypeScript

Verify:

```powershell
npx tsc --version
```

Build:

```powershell
npm run build
```

## 11. tsx

If the project uses `tsx`:

```powershell
npx tsx --version
```

Run a TypeScript script:

```powershell
npx tsx scripts/diagnose-mcp.ts
```

Do not type a `.ts` path directly into PowerShell.

Use:

```powershell
npx tsx C:gptAIAgent\scripts\diagnose-mcp.ts
```

or an npm script that points to it.

## 12. Environment Variables

Runtime credentials come only from:

```text
C:gptAIAgent\.env
```

Typical variables:

```text
JIRA_BASE_URL=
JIRA_EMAIL=
JIRA_API_TOKEN=

CONFLUENCE_BASE_URL=
CONFLUENCE_EMAIL=
CONFLUENCE_API_TOKEN=
```

Never place secrets in source code, YAML, agent files, tests, reports, README, screenshots, commits, or chat.

`.env.example` is documentation only.

## 13. .gitignore

At minimum:

```gitignore
.env
.env.*
!.env.example

node_modules/
dist/
reports/
tmp/
```

Verify:

```powershell
git status
```

`.env` must not appear as a file to commit.

## 14. MCP Server

The project MCP server is normally under:

```text
mcp-server/
```

Build:

```powershell
npm run build
```

Check Node:

```powershell
where.exe node
```

If the compiled server exists:

```text
dist/mcp-server/server.js
```

it can be started with:

```powershell
node C:gptAIAgent\dist\mcp-server\server.js
```

A long-running server may produce little or no console output while waiting for requests.

Check:

```text
.vscode/mcp.json
```

if VS Code shows the MCP server as stopped.

Restart VS Code after MCP configuration changes when required.

## 15. MCP Diagnostics

If available:

```powershell
npm run diagnose:mcp
```

The diagnostic should confirm variable presence without printing secret values.

Example:

```text
Workspace root: C:gptAIAgent
Root .env exists: true
JIRA_BASE_URL: present
JIRA_EMAIL: present
JIRA_API_TOKEN: present
CONFLUENCE_BASE_URL: present
CONFLUENCE_EMAIL: present
CONFLUENCE_API_TOKEN: present
Secret values are never displayed.
```

## 16. Jira / Confluence Hard Stop

Jira is the authoritative requirement source.

The manual test-case generator must retrieve the actual Jira issue.

If Jira retrieval fails, do not generate test cases from chat history or guessed requirements.

Report that Jira integration is unavailable.

Confluence provides supporting business/domain/process context. If Confluence fails, report the failure rather than silently substituting chat context.

If Jira and Confluence conflict, Jira Acceptance Criteria take precedence, but report the conflict.

## 17. Manual Test Case Generation

Prompt:

```text
Generate manual test cases for PLAT-2.
```

The generator should retrieve:

- Summary
- Description
- Acceptance Criteria
- Relevant Jira information
- Relevant Confluence context

Acceptance Criteria are the primary expected-behavior source.

Applicable techniques include:

- Positive
- Negative
- Boundary Value Analysis
- Equivalence Partitioning
- Decision Table
- State Transition
- Use Case Testing
- Error Guessing
- Validation
- Business Rules
- Error Handling
- End-to-End
- Integration
- Authentication
- Authorization
- Data variations

Do not force a technique when the requirement does not support it.

Every Acceptance Criterion must be covered.

## 18. Manual Test Case Output

For PLAT-2:

```text
tests/manual/PLAT-2_Manual_Test_Cases.md
tests/manual/PLAT-2_Manual_Test_Cases.csv
tests/manual/PLAT-2_Manual_Test_Cases.xlsx
tests/manual/PLAT-2_Manual_Test_Cases.qtest
```

Each test case contains:

```text
Test Case ID
Jira ID
Acceptance Criterion ID
Scenario
Objective
Test Type
Test Design Technique
Priority
Preconditions
Test Data
Steps
Expected Result
Postconditions
Requirement Traceability
```

All four formats must use one normalized dataset and remain synchronized.

## 19. Excel

The `.xlsx` file is an Excel-compatible review/import format.

Install Microsoft Excel or Microsoft 365 if you need to open it.

The workbook should contain:

```text
Test Cases
```

as its primary sheet.

Review:

- Test Case ID
- Jira ID
- Acceptance Criterion ID
- Priority
- Steps
- Expected Results
- Requirement Traceability

Excel is a review format; Jira Acceptance Criteria remain the requirement source.

## 20. CSV

CSV is a tabular import/review format.

The generated file should contain one test case per row with consistent representation of steps and expected results.

## 21. qTest

The `.qtest` output should be structured and import-friendly.

Do not invent proprietary binary semantics.

Preserve the same normalized test-case fields so they can be mapped during qTest import.

## 22. Human Approval Gate

Manual test cases must be reviewed and approved before automation.

```text
Jira
  ↓
Manual Tests
  ↓
Human Approval
  ↓
Automation
```

Only approved manual test cases are eligible for automation.

## 23. Automation Technology Configuration

The active automation technology is controlled by:

```text
config/technologies.yaml
```

Example Playwright configuration:

```yaml
automation:
  active:
    - Playwright
    - TypeScript
  architecture:
    - Page Object Model
    - Fixtures
    - Reusable utilities
```

This means:

```text
Playwright + TypeScript
```

Example Selenium Java configuration:

```yaml
automation:
  active:
    - Selenium
    - Java
  architecture:
    - Page Object Model
    - Reusable utilities
```

This means:

```text
Selenium + Java
```

The automation agent must use the active configuration instead of hard-coding one framework.

`future_options` are not active technologies.

## 24. YAML Comments

YAML comments use `#`:

```yaml
automation:
  # Current automation technology
  active:
    - Selenium
    - Java

  # Architecture
  architecture:
    - Page Object Model
    - Reusable utilities
```

## 25. Playwright and Selenium Coexistence

Keep existing Playwright automation when testing Selenium.

Recommended:

```text
tests/automation/generated/
├── playwright/
│   ├── tests/
│   ├── pages/
│   ├── objects/
│   ├── actions/
│   ├── test-data/
│   ├── fixtures/
│   └── utils/
└── selenium/
    ├── tests/
    ├── pages/
    ├── objects/
    ├── actions/
    ├── test-data/
    ├── fixtures/
    └── utils/
```

This prevents one technology from overwriting another.

## 26. Page Object Model

Automation must use Page Object Model.

Separate:

```text
pages/
objects/
actions/
test-data/
fixtures/
utils/
tests/
```

### Pages

Represent application pages and page-level behavior.

Examples:

```text
LoginPage.java
ProductsPage.java
```

or the equivalent TypeScript files.

### Objects

Contain UI object definitions/selectors.

Examples:

```text
LoginObjects.java
ProductsObjects.java
```

### Actions

Contain reusable interactions/business actions.

Examples:

```text
LoginActions.java
ProductsActions.java
```

### Test Data

Keep test data separate:

```text
test-data/
```

Credentials must not be hard-coded.

### Fixtures

Provide common setup/teardown.

### Utilities

Contain reusable framework utilities only when required.

### Tests

Contain test cases and traceability.

## 27. Short Automation Prompt

Use:

```text
Automate the approved test cases for PLAT-2.
```

The agent reads the architecture and technology from project configuration.

## 28. Physical File Creation

The generator must physically create files.

It must not report:

```text
Files created
```

unless the files actually exist.

Before reporting completion, verify the expected paths.

## 29. Selenium + Java Installation

When Selenium + Java is active:

```yaml
automation:
  active:
    - Selenium
    - Java
```

Install a supported Java JDK.

Verify:

```powershell
java -version
javac -version
```

If Maven is used:

```powershell
mvn -version
```

A Maven project normally contains:

```text
pom.xml
```

Use the project's dependency management rather than manually downloading Selenium JAR files.

## 30. Selenium Browser Setup

Install the browser required by the tests, such as Chrome, Edge, or Firefox.

Use a Selenium/WebDriver management approach compatible with the project's Selenium version.

Do not commit browser driver binaries unless the project explicitly requires them.

## 31. Playwright Installation

When Playwright + TypeScript is active:

```powershell
npx playwright --version
```

If browser binaries are required:

```powershell
npx playwright install
```

Use the versions already defined in `package.json` and `package-lock.json`.

## 32. Automation Command

When implemented:

```powershell
npm run qa:automation -- PLAT-2
```

The command should:

1. Read `config/technologies.yaml`.
2. Determine the active technology/language.
3. Read approved manual tests.
4. Generate matching automation.
5. Use POM.
6. Separate pages, objects, actions, test data, fixtures, and utilities.
7. Preserve Jira/test-case traceability.
8. Physically create files.
9. Verify the files.
10. Report the actual paths.

## 33. Execution

Possible project command:

```powershell
npm run qa:test -- PLAT-2
```

For Playwright, the project may use:

```powershell
npx playwright test
```

For Selenium Java with Maven:

```powershell
mvn test
```

Use the command actually configured by the project.

## 34. Reports

Keep generated reports under:

```text
reports/
```

Never include credentials in reports.

## 35. Troubleshooting

### Missing npm script

If:

```text
npm error Missing script
```

run:

```powershell
npm run
```

Then inspect `package.json`.

### Missing TypeScript module

Check:

```powershell
Test-Path C:gptAIAgent\scripts\your-script.ts
```

Run TypeScript scripts using:

```powershell
npx tsx path	o\script.ts
```

### MCP stopped

Check:

```powershell
where.exe node
npm run build
```

Then verify:

```text
dist/mcp-server/server.js
.vscode/mcp.json
```

### GitHub push authentication

Check:

```powershell
git remote -v
git status
```

Configure:

```powershell
git config --global credential.helper manager
```

Then:

```powershell
git push -u origin main
```

## 36. Git Workflow

```powershell
git status
git add .
git commit -m "Update QA automation framework"
git push
```

Never commit `.env`.

## 37. Daily Workflow

```powershell
cd C:gptAIAgent
npm install
npm run build
npm run diagnose:mcp
```

Generate manual tests:

```powershell
npm run qa:testcases -- PLAT-2
```

Review and approve.

Select technology in:

```text
config/technologies.yaml
```

Generate automation:

```powershell
npm run qa:automation -- PLAT-2
```

Execute:

```powershell
npm run qa:test -- PLAT-2
```

Analyze:

```powershell
npm run qa:analyze -- PLAT-2
```

Review:

```text
reports/
```

Commit:

```powershell
git add .
git commit -m "Update QA framework"
git push
```

## 38. End-to-End Checklist

```text
[ ] VS Code installed
[ ] Git installed
[ ] Node.js installed
[ ] Required VS Code extensions installed
[ ] Java installed if Selenium + Java is used
[ ] Maven installed if required
[ ] Browser installed
[ ] Project opened
[ ] npm install/npm ci completed
[ ] .env configured
[ ] .env ignored
[ ] MCP configured
[ ] MCP running
[ ] npm run build passes
[ ] Jira retrieval works
[ ] Confluence retrieval works
[ ] Manual test cases generated
[ ] Excel file opens
[ ] Human approval completed
[ ] technologies.yaml configured
[ ] Automation generated
[ ] Automation files physically verified
[ ] Tests executed
[ ] Reports reviewed
[ ] Git status reviewed
[ ] Secrets excluded
[ ] GitHub push completed
```

## 39. Architecture Summary

```text
Jira + Confluence
        ↓
Manual Test Generator
        ↓
Normalized Test Dataset
        ↓
MD / CSV / XLSX / qTest
        ↓
Human Approval
        ↓
Automation Generator
        ↓
config/technologies.yaml
        ↓
Playwright + TypeScript
        OR
Selenium + Java
        OR
another configured technology
        ↓
POM
├── Pages
├── Objects
├── Actions
├── Test Data
├── Fixtures
├── Utilities
└── Tests
        ↓
Execution
        ↓
Reports
```

The goal is one approved requirement/test dataset that can drive multiple automation technologies without rewriting the QA process.
