import type { Health } from './api-schema';

export class ApiError extends Error {
  status: number;

  constructor(status: number) {
    super(`Serwer responded with code ${status}`);
    this.status = status;
  }
}

export async function apiGet<T>(path: string): Promise<T> {
  const response = await fetch(path);
  if (!response.ok) {
    throw new ApiError(response.status);
  }
  return response.json();
}

export function getHealth() {
  return apiGet<Health>('/api/health');
}
