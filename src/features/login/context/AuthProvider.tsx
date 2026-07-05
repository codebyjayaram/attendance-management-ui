import { createContext, useContext, useMemo, useState } from 'react';
import type { PropsWithChildren } from 'react';
import type { AuthSession, LoginApiResponse } from '../types/LoginTypes';

interface AuthContextValue {
  isAuthenticated: boolean;
  session: AuthSession | null;
  login: (response: LoginApiResponse, rememberMe: boolean) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const LOCAL_STORAGE_KEY = 'ams_auth_session';
const SESSION_STORAGE_KEY = 'ams_auth_session_temp';

const readStoredSession = (): AuthSession | null => {
  const stored =
    localStorage.getItem(LOCAL_STORAGE_KEY) ?? sessionStorage.getItem(SESSION_STORAGE_KEY);

  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored) as AuthSession;
  } catch {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
    return null;
  }
};

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const [session, setSession] = useState<AuthSession | null>(() => readStoredSession());

  const login = (response: LoginApiResponse, rememberMe: boolean) => {
    const nextSession: AuthSession = {
      user: {
        id: response.id,
        username: response.username,
        email: response.email,
        roles: response.roles,
      },
      accessToken: response.accessToken,
      tokenType: response.tokenType,
    };

    setSession(nextSession);
    if (rememberMe) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextSession));
      sessionStorage.removeItem(SESSION_STORAGE_KEY);
      return;
    }

    sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(nextSession));
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  const logout = () => {
    setSession(null);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    sessionStorage.removeItem(SESSION_STORAGE_KEY);
  };

  const contextValue = useMemo<AuthContextValue>(
    () => ({
      isAuthenticated: Boolean(session?.accessToken),
      session,
      login,
      logout,
    }),
    [session]
  );

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider.');
  }

  return context;
};
