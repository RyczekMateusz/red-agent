import type { Health } from './api-schema';
import { trackedFetch } from './trackedFetch';

export class ApiError extends Error {
  status: number;

  constructor(status: number) {
    super(`Server responded with status ${status}`);
    this.status = status;
  }
}

export async function apiGet<T>(path: string): Promise<T> {
  const response = await trackedFetch(path);
  if (!response.ok) {
    throw new ApiError(response.status);
  }
  return response.json();
}

// Sends a write request with an optional JSON body.
export async function apiSend<T>(
  method: 'POST' | 'PATCH' | 'PUT' | 'DELETE',
  path: string,
  body?: unknown,
): Promise<T> {
  const init: RequestInit = { method };
  if (body !== undefined) {
    init.headers = { 'Content-Type': 'application/json' };
    init.body = JSON.stringify(body);
  }

  const response = await trackedFetch(path, init);
  if (!response.ok) {
    throw new ApiError(response.status);
  }
  // 204 No Content has no body to parse.
  if (response.status === 204) {
    return undefined as T;
  }
  return response.json();
}

export function getHealth() {
  return apiGet<Health>('/api/health');
}
