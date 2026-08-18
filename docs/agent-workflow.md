# Agent Workflow

## 1. Manual generation
Prompt: `Generate manual test cases for PLAT-2.`

The agent calls `jira_get_issue`, then searches Confluence. Jira acceptance criteria are authoritative. Jira comments are not acceptance criteria unless explicitly approved by the user.

## 2. Human approval
A human reviews `tests/manual/` before automation.

## 3. Automation
Prompt: `Automate the approved test cases for PLAT-2.`

Only Playwright + TypeScript is generated, using POM, fixtures and utilities.

## 4. Execution
Prompt: `Execute the PLAT-2 automation tests.`

Execution generates screenshots/traces for failures and an HTML report.

## 5. Defect analysis
Prompt: `Analyze the failed PLAT-2 tests.`

The analyzer correlates requirements with execution evidence and avoids unsupported root-cause claims.

## 6. GitHub
Prompt: `Create a branch, commit the approved PLAT-2 automation changes, push them, and create a PR to main.`

The agent uses `.env` GitHub settings and opens a PR instead of directly pushing to main.
