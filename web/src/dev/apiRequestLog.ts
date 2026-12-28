import {
  apiDevtoolsClient,
  type ApiDevtoolsEvents,
} from '../lib/apiDevtoolsClient';

export type ApiRequest = ApiDevtoolsEvents['request-started'] & {
  result?: Omit<ApiDevtoolsEvents['request-finished'], 'id'>;
};

const MAX_REQUESTS = 50;

let requests: ApiRequest[] = [];
const listeners = new Set<() => void>();

function update(next: ApiRequest[]) {
  requests = next;
  listeners.forEach((listener) => listener());
}

// Subscribed here, not in the panel, because the panel is mounted only while
// its tab is open and would miss earlier requests.
apiDevtoolsClient.on('request-started', ({ payload }) => {
  update([payload, ...requests].slice(0, MAX_REQUESTS));
});

apiDevtoolsClient.on('request-finished', ({ payload }) => {
  const { id, ...result } = payload;
  update(
    requests.map((request) =>
      request.id === id ? { ...request, result } : request,
    ),
  );
});

export const apiRequestLog = {
  getSnapshot: () => requests,
  subscribe: (listener: () => void) => {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  },
  clear: () => update([]),
};
