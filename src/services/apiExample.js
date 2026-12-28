import { http } from 'utilities/httpUtil';

/**
 * Fetch the configured API example endpoint.
 *
 * @param {string} endpoint - API path relative to the configured base URL.
 * @param {AbortSignal} signal - Signal used to cancel an outdated query.
 * @returns {Promise<unknown>} The parsed JSON response body.
 */
export async function fetchApiExample(endpoint, signal) {
  const { data } = await http.get(endpoint, { signal });

  return data;
}
