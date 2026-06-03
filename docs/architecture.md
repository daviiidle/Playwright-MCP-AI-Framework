# Architecture

This framework separates AI-assisted browser exploration from CI execution.

## AI-Assisted Layer

The framework uses Microsoft's official Playwright MCP server through `@playwright/mcp`. An MCP-capable agent can connect to the server, inspect accessibility snapshots, interact with the browser, and help author Playwright tests.

The framework stores reusable MCP configuration in:

- `mcp/playwright.mcp.json`
- `.vscode/mcp.json`
- `config/playwright-mcp.config.json`

## Automation Layer

Committed Playwright TypeScript tests live in `tests/e2e`. These tests are the reliable contract for CI. They should use role, label, text, and test-id locators before CSS selectors.

## Demo Application

`src/demo-app/server.ts` provides a small local application and health endpoint. CI uses this app to avoid flaky dependency on public websites.

## CI Layer

GitHub Actions runs on push, pull request, manual dispatch, and a daily schedule. CI does not call an LLM. It typechecks the framework, installs Chromium, runs Playwright tests, and uploads reports.

## Recommended Workflow

1. Start the demo or target application.
2. Connect an MCP-capable AI client to the Playwright MCP server.
3. Let the AI explore or draft a scenario.
4. Commit the generated Playwright spec after reviewing selectors and assertions.
5. Let CI run the deterministic committed tests.
