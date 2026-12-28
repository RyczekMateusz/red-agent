import { EventClient } from '@tanstack/devtools-event-client';

export type ApiDevtoolsEvents = {
  'request-started': {
    id: number;
    method: string;
    path: string;
    startedAt: number;
  };
  // status is null when the request got no response, e.g. the server is down.
  'request-finished': {
    id: number;
    status: number | null;
    durationMs: number;
  };
};

class ApiDevtoolsClient extends EventClient<ApiDevtoolsEvents> {
  constructor() {
    super({ pluginId: 'red-agent-api' });
  }
}

export const apiDevtoolsClient = new ApiDevtoolsClient();
