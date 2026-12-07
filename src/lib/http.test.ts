import { httpClient } from './http';
import { auth } from '@/configs/firebase';

type FirebaseUser = { getIdToken: () => Promise<string> };

const mockAuth = auth as unknown as { currentUser: FirebaseUser | null };

describe('httpClient', () => {
  const originalFetch = globalThis.fetch;
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    fetchMock = vi.fn();
    globalThis.fetch = fetchMock as unknown as typeof fetch;
    mockAuth.currentUser = null;
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
  });

  const getCalledHeaders = () => fetchMock.mock.calls[0][1]?.headers as Headers;

  describe('Headers & Authorization Handling', () => {
    it('sets default Content-Type header to application/json', async () => {
      fetchMock.mockResolvedValue(
        new Response(JSON.stringify({ success: true }), { status: 200 }),
      );

      await httpClient('/api/test');

      expect(fetchMock).toHaveBeenCalledWith(
        '/api/test',
        expect.objectContaining({ headers: expect.any(Headers) }),
      );
      expect(getCalledHeaders().get('Content-Type')).toBe('application/json');
    });

    it('does not set Content-Type header when body is FormData', async () => {
      fetchMock.mockResolvedValue(
        new Response(JSON.stringify({ success: true }), { status: 200 }),
      );

      const formData = new FormData();
      await httpClient('/api/upload', { method: 'POST', body: formData });

      expect(getCalledHeaders().has('Content-Type')).toBe(false);
    });

    it('does not attach Authorization header when no user is signed in', async () => {
      fetchMock.mockResolvedValue(
        new Response(JSON.stringify({ data: 'ok' }), { status: 200 }),
      );

      await httpClient('/api/public');

      expect(getCalledHeaders().has('Authorization')).toBe(false);
    });

    it('attaches the Firebase ID token when a user is signed in', async () => {
      const getIdToken = vi.fn().mockResolvedValue('valid-token');
      mockAuth.currentUser = { getIdToken };

      fetchMock.mockResolvedValue(
        new Response(JSON.stringify({ data: 'ok' }), { status: 200 }),
      );

      await httpClient('/api/protected');

      expect(getIdToken).toHaveBeenCalledTimes(1);
      expect(getCalledHeaders().get('Authorization')).toBe(
        'Bearer valid-token',
      );
    });
  });

  describe('Response Parsing & Error Handling', () => {
    it('returns empty object when response status is 204 No Content', async () => {
      fetchMock.mockResolvedValue(new Response(null, { status: 204 }));

      const result = await httpClient('/api/delete');

      expect(result).toEqual({});
    });

    it('returns empty object when success response has an empty body', async () => {
      fetchMock.mockResolvedValue(new Response('', { status: 200 }));

      const result = await httpClient('/api/empty');

      expect(result).toEqual({});
    });

    it('throws a clear error when success response body is not JSON', async () => {
      fetchMock.mockResolvedValue(
        new Response('plain text body', { status: 200 }),
      );

      await expect(httpClient('/api/text')).rejects.toThrow(
        'Unexpected non-JSON response from server',
      );
    });

    it('throws custom error message from server when response is not ok', async () => {
      fetchMock.mockResolvedValue(
        new Response(JSON.stringify({ message: 'Unauthorized access' }), {
          status: 401,
          statusText: 'Unauthorized',
        }),
      );

      await expect(httpClient('/api/secure')).rejects.toThrow(
        'Unauthorized access',
      );
    });

    it('throws default HTTP error status message when server error payload has no message', async () => {
      fetchMock.mockResolvedValue(
        new Response('Internal Server Error Text', {
          status: 500,
          statusText: 'Server Error',
        }),
      );

      await expect(httpClient('/api/error')).rejects.toThrow('HTTP Error: 500');
    });
  });
});
