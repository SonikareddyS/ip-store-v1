import { ApiError, type ApiAdapter, type ApiRequest } from '@/types';

/**
 * REST adapter. Every service calls the same paths the mock adapter serves,
 * so switching `VITE_API_MODE` to `live` is the only change needed.
 *
 * Auth is passed as a bearer token from the session store; the token is never
 * read from a component.
 */
export function createHttpAdapter(baseUrl: string, getToken: () => string | null): ApiAdapter {
  return {
    async request<T>({ method, path, body, query }: ApiRequest): Promise<T> {
      const url = new URL(`${baseUrl.replace(/\/$/, '')}${path}`);
      if (query) {
        for (const [key, value] of Object.entries(query)) {
          if (value !== undefined) url.searchParams.set(key, String(value));
        }
      }

      const headers: Record<string, string> = { Accept: 'application/json' };
      if (body !== undefined) headers['Content-Type'] = 'application/json';
      const token = getToken();
      if (token) headers.Authorization = `Bearer ${token}`;

      let response: Response;
      try {
        response = await fetch(url.toString(), {
          method,
          headers,
          body: body === undefined ? undefined : JSON.stringify(body),
          credentials: 'include',
        });
      } catch {
        throw new ApiError('Network error. Check your connection and try again.', 0, 'network_error');
      }

      const text = await response.text();
      const payload = text ? (JSON.parse(text) as unknown) : null;

      if (!response.ok) {
        const errorBody = payload as { message?: string; code?: string } | null;
        throw new ApiError(
          errorBody?.message ?? 'Something went wrong. Try again.',
          response.status,
          errorBody?.code ?? 'request_failed',
        );
      }

      return payload as T;
    },
  };
}
