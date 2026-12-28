import appConfig from 'appConfig';
import responses from 'mocks/playground';
import { http } from 'utilities/httpUtil';

/**
 * Request an endpoint or return its local example when no API base URL is configured.
 *
 * @param {string} endpoint - Playground path relative to the configured API base URL.
 * @param {object} options - Options for a live request.
 * @param {AbortSignal} options.signal - Signal used by TanStack Query to cancel the request.
 * @param {number} options.timeout - Maximum request duration in milliseconds.
 * @returns {Promise<{ status: number, data: unknown }>} The HTTP status and response body.
 * @throws {object} The normalized HTTP failure if the live request fails.
 */
export async function fetchEndpoint(endpoint, { signal, timeout }) {
  if (!appConfig.baseApiURI) {
    return { status: 200, data: responses[endpoint] };
  }

  const { status, data } = await http.get(endpoint, { signal, timeout });

  return { status, data };
}
