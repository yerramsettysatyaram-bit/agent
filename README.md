# QA AI Agent Framework POC

A VS Code GitHub Copilot custom-agent framework for:

Jira requirement -> Confluence context -> QA Test Case Generator -> Human approval -> QA Test Automation Generator -> Playwright/TypeScript -> Execution -> Defect Analysis -> GitHub branch/commit/push/PR.

## Runtime credential policy

**The workspace-root `.env` is the ONLY runtime credential source.**

The project uses `import "dotenv/config";` in runtime TypeScript entry points. `.env.example` is a placeholders-only template and is NEVER loaded at runtime.

Do not copy `.env.example`, paste credentials into chat, or place secrets in agents/YAML/source. `.env` is excluded by `.gitignore`.

If `.env` is missing, the MCP server reports:

`Missing workspace root .env file.`

If a required variable is missing, only its variable name is reported.

## Setup

1. Open the root folder in VS Code.
2. Ensure the workspace-root `.env` exists with the required variables.
3. Do not copy `.env.example`.
4. Run `npm install`.
5. Run `npx playwright install`.
6. Reload VS Code.
7. Verify the five agents appear in the Copilot Agent dropdown.
8. Verify the MCP server is available.
9. Select **QA Test Case Generator**.
10. Enter:
   `Generate manual test cases for PLAT-2.`

The Jira agent retrieves PLAT-2 through the configured MCP tools; it does not ask you to paste the story when Jira integration is available.

## Agents

- QA Test Case Generator
- QA Test Automation Generator
- QA Test Execution
- QA Defect Analyzer
- QA GitHub Agent

## MCP

`.vscode/mcp.json` launches the local MCP server with Node/TypeScript. The server loads only the root `.env` and exposes:
- `jira_get_issue`
- `confluence_search`
- `confluence_get_page`

The Jira/Confluence integration is implemented in `mcp-server/server.ts`.

## Typical workflow

1. `Generate manual test cases for PLAT-2.`
2. Review and approve the generated cases under `tests/manual/`.
3. `Automate the approved test cases for PLAT-2.`
4. `Execute the PLAT-2 automation tests.`
5. `Analyze the failed PLAT-2 tests.`
6. `Create a branch, commit the approved PLAT-2 automation changes, push them, and create a PR to main.`

## Playwright

Run all tests:

`npm test`

Run headed:

`npm run test:headed`

Open the HTML report:

`npm run report`

The Playwright configuration uses `BASE_URL` from `.env` and generates HTML results.

## GitHub helper

The included `scripts/github-agent.ts` uses the GitHub REST API and `.env` values. It never prints the token. It is intentionally conservative: it refuses to use the configured base branch as the working branch and requires the requested changes to be reviewed before the PR workflow.

## Validation

Run:

`npm run validate`

This checks the required agents, configuration files, env policy, directories, and MCP configuration.


## Manual test case formats

A Jira request such as `Generate manual test cases for PLAT-2.` produces:

- `tests/manual/PLAT-2_Manual_Test_Cases.md`
- `tests/manual/PLAT-2_Manual_Test_Cases.csv`
- `tests/manual/PLAT-2_Manual_Test_Cases.xlsx`
- `tests/manual/PLAT-2_Manual_Test_Cases.qtest`

No manual test-case output is written to the workspace root.

## Jira/Confluence integration is mandatory for generation

The QA Test Case Generator must retrieve the Jira issue through MCP before generating test cases. It must not fall back to prior chat/session context, copied story text, or assumptions.

If Jira MCP is unavailable, generation must stop and report the integration problem rather than producing a test-case set.

Manual artifacts are physically saved under `tests/manual/` only:
- `<JIRA_ID>_Manual_Test_Cases.md`
- `<JIRA_ID>_Manual_Test_Cases.csv`
- `<JIRA_ID>_Manual_Test_Cases.xlsx`
- `<JIRA_ID>_Manual_Test_Cases.qtest`

Use `npm run validate:manual -- PLAT-2` to verify their location.


## Manual test-case exporter

The QA Test Case Generator uses the executable exporter:

`npm run export:manual -- <normalized-test-cases.json>`

The exporter physically writes and verifies MD, CSV, XLSX, and qTest files under `tests/manual/`. The agent must not claim completion until all four files exist.
