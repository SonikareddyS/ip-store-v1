/**
 * Holds the bearer token for the HTTP adapter. Written only by authService,
 * read only by the transport layer — never by a component.
 */
let token: string | null = null;

export const sessionStore = {
  getToken: () => token,
  setToken(next: string | null) {
    token = next;
  },
};
