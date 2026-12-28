import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, expect, it } from 'vitest';

import App from 'App';

beforeEach(() => window.history.pushState({}, '', '/'));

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

it('remembers the theme after remount', async () => {
  const user = userEvent.setup();
  const { unmount } = render(<App />);
  await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }));
  unmount();
  render(<App />);
  expect(screen.getByRole('button', { name: 'Toggle dark mode', pressed: true })).toBeVisible();
});
