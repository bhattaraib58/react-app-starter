import { setTimeout as delay } from 'node:timers/promises';
import { test, expect } from '@playwright/test';

test('validates a request, reuses its result across routes and refreshes on demand', async ({ page }) => {
  let requests = 0;
  await page.route('**/api/ready', (route) => route.fulfill({ json: { status: 'ready', attempt: ++requests } }));
  await page.goto('/');
  await page.getByLabel('Endpoint').selectOption('/ready');
  await page.getByRole('link', { name: 'Expand API playground' }).click();
  await expect(page.getByLabel('Endpoint')).toHaveValue('/ready');
  const timeout = page.getByLabel('Timeout (seconds)');
  const run = page.getByRole('button', { name: 'Run', exact: true });
  await timeout.fill('61');
  await run.click();
  await expect(page.getByRole('alert')).toContainText('1 to 60');
  expect(requests).toBe(0);
  await timeout.fill('5');
  await run.click();
  await expect(page.locator('pre')).toContainText('"attempt": 1');
  await page.goBack();
  await page.getByLabel('Endpoint').selectOption('/ready');
  await expect(page.locator('pre')).toContainText('"attempt": 1');
  expect(requests).toBe(1);
  await run.click();
  await expect(page.locator('pre')).toContainText('"attempt": 2');
});

test('shows an HTTP error and recovers on retry', async ({ page }) => {
  await page.route('**/api/health', (route) => route.fulfill({ status: 503, json: { message: 'Unavailable' } }));
  await page.goto('/playground');
  const run = page.getByRole('button', { name: 'Run', exact: true });
  await run.click();
  await expect(page.getByText('503')).toBeVisible();
  await expect(page.locator('pre')).toContainText('Unavailable');
  await page.route('**/api/health', (route) => route.fulfill({ json: { status: 'ok' } }));
  await run.click();
  await expect(page.getByText('200 OK')).toBeVisible();
  await expect(page.locator('pre')).toContainText('"ok"');
});

test('falls back to health for unknown endpoints and respects the timeout', async ({ page }) => {
  await page.route('**/api/health', async (route) => {
    await delay(1800);
    await route.fulfill({ json: { status: 'ok' } });
  });
  await page.goto('/playground?endpoint=/other');
  await expect(page.getByLabel('Endpoint')).toHaveValue('/health');
  await page.getByLabel('Timeout (seconds)').fill('1');
  await page.getByRole('button', { name: 'Run', exact: true }).click();
  await expect(page.locator('pre')).toContainText('Request timed out');
});

test('offers a way home from unknown routes', async ({ page }) => {
  await page.goto('/not-a-page');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(page.getByRole('heading', { name: 'Quick commands' })).toBeVisible();
});
