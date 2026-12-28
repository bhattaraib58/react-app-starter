const examples = {
  '/health': { data: { status: 'ok' } },
  '/ready': { data: { status: 'ready' } },
  '/test': { data: [], meta: { source: 'Test' } }
};

export const endpoints = Object.keys(examples);
export const apiBase = import.meta.env.VITE_API_BASE_URL?.trim().replace(/\/+$/, '');

/**
 * Fetch a playground response, preserving the status even for HTTP errors.
 *
 * @param {keyof typeof examples} endpoint
 * @param {string} [base] API base URL. An empty string selects local examples.
 * @returns {Promise<{status: number, body: unknown}>}
 */
export async function request(endpoint, base = apiBase) {
  if (!base) return { status: 200, body: examples[endpoint] };
  const response = await fetch(base + endpoint, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(10000),
    cache: 'no-store'
  });
  const text = await response.text();
  try {
    return { status: response.status, body: JSON.parse(text) };
  } catch {
    throw new Error(`HTTP ${response.status} returned invalid JSON. Check the API URL.`);
  }
}
