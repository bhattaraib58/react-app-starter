import { useState } from 'react';
import { Braces, ChevronDown, Play } from 'lucide-react';
import { apiBase, endpoints, request } from 'features/api/client';

export default function Playground() {
  const [endpoint, setEndpoint] = useState('/health');
  const [result, setResult] = useState();
  const [error, setError] = useState('');
  const [pending, setPending] = useState(false);

  function clear() {
    setResult(undefined);
    setError('');
  }
  async function run() {
    clear();
    setPending(true);
    try {
      setResult(await request(endpoint));
    } catch (reason) {
      setError(
        reason instanceof DOMException && reason.name === 'TimeoutError'
          ? 'Request timed out. Try again.'
          : reason instanceof TypeError
            ? 'Cannot reach the API. Check the URL and CORS settings.'
            : reason instanceof Error
              ? reason.message
              : 'Request failed.'
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <section>
      <div className="heading">
        <Braces />
        <h2>API playground</h2>
        <span className="mode">{apiBase ? 'Live API' : 'Mock API'}</span>
      </div>
      <div className="controls">
        <label>
          <strong>GET</strong>
          <select
            aria-label="Endpoint"
            value={endpoint}
            disabled={pending}
            onChange={(event) => {
              setEndpoint(event.target.value);
              clear();
            }}
          >
            {endpoints.map((path) => (
              <option key={path}>{path}</option>
            ))}
          </select>
          <ChevronDown size={16} />
        </label>
        <button className="run" onClick={run} disabled={pending}>
          <Play size={14} fill="currentColor" />
          {pending ? 'Running…' : 'Run'}
        </button>
      </div>
      <div className="output" aria-live="polite">
        <div>
          Response{' '}
          {result && (
            <b className={result.status >= 400 ? 'failed' : ''}>
              {result.status}
              {result.status === 200 ? ' OK' : ''}
            </b>
          )}
        </div>
        <pre className={error ? 'failed' : ''}>
          {error ||
            (pending
              ? 'Sending request…'
              : result
                ? JSON.stringify(result.body, null, 2)
                : 'Run a request to see the response.')}
        </pre>
      </div>
    </section>
  );
}
