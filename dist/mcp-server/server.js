import "dotenv/config";
import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { CallToolRequestSchema, ListToolsRequestSchema } from "@modelcontextprotocol/sdk/types.js";
const required = [
    "JIRA_BASE_URL", "JIRA_EMAIL", "JIRA_API_TOKEN",
    "CONFLUENCE_BASE_URL", "CONFLUENCE_EMAIL", "CONFLUENCE_API_TOKEN"
];
function envOrError() {
    // VS Code launches this server with cwd set to the opened workspace root.
    // dotenv/config therefore loads only the workspace-root .env.
    const missing = required.filter(k => !process.env[k]);
    if (missing.length) {
        throw new Error(missing.join("\n"));
    }
    return Object.fromEntries(required.map(k => [k, process.env[k]]));
}
function authHeader(email, token) {
    return "Basic " + Buffer.from(`${email}:${token}`).toString("base64");
}
async function apiGet(url, email, token) {
    const response = await fetch(url, {
        headers: {
            Authorization: authHeader(email, token),
            Accept: "application/json"
        }
    });
    if (!response.ok) {
        const body = await response.text();
        throw new Error(`HTTP ${response.status}: ${body.slice(0, 500)}`);
    }
    return response.json();
}
function issueToText(issue) {
    const f = issue.fields ?? {};
    const ac = f.issuetype?.name ? "" : "";
    return {
        id: issue.key,
        summary: f.summary ?? "",
        description: f.description ?? "",
        acceptanceCriteria: f.customfield_10016 ?? f.customfield_10015 ?? f.description ?? "",
        issueType: f.issuetype?.name ?? "",
        status: f.status?.name ?? "",
        priority: f.priority?.name ?? "",
        labels: f.labels ?? [],
        comments: undefined
    };
}
const server = new Server({ name: "qa-jira-confluence", version: "1.0.0" }, { capabilities: { tools: {} } });
server.setRequestHandler(ListToolsRequestSchema, async () => ({
    tools: [
        {
            name: "jira_get_issue",
            description: "Retrieve a Jira issue using the workspace-root .env credentials.",
            inputSchema: { type: "object", properties: { issueKey: { type: "string" } }, required: ["issueKey"] }
        },
        {
            name: "confluence_search",
            description: "Search Confluence using the workspace-root .env credentials.",
            inputSchema: { type: "object", properties: { query: { type: "string" } }, required: ["query"] }
        },
        {
            name: "confluence_get_page",
            description: "Retrieve a Confluence page using the workspace-root .env credentials.",
            inputSchema: { type: "object", properties: { pageId: { type: "string" } }, required: ["pageId"] }
        }
    ]
}));
server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const cfg = envOrError();
    try {
        if (request.params.name === "jira_get_issue") {
            const issueKey = String(request.params.arguments?.issueKey ?? "").trim();
            if (!issueKey)
                throw new Error("issueKey");
            const url = `${cfg.JIRA_BASE_URL.replace(/\/$/, "")}/rest/api/3/issue/${encodeURIComponent(issueKey)}?fields=summary,description,issuetype,status,priority,labels,comment`;
            const data = await apiGet(url, cfg.JIRA_EMAIL, cfg.JIRA_API_TOKEN);
            const result = issueToText(data);
            // Comments are intentionally not returned as acceptance criteria.
            return { content: [{ type: "text", text: JSON.stringify(result, null, 2) }] };
        }
        if (request.params.name === "confluence_search") {
            const query = String(request.params.arguments?.query ?? "").trim();
            if (!query)
                throw new Error("query");
            const base = cfg.CONFLUENCE_BASE_URL.replace(/\/$/, "");
            const url = `${base}/rest/api/content/search?cql=${encodeURIComponent(`text ~ "${query.replace(/"/g, '\\"')}"`)}&limit=10&expand=space,version`;
            const data = await apiGet(url, cfg.CONFLUENCE_EMAIL, cfg.CONFLUENCE_API_TOKEN);
            return { content: [{ type: "text", text: JSON.stringify(data.results ?? [], null, 2) }] };
        }
        if (request.params.name === "confluence_get_page") {
            const pageId = String(request.params.arguments?.pageId ?? "").trim();
            if (!pageId)
                throw new Error("pageId");
            const base = cfg.CONFLUENCE_BASE_URL.replace(/\/$/, "");
            const url = `${base}/rest/api/content/${encodeURIComponent(pageId)}?expand=body.storage,space,version`;
            const data = await apiGet(url, cfg.CONFLUENCE_EMAIL, cfg.CONFLUENCE_API_TOKEN);
            return { content: [{ type: "text", text: JSON.stringify(data, null, 2) }] };
        }
        throw new Error("Unknown tool");
    }
    catch (err) {
        // Never echo secret values; variable names only for missing configuration.
        const message = String(err?.message ?? err);
        return { isError: true, content: [{ type: "text", text: message }] };
    }
});
await server.connect(new StdioServerTransport());
