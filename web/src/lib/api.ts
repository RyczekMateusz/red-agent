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

export function getHealth() {
  return apiGet<Health>('/api/health');
}
