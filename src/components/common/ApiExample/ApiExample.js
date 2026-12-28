import endpoints from 'constants/endpoints';
import { useApiExample } from 'hooks/useApiExample';

import styles from 'components/common/ApiExample/ApiExample.module.css';

/**
 * Demonstrate an Axios request and query caching with the configured API.
 *
 * @returns {React.JSX.Element} A health request button and its response.
 */
export default function ApiExample() {
  const query = useApiExample(endpoints.health);
  let output = 'Request the health endpoint to see its response.';

  if (query.isFetching) {
    output = 'Loading response…';
  } else if (query.error) {
    output = query.error.errors?.message || query.error.message || 'Request failed.';
  } else if (query.data) {
    output = JSON.stringify(query.data, null, 2);
  }

  return (
    <section className={styles.example}>
      <div className={styles.heading}>
        <h2>API example</h2>
      </div>
      <p className={styles.description}>GET {endpoints.health} with Axios and TanStack Query.</p>
      <button className={styles.submit} disabled={query.isFetching} onClick={() => query.refetch()}>
        {query.isFetching ? 'Loading…' : 'Fetch example'}
      </button>
      <pre className={styles.output} aria-live="polite">
        {output}
      </pre>
    </section>
  );
}
