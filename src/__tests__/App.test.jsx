import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import App from 'App';
import queryClient from 'utilities/queryClient';
import { http } from 'utilities/httpUtil';

beforeEach(() => {
  localStorage.clear();
  window.history.pushState({}, '', '/');
});

afterEach(() => {
  queryClient.clear();
  vi.restoreAllMocks();
});

it('renders the starter home page', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: 'React Starter.' })).toBeVisible();
  expect(screen.getByText('Home.js')).toBeVisible();
});

it('shows a home link for unknown routes', () => {
  window.history.pushState({}, '', '/not-a-page');
  render(<App />);
  expect(screen.getByRole('heading', { name: 'Page not found' })).toBeVisible();
  expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/');
});

it('shows loading and renders a successful API response', async () => {
  let resolveRequest;
  vi.spyOn(http, 'get').mockImplementation(
    () =>
      new Promise((resolve) => {
        resolveRequest = resolve;
      })
  );

  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Fetch example' }));
  expect(screen.getByText('Loading response…')).toBeVisible();

  resolveRequest({ data: { status: 'ok' } });

  expect(await screen.findByText(/"status": "ok"/)).toBeVisible();
  expect(http.get).toHaveBeenCalledWith('/health', expect.objectContaining({ signal: expect.any(AbortSignal) }));
});

it('shows API errors', async () => {
  vi.spyOn(http, 'get').mockRejectedValue({ errors: { message: 'API unavailable' } });

  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Fetch example' }));

  expect(await screen.findByText('API unavailable')).toBeVisible();
});

it('remembers the theme after remount', async () => {
  const user = userEvent.setup();
  const { unmount } = render(<App />);
  await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }));
  unmount();
  render(<App />);
  expect(screen.getByRole('button', { name: 'Toggle dark mode', pressed: true })).toBeVisible();
});
