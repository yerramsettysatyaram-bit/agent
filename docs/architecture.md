# Architecture

## Flow

Jira story
-> Jira MCP retrieval
-> Confluence supporting context
-> QA Test Case Generator
-> human approval
-> QA Test Automation Generator
-> Playwright TypeScript
-> execution/reporting
-> defect analysis
-> GitHub branch/commit/push/PR

## Security boundary

The root `.env` is loaded by runtime code with `dotenv/config`. `.env.example` is never imported, parsed, or used as a fallback.

Secrets never enter agent markdown, YAML, generated tests, reports, or Git history.
