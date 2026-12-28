import { expect, it, vi } from 'vitest';
import { request } from '../src/features/api/client';

it('preserves an API prefix and displays JSON from non-success responses', async () => {
  const body = { data: { status: 'shutting_down' } };
  const fetch = vi.fn().mockResolvedValue(Response.json(body, { status: 503 }));
  vi.stubGlobal('fetch', fetch);
  expect(await request('/ready', '/api')).toEqual({ status: 503, body });
  expect(fetch).toHaveBeenCalledWith('/api/ready', expect.objectContaining({ cache: 'no-store' }));
});

it('explains invalid responses', async () => {
  vi.stubGlobal('fetch', async () => new Response('<html>'));
  await expect(request('/health', '/api')).rejects.toThrow(/invalid JSON/);
});
