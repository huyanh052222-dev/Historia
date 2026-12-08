import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { AuthUser, AvatarPresetId, UserPreferences } from '../types/library';
import { ApiError, authApi, ensureCsrfToken, setCsrfToken, userApi } from '../services/api';

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  backendReachable: boolean;
  refreshUser: () => Promise<AuthUser | null>;
  login: (identifier: string, password: string) => Promise<AuthUser>;
  register: (payload: {
    username: string;
    email: string;
    password: string;
    displayName?: string;
  }) => Promise<{
    message: string;
    requiresEmailVerification: boolean;
    verificationMethod?: 'email-code' | 'email-link';
    codeExpiresMinutes?: number;
    resendCooldownSeconds?: number;
    email?: string;
    debugVerificationCode?: string;
    user: {
      id: string;
      username: string;
      email: string;
      emailVerified: boolean;
      accountStatus?: 'PENDING_VERIFICATION' | 'ACTIVE' | 'SUSPENDED';
    };
  }>;
  logout: () => Promise<void>;
  logoutAll: () => Promise<void>;
  updateProfile: (payload: {
    displayName?: string;
    bio?: string;
    researchFocus?: string;
    username?: string;
  }) => Promise<AuthUser>;
  updatePreferences: (payload: Partial<UserPreferences>) => Promise<AuthUser>;
  setPresetAvatar: (presetAvatarId: AvatarPresetId) => Promise<AuthUser>;
  uploadAvatarFile: (file: File) => Promise<AuthUser>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [backendReachable, setBackendReachable] = useState<boolean>(true);

  const refreshUser = useCallback(async (): Promise<AuthUser | null> => {
    try {
      const { user: fetched } = await userApi.getMe();
      setUser(fetched);
      setBackendReachable(true);
      return fetched;
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) {
        setUser(null);
        setBackendReachable(true);
        return null;
      }
      setUser(null);
      setBackendReachable(false);
      return null;
    }
  }, []);

  useEffect(() => {
    let active = true;
    const bootstrap = async () => {
      try {
        await ensureCsrfToken(false);
      } catch {
        // Backend may be offline in pure static preview
      }
      if (!active) return;
      await refreshUser();
      if (active) setIsLoading(false);
    };
    void bootstrap();
    return () => {
      active = false;
    };
  }, [refreshUser]);

  const login = useCallback(async (identifier: string, password: string): Promise<AuthUser> => {
    const res = await authApi.login({ identifier, password });
    setUser(res.user);
    setBackendReachable(true);
    return res.user;
  }, []);

  const register = useCallback(
    async (payload: {
      username: string;
      email: string;
      password: string;
      displayName?: string;
    }) => {
      return authApi.register(payload);
    },
    []
  );

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      setUser(null);
      setCsrfToken(null);
      try {
        await ensureCsrfToken(true);
      } catch {
        // ignore
      }
    }
  }, []);

  const logoutAll = useCallback(async () => {
    try {
      await authApi.logoutAll();
    } finally {
      setUser(null);
      setCsrfToken(null);
      try {
        await ensureCsrfToken(true);
      } catch {
        // ignore
      }
    }
  }, []);

  const updateProfile = useCallback(
    async (payload: {
      displayName?: string;
      bio?: string;
      researchFocus?: string;
      username?: string;
    }) => {
      const res = await userApi.updateProfile(payload);
      setUser(res.user);
      return res.user;
    },
    []
  );

  const updatePreferences = useCallback(async (payload: Partial<UserPreferences>) => {
    const res = await userApi.updatePreferences(payload);
    setUser(res.user);
    return res.user;
  }, []);

  const setPresetAvatar = useCallback(async (presetAvatarId: AvatarPresetId) => {
    const res = await userApi.setPresetAvatar(presetAvatarId);
    setUser(res.user);
    return res.user;
  }, []);

  const uploadAvatarFile = useCallback(async (file: File) => {
    const res = await userApi.uploadAvatarFile(file);
    setUser(res.user);
    return res.user;
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      isLoading,
      backendReachable,
      refreshUser,
      login,
      register,
      logout,
      logoutAll,
      updateProfile,
      updatePreferences,
      setPresetAvatar,
      uploadAvatarFile,
    }),
    [
      user,
      isLoading,
      backendReachable,
      refreshUser,
      login,
      register,
      logout,
      logoutAll,
      updateProfile,
      updatePreferences,
      setPresetAvatar,
      uploadAvatarFile,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return ctx;
}
