import type { ApiAdapter } from '@/types';
import { createHttpAdapter } from '@/services/api/httpAdapter';
import { handleMockRequest } from '@/services/mock/handlers';
import { sessionStore } from '@/services/sessionStore';

/**
 * The one place that decides where data comes from.
 *
 *   VITE_API_MODE=mock  -> local mock adapter (default, works offline)
 *   VITE_API_MODE=live  -> REST calls to VITE_API_BASE_URL
 *
 * Services never branch on the mode; they always call `apiClient`.
 */
const mode = import.meta.env.VITE_API_MODE ?? 'mock';
const baseUrl = import.meta.env.VITE_API_BASE_URL ?? 'https://api.ipstore.example/v1';

const mockAdapter: ApiAdapter = {
  request: <T>(req: Parameters<ApiAdapter['request']>[0]) => handleMockRequest<T>(req),
};

export const apiClient: ApiAdapter =
  mode === 'live' ? createHttpAdapter(baseUrl, () => sessionStore.getToken()) : mockAdapter;

export const apiMode = mode;
