const TOKEN_KEY   = 'agelink_auth_token';
const USER_ID_KEY = 'agelink_user_id';

// ── Auth token ────────────────────────────────────────────────────────────────

export function getAuthToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function isTokenValid(): boolean {
  const token = getAuthToken();
  if (!token) return false;
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    return payload.exp * 1000 > Date.now();
  } catch {
    return false;
  }
}

export function setAuth(token: string): void {
  try {
    const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_ID_KEY, payload.sub);
  } catch {
    console.error('Failed to decode auth token');
  }
}

export function clearAuth(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(USER_ID_KEY);
}

// ── User ID (derived from token sub) ─────────────────────────────────────────

export function getUserId(): string | null {
  return localStorage.getItem(USER_ID_KEY);
}

// Legacy setters kept for compatibility
export function setUserId(id: string): void {
  localStorage.setItem(USER_ID_KEY, id);
}

export function clearUserId(): void {
  localStorage.removeItem(USER_ID_KEY);
}
