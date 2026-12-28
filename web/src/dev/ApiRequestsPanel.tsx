import { useSyncExternalStore } from 'react';
import { apiRequestLog, type ApiRequest } from './apiRequestLog';

const statusText = ({ result }: ApiRequest) => {
  if (!result) return 'pending';
  return result.status ?? 'no response';
};

const isFailed = ({ result }: ApiRequest) =>
  result !== undefined && (result.status === null || result.status >= 400);

export const ApiRequestsPanel = () => {
  const requests = useSyncExternalStore(
    apiRequestLog.subscribe,
    apiRequestLog.getSnapshot,
  );

  if (requests.length === 0) {
    return <p className="p-4 font-sans">No API requests yet.</p>;
  }

  return (
    <div className="p-4 font-sans">
      <button type="button" className="underline" onClick={apiRequestLog.clear}>
        Clear
      </button>
      <table className="mt-3 w-full text-left">
        <thead>
          <tr>
            <th>Time</th>
            <th>Method</th>
            <th>Path</th>
            <th>Status</th>
            <th>Duration</th>
          </tr>
        </thead>
        <tbody>
          {requests.map((request) => (
            <tr
              key={request.id}
              className={isFailed(request) ? 'text-red-500' : undefined}
            >
              <td>{new Date(request.startedAt).toLocaleTimeString()}</td>
              <td>{request.method}</td>
              <td>{request.path}</td>
              <td>{statusText(request)}</td>
              <td>{request.result && `${request.result.durationMs} ms`}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
