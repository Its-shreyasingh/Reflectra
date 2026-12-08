import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authApi, getStoredToken, setStoredToken, userApi } from '../lib/api';
import type { AuthUserResponse, UserConsents, UserProfile, UserSettings } from '../types';
import { useTheme } from './ThemeContext';

interface AuthContextValue {
  user: UserProfile | null;
  consents: UserConsents | null;
  settings: UserSettings | null;
  loading: boolean;
  isAuthenticated: boolean;
  demoMode: boolean;
  setDemoMode: (enabled: boolean) => void;
  login: (email: string, password: string) => Promise<void>;
  register: (fullName: string, email: string, password: string, preferredLanguage?: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshMe: () => Promise<void>;
  setAuthData: (data: AuthUserResponse) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { setTheme } = useTheme();
  const [user, setUser] = useState<UserProfile | null>(null);
  const [consents, setConsents] = useState<UserConsents | null>(null);
  const [settings, setSettings] = useState<UserSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [demoMode, setDemoModeState] = useState<boolean>(() => localStorage.getItem('reflectra_demo_mode') === 'true');

  const applyUserData = useCallback(
    (data: AuthUserResponse) => {
      setUser(data.profile);
      setConsents(data.consents);
      setSettings(data.settings);
      if (data.settings?.theme === 'light' || data.settings?.theme === 'dark') {
        setTheme(data.settings.theme);
      }
    },
    [setTheme]
  );

  const refreshMe = useCallback(async () => {
    const token = getStoredToken();
    if (!token) {
      setUser(null);
      setConsents(null);
      setSettings(null);
      setLoading(false);
      return;
    }
    try {
      const data = await userApi.me();
      applyUserData(data);
    } catch {
      setStoredToken(null);
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, [applyUserData]);

  useEffect(() => {
    refreshMe();
  }, [refreshMe]);

  const setDemoMode = (enabled: boolean) => {
    setDemoModeState(enabled);
    localStorage.setItem('reflectra_demo_mode', enabled ? 'true' : 'false');
  };

  const login = async (email: string, password: string) => {
    const res = await authApi.login({ email, password });
    setStoredToken(res.token);
    setDemoMode(false);
    applyUserData(res.user);
  };

  const register = async (fullName: string, email: string, password: string, preferredLanguage = 'en-IN') => {
    const res = await authApi.register({ fullName, email, password, preferredLanguage });
    setStoredToken(res.token);
    setDemoMode(false);
    applyUserData(res.user);
  };

  const logout = async () => {
    try {
      if (getStoredToken()) {
        await authApi.logout();
      }
    } catch {
      // ignore logout network errors
    } finally {
      setStoredToken(null);
      setUser(null);
      setConsents(null);
      setSettings(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        consents,
        settings,
        loading,
        isAuthenticated: Boolean(user),
        demoMode,
        setDemoMode,
        login,
        register,
        logout,
        refreshMe,
        setAuthData: applyUserData,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
