import "dotenv/config";
import { Octokit } from "@octokit/rest";

const required = ["GITHUB_TOKEN","GITHUB_OWNER","GITHUB_REPOSITORY","GITHUB_BASE_BRANCH"] as const;
const missing = required.filter(k => !process.env[k]);
if (missing.length) throw new Error(missing.join("\n"));

const token = process.env.GITHUB_TOKEN!;
const owner = process.env.GITHUB_OWNER!;
const repo = process.env.GITHUB_REPOSITORY!;
const base = process.env.GITHUB_BASE_BRANCH!;

export function githubClient() {
  return new Octokit({ auth: token });
}

export async function createPullRequest(head: string, title: string, body: string) {
  if (head === base) throw new Error("Refusing to create a working branch equal to the base branch.");
  const octokit = githubClient();
  const result = await octokit.rest.pulls.create({ owner, repo, head, base, title, body });
  return result.data.html_url;
}

// Token is intentionally never logged or returned.
