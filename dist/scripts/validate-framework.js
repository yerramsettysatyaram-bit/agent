import fs from "node:fs";
import path from "node:path";
const root = process.cwd();
const requiredFiles = [
    ".github/agents/qa-test-case-generator.agent.md",
    ".github/agents/qa-test-automation-generator.agent.md",
    ".github/agents/qa-test-execution.agent.md",
    ".github/agents/qa-defect-analyzer.agent.md",
    ".github/agents/qa-github-agent.agent.md",
    ".env.example",
    ".gitignore",
    ".vscode/mcp.json",
    "mcp-server/server.ts",
    "config/framework.yaml",
    "config/technologies.yaml",
    "config/environments.yaml",
    "playwright.config.ts",
    "package.json",
    "tsconfig.json",
    "README.md",
    "docs/architecture.md",
    "docs/agent-workflow.md",
    "docs/technology-stack.md",
    "docs/usage.md",
    "docs/manual-test-case-formats.md",
    "scripts/export-manual-test-cases.ts"
];
for (const f of requiredFiles) {
    if (!fs.existsSync(path.join(root, f)))
        throw new Error(`Missing ${f}`);
}
for (const d of ["tests/manual", "tests/automation/generated", "reports"]) {
    if (!fs.existsSync(path.join(root, d)))
        throw new Error(`Missing ${d}`);
}
const agentDir = path.join(root, ".github/agents");
const agents = fs.readdirSync(agentDir).filter(x => x.endsWith(".agent.md"));
if (agents.length !== 5)
    throw new Error(`Expected 5 agents, found ${agents.length}`);
const agentText = fs.readFileSync(path.join(root, ".github/agents/qa-test-case-generator.agent.md"), "utf8");
const runtime = fs.readFileSync(path.join(root, "mcp-server/server.ts"), "utf8");
if (!runtime.includes('import "dotenv/config";'))
    throw new Error("MCP does not use dotenv/config");
const pw = fs.readFileSync(path.join(root, "playwright.config.ts"), "utf8");
if (!pw.includes('import "dotenv/config";'))
    throw new Error("Playwright does not use dotenv/config");
const gitignore = fs.readFileSync(path.join(root, ".gitignore"), "utf8");
if (!/^\.env$/m.test(gitignore))
    throw new Error(".env is not ignored");
if (!agentText.includes("Manual_Test_Cases.xlsx") || !agentText.includes("Manual_Test_Cases.qtest"))
    throw new Error("Manual output format contract missing");
console.log("Framework validation passed.");
