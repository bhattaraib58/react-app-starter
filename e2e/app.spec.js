import { expect, test } from '@playwright/test';

test('renders the starter home page and toggles the theme', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'React Starter.' })).toBeVisible();

  const themeButton = page.getByRole('button', { name: 'Toggle dark mode' });
  await themeButton.click();
  await expect(themeButton).toHaveAttribute('aria-pressed', 'true');
});

test('offers a way home from unknown routes', async ({ page }) => {
  await page.goto('/not-a-page');
  await expect(page.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  await page.getByRole('link', { name: 'Back to home' }).click();
  await expect(page.getByRole('heading', { name: 'React Starter.' })).toBeVisible();
});
