import { apiDevtoolsClient } from './apiDevtoolsClient';

let lastRequestId = 0;

// Works like fetch, but in development it also reports the request to Devtools.
export async function trackedFetch(path: string): Promise<Response> {
  if (!import.meta.env.DEV) {
    return fetch(path);
  }

  const id = ++lastRequestId;
  const start = performance.now();
  let status: number | null = null;

  apiDevtoolsClient.emit('request-started', {
    id,
    method: 'GET',
    path,
    startedAt: Date.now(),
  });

  try {
    const response = await fetch(path);
    status = response.status;
    return response;
  } finally {
    apiDevtoolsClient.emit('request-finished', {
      id,
      status,
      durationMs: Math.round(performance.now() - start),
    });
  }
}
