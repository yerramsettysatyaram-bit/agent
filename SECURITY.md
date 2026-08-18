# Security

- Root `.env` is the only runtime credential source.
- `.env.example` contains placeholders only and is never loaded.
- `.env` is gitignored.
- Secrets are not placed in agent markdown, YAML, test source, or reports.
- MCP errors expose missing variable names but do not request or print secret values.
- GitHub helper never logs the GitHub token.
- Review generated changes before committing.
