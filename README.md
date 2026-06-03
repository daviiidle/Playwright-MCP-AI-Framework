# Playwright-MCP-AI-Framework

AI-assisted browser automation framework built around Microsoft's official Playwright MCP server.

The key principle is separation of concerns:

- AI/MCP helps discover, author, and debug browser journeys.
- CI runs committed Playwright tests without depending on live AI calls.

## Stack

- TypeScript
- Playwright
- `@playwright/mcp`
- GitHub Actions
- Local deterministic demo app
- HTML, JSON, screenshot, video, and trace artifacts

## Repository Layout

```text
.
├── .github/workflows/playwright-mcp-ai.yml
├── .vscode/mcp.json
├── config/playwright-mcp.config.json
├── docs/architecture.md
├── mcp/playwright.mcp.json
├── src/demo-app/server.ts
├── tests/e2e/demo-journey.spec.ts
└── tests/fixtures/agent-prompts.md
```

## Local Setup

```bash
npm install
npx playwright install chromium
npm test
```

If your local Linux distribution is newer than Playwright's browser installer support, point tests at a system Chromium:

```bash
PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH=/snap/bin/chromium npm test
```

## Run The MCP Server

```bash
npm run mcp:playwright
```

Use `mcp/playwright.mcp.json` or `.vscode/mcp.json` with an MCP-capable agent.

## CI

The GitHub Actions workflow runs on:

- push to `main`
- pull requests to `main`
- manual `workflow_dispatch`
- daily schedule: `0 21 * * *`

CI runs deterministic Playwright tests against the local demo app. It does not require an AI API key.

## Why CI Does Not Use Live AI

Live AI calls introduce cost, latency, token limits, model drift, and non-deterministic decisions. This framework uses AI to create and maintain tests, then relies on committed Playwright specs for reliable daily CI.

## Suggested Repo Name

`Playwright-MCP-AI-Framework`
