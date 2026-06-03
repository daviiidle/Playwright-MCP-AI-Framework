import { expect, test } from '@playwright/test';

test.describe('Playwright MCP AI demo journey', () => {
  test('generates a deterministic automation summary', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByRole('heading', { name: 'Playwright MCP AI Framework' })).toBeVisible();
    await expect(page.getByText('Waiting for automation input.')).toBeVisible();

    await page.getByLabel('Tester name').fill('David');
    await page.getByLabel('Automation focus').selectOption('AI-assisted authoring');
    await page.getByRole('button', { name: 'Generate summary' }).click();

    await expect(page.getByRole('status')).toHaveText(
      'David generated a Playwright MCP scenario for AI-assisted authoring.'
    );
  });

  test('exposes a stable health endpoint for CI', async ({ request }) => {
    const response = await request.get('/health');

    await expect(response).toBeOK();
    expect(await response.json()).toEqual({ status: 'ok' });
  });
});
