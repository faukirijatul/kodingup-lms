import { getAuthData, refreshAccessToken } from '@/services/http/auth';

const TWENTY_MINUTES_MS = 20 * 60 * 1000;

export async function httpClient<T = unknown>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const authData = getAuthData();
  let token = authData?.token;

  if (authData) {
    const isExpired = Date.now() >= authData.expirationTime - TWENTY_MINUTES_MS;

    if (isExpired) {
      const newToken = await refreshAccessToken();
      if (!newToken) throw new Error('Session expired, please log in again');
      token = newToken;
    }
  }

  const headers = new Headers(options.headers);

  if (!headers.has('Content-Type') && !(options.body instanceof FormData)) {
    headers.set('Content-Type', 'application/json');
  }

  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(endpoint, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || `HTTP Error: ${response.status}`);
  }

  if (response.status === 204) {
    return {} as T;
  }

  const text = await response.text();
  if (!text) return {} as T;

  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error('Unexpected non-JSON response from server');
  }
}
