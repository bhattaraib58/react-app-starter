import { useQuery } from '@tanstack/react-query';

import { fetchEndpoint } from 'services/playground';

/**
 * Cache responses by endpoint and defer requests until the caller invokes refetch.
 *
 * @param {string} endpoint - API path selected in the playground.
 * @param {number} timeoutSeconds - Maximum duration of a live request in seconds.
 * @returns {import('@tanstack/react-query').UseQueryResult<{ status: number, data: unknown }>} Query state and controls for the selected endpoint.
 */
export function usePlayground(endpoint, timeoutSeconds) {
  return useQuery({
    queryKey: ['playground', endpoint],
    queryFn: ({ signal }) => fetchEndpoint(endpoint, { signal, timeout: timeoutSeconds * 1000 }),
    enabled: false,
    retry: false
  });
}
