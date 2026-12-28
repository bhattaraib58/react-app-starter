import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import App from '../src/App';

it('runs mock requests offline and clears stale results on endpoint change', async () => {
  const user = userEvent.setup();
  const fetch = vi.fn();
  vi.stubGlobal('fetch', fetch);
  render(<App />);
  const run = screen.getByRole('button', { name: 'Run' });
  await user.click(run);
  expect(await screen.findByText(/"ok"/)).toBeVisible();
  await user.selectOptions(screen.getByRole('combobox'), '/ready');
  expect(screen.queryByText(/"ok"/)).toBeNull();
  await user.click(run);
  expect(await screen.findByText(/"ready"/)).toBeVisible();
  expect(fetch).not.toHaveBeenCalled();
});

it('copies the selected command', async () => {
  const user = userEvent.setup();
  render(<App />);
  await user.click(screen.getByRole('button', { name: 'Copy npm test' }));
  expect(await navigator.clipboard.readText()).toBe('npm test');
  expect(screen.getByText('Copied!')).toBeVisible();
});

it('remembers the theme after remount', async () => {
  const user = userEvent.setup();
  const { unmount } = render(<App />);
  await user.click(screen.getByRole('button', { name: 'Toggle dark mode' }));
  unmount();
  render(<App />);
  expect(screen.getByRole('button', { name: 'Toggle dark mode', pressed: true })).toBeVisible();
});
