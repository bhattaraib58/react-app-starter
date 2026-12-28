import { Braces, ChevronDown, Expand, Play } from 'lucide-react';
import { useForm, useWatch } from 'react-hook-form';
import { Link, useSearchParams } from 'react-router';

import appConfig from 'appConfig';
import ROUTES from 'constants/routes';
import endpoints from 'constants/endpoints';
import { usePlayground } from 'hooks/usePlayground';
import { validateTimeout } from 'validators/playground';

import styles from 'components/common/Playground/Playground.module.css';

const paths = Object.values(endpoints);

/**
 * Display the active request's progress, failure or formatted JSON response.
 *
 * @param {object} props - Current query state.
 * @param {{ status: number, data: unknown }} [props.data] - Last successful response for the endpoint.
 * @param {object|null} props.error - Request failure or null when the query has no error.
 * @param {boolean} props.isFetching - Whether a request is in progress.
 * @returns {React.JSX.Element} A live region with the HTTP status and response details.
 */
function ResponsePanel({ data: response, error, isFetching }) {
  const status = error ? error.status : response?.status;
  let output = 'Run a request to see the response.';

  if (isFetching) {
    output = 'Sending request…';
  } else if (error?.originalResponse?.code === 'ECONNABORTED') {
    output = 'Request timed out. Try again.';
  } else if (error) {
    output = error.errors?.message || error.message || 'Request failed.';
  } else if (response) {
    output = JSON.stringify(response.data, null, 2);
  }

  return (
    <div className={styles.output} aria-live="polite">
      <div>
        Response
        {!isFetching && status && <b className={error ? styles.failed : ''}>{status === 200 ? '200 OK' : status}</b>}
      </div>
      <pre className={error ? styles.failed : ''}>{output}</pre>
    </div>
  );
}

/**
 * Run a GET request against a selected endpoint when the form is submitted.
 *
 * @param {object} props - Playground display options.
 * @param {boolean} [props.expanded=false] - Show the timeout field instead of the expand link.
 * @returns {React.JSX.Element} The request form and the response for the selected endpoint.
 */
export default function Playground({ expanded = false }) {
  const [params] = useSearchParams();
  const initialPath = params.get('endpoint');

  const {
    register,
    control,
    handleSubmit,
    formState: { errors }
  } = useForm({
    defaultValues: { endpoint: paths.includes(initialPath) ? initialPath : endpoints.health, timeout: 10 }
  });

  const endpoint = useWatch({ control, name: 'endpoint' });
  const seconds = useWatch({ control, name: 'timeout' });
  const query = usePlayground(endpoint, seconds);

  return (
    <section className={styles.playground}>
      <div className="heading">
        <Braces />
        {expanded ? <h1>API playground</h1> : <h2>API playground</h2>}
        <span className={styles.mode}>{appConfig.baseApiURI ? 'Live API' : 'Mock API'}</span>
        {!expanded && (
          <Link to={`${ROUTES.PLAYGROUND}?endpoint=${endpoint}`} aria-label="Expand API playground">
            <Expand size={17} />
          </Link>
        )}
      </div>
      <form noValidate onSubmit={handleSubmit(() => query.refetch())}>
        <fieldset disabled={query.isFetching}>
          {expanded && (
            <label className={styles.timeout}>
              Timeout (seconds)
              <input
                type="number"
                aria-invalid={Boolean(errors.timeout)}
                aria-describedby={errors.timeout ? 'timeout-error' : undefined}
                {...register('timeout', {
                  valueAsNumber: true,
                  validate: validateTimeout
                })}
              />
            </label>
          )}
          {errors.timeout && (
            <p role="alert" className={styles.error} id="timeout-error">
              {errors.timeout.message}
            </p>
          )}
          <div className={styles.controls}>
            <label>
              <strong>GET</strong>
              <select aria-label="Endpoint" {...register('endpoint')}>
                {paths.map((path) => (
                  <option key={path}>{path}</option>
                ))}
              </select>
              <ChevronDown size={16} />
            </label>
            <button className={styles.run}>
              <Play size={14} fill="currentColor" />
              {query.isFetching ? 'Running…' : 'Run'}
            </button>
          </div>
        </fieldset>
      </form>
      <ResponsePanel data={query.data} error={query.error} isFetching={query.isFetching} />
    </section>
  );
}
