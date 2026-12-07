import { getAuthData } from './auth';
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
