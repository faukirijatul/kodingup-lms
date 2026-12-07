import { getAuthData, refreshAccessToken } from './auth';
import { AUTH_STORAGE_KEY } from '@/constants/auth';

describe('getAuthData', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('returns parsed auth data when stored value is valid JSON', () => {
    const authData = { token: 'abc', refreshToken: 'def' };
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(authData));

    expect(getAuthData()).toEqual(authData);
  });

  it('returns null when stored auth data is corrupted', () => {
    localStorage.setItem(AUTH_STORAGE_KEY, '{invalid');

    expect(getAuthData()).toBeNull();
  });

  it('removes the corrupted entry from localStorage', () => {
    localStorage.setItem(AUTH_STORAGE_KEY, '{invalid');

    getAuthData();

    expect(localStorage.getItem(AUTH_STORAGE_KEY)).toBeNull();
  });
});

describe('refreshAccessToken', () => {
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    localStorage.clear();
    globalThis.fetch = vi.fn();
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  it('returns null without calling fetch when there is no auth data', async () => {
    await expect(refreshAccessToken()).resolves.toBeNull();
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });

  it('returns null without calling fetch when auth data has no refresh token', async () => {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify({ token: 'abc' }));

    await expect(refreshAccessToken()).resolves.toBeNull();
    expect(globalThis.fetch).not.toHaveBeenCalled();
  });
});
