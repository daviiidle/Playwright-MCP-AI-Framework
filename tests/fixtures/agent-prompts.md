# Agent Prompts

Use these prompts with an MCP-capable assistant connected to the official Playwright MCP server.

## Discover A Journey

Navigate to the demo app, inspect the page through accessibility snapshots, complete the form as David, choose AI-assisted authoring, submit it, and describe the selectors that would make a stable Playwright test.

## Generate A Test

Convert the discovered journey into a Playwright TypeScript test using role and label locators. Keep the test deterministic and avoid visual-only selectors.

## Debug A Failure

Open the latest Playwright trace or screenshot, compare the expected journey against the current page state, and suggest the smallest test or application fix.
