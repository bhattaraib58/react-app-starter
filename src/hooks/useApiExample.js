import { useQuery } from '@tanstack/react-query';

import { fetchApiExample } from 'services/apiExample';

/**
 * Load and cache the configured API example.
 *
 * @param {string} endpoint - API path to request.
 * @returns {import('@tanstack/react-query').UseQueryResult<unknown>} Query state and refetch controls.
 */
export function useApiExample(endpoint) {
  return useQuery({
    queryKey: ['api-example', endpoint],
    queryFn: ({ signal }) => fetchApiExample(endpoint, signal),
    enabled: false,
    retry: false
  });
}
