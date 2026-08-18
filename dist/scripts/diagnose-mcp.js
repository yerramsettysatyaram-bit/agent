import fs from "node:fs";
import path from "node:path";
const root = path.resolve(process.env.MCP_WORKSPACE_ROOT ||
    process.env.INIT_CWD ||
    process.cwd());
const envFile = path.join(root, ".env");
console.log(`Workspace root: ${root}`);
console.log(`Root .env exists: ${fs.existsSync(envFile)}`);
const required = [
    "JIRA_BASE_URL",
    "JIRA_EMAIL",
    "JIRA_API_TOKEN",
    "CONFLUENCE_BASE_URL",
    "CONFLUENCE_EMAIL",
    "CONFLUENCE_API_TOKEN"
];
if (fs.existsSync(envFile)) {
    const content = fs.readFileSync(envFile, "utf8");
    for (const name of required) {
        const present = new RegExp(`^\\s*${name}\\s*=`, "m").test(content);
        console.log(`${name}: ${present ? "present" : "missing"}`);
    }
}
else {
    console.log("Missing workspace root .env file.");
}
console.log("Secret values are never displayed.");
