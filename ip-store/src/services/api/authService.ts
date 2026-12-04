import { apiClient } from '@/services/api/client';
import { sessionStore } from '@/services/sessionStore';
import type { AuthProvider, Session } from '@/types';

/**
 * Auth service. `signInWithGoogle` and `signInWithEmail` share one endpoint
 * shape, so a real OAuth redirect only changes this file.
 */
export const authService = {
  async getSession(): Promise<Session | null> {
    const session = await apiClient.request<Session | null>({ method: 'GET', path: '/auth/session' });
    sessionStore.setToken(session?.token ?? null);
    return session;
  },

  async signInWithGoogle(): Promise<Session> {
    const session = await apiClient.request<Session>({
      method: 'POST',
      path: '/auth/session',
      body: { provider: 'google' satisfies AuthProvider },
    });
    sessionStore.setToken(session.token);
    return session;
  },

  async signInWithEmail(input: { name: string; email: string }): Promise<Session> {
    const session = await apiClient.request<Session>({
      method: 'POST',
      path: '/auth/session',
      body: { provider: 'email' satisfies AuthProvider, name: input.name, email: input.email },
    });
    sessionStore.setToken(session.token);
    return session;
  },

  async signOut(): Promise<void> {
    await apiClient.request<{ ok: boolean }>({ method: 'DELETE', path: '/auth/session' });
    sessionStore.setToken(null);
  },
};
