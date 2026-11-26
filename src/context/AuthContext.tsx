import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { readApiResponse } from '../lib/api-response.ts';

type AuthUser = { uid: string; email: string; name: string; role: string; approvalStatus: string };
type AuthContextValue = {
  currentUser: AuthUser | null;
  loadingAuth: boolean;
  authError: string | null;
  signIn: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  apiFetch: <T = any>(url: string, init?: RequestInit) => Promise<T>;
};
const TOKEN_KEY = 'bmart_session';
const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<AuthUser | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [authError, setAuthError] = useState<string | null>(null);

  const apiFetch = useCallback(async <T,>(url: string, init: RequestInit = {}): Promise<T> => {
    const token = localStorage.getItem(TOKEN_KEY);
    const headers = new Headers(init.headers);
    if (token) headers.set('Authorization', `Bearer ${token}`);
    if (init.body && !headers.has('Content-Type')) headers.set('Content-Type', 'application/json');
    const response = await fetch(url, { ...init, headers });
    if (response.status === 401 && token) {
      localStorage.removeItem(TOKEN_KEY);
      setCurrentUser(null);
    }
    return readApiResponse<T>(response, 'Request failed');
  }, []);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (!token) { setLoadingAuth(false); return; }
    apiFetch<{ user: AuthUser }>('/api/auth/me')
      .then(({ user }) => setCurrentUser(user))
      .catch(() => { localStorage.removeItem(TOKEN_KEY); setCurrentUser(null); })
      .finally(() => setLoadingAuth(false));
  }, [apiFetch]);

  const signIn = useCallback(async (email: string, password: string) => {
    setAuthError(null);
    try {
      const result = await apiFetch<{ token: string; user: AuthUser }>('/api/auth/login', {
        method: 'POST', body: JSON.stringify({ email, password }),
      });
      localStorage.setItem(TOKEN_KEY, result.token);
      setCurrentUser(result.user);
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to sign in.';
      setAuthError(message);
      throw error;
    }
  }, [apiFetch]);

  const logout = useCallback(async () => {
    try { if (localStorage.getItem(TOKEN_KEY)) await apiFetch('/api/auth/logout', { method: 'POST' }); }
    finally { localStorage.removeItem(TOKEN_KEY); setCurrentUser(null); }
  }, [apiFetch]);

  const value = useMemo(() => ({ currentUser, loadingAuth, authError, signIn, logout, apiFetch }),
    [currentUser, loadingAuth, authError, signIn, logout, apiFetch]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
