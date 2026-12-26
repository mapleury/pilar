"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import type { ReactNode } from "react";
import { authService } from "../../../services/authService";
import {
  applyAccessibilityToDocument,
  profileService,
} from "../../../services/profileService";
import type {
  AuthResult,
  LoginPayload,
  OnboardingProfile,
  RegisterPayload,
  SafeUser,
  UpdateUserProfilePayload,
} from "../../../types/auth";

interface AuthContextValue {
  user: SafeUser | null;
  isLoading: boolean;
  login: (payload: LoginPayload) => Promise<AuthResult>;
  register: (payload: RegisterPayload) => Promise<AuthResult>;
  requestPasswordReset: (email: string) => Promise<AuthResult<null>>;
  saveOnboarding: (profile: OnboardingProfile) => Promise<AuthResult>;
  updateUserProfile: (partial: UpdateUserProfilePayload) => Promise<AuthResult>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<SafeUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    authService.getCurrentUser().then((result) => {
      if (!active) return;
      const currentUser = result.data ?? null;
      setUser(currentUser);
      setIsLoading(false);
      if (currentUser) {
        profileService
          .getSettings(currentUser.id)
          .then((s) => applyAccessibilityToDocument(s.accessibility));
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(async (payload: LoginPayload) => {
    const result = await authService.login(payload);
    if (result.success && result.data) setUser(result.data);
    return result;
  }, []);

  const register = useCallback(async (payload: RegisterPayload) => {
    const result = await authService.register(payload);
    if (result.success && result.data) setUser(result.data);
    return result;
  }, []);

  const requestPasswordReset = useCallback(async (email: string) => {
    return authService.requestPasswordReset(email);
  }, []);

  const saveOnboarding = useCallback(async (profile: OnboardingProfile) => {
    const result = await authService.saveOnboarding(profile);
    if (result.success && result.data) setUser(result.data);
    return result;
  }, []);

  const updateUserProfile = useCallback(
    async (partial: UpdateUserProfilePayload) => {
      const result = await authService.updateUserProfile(partial);
      if (result.success && result.data) setUser(result.data);
      return result;
    },
    []
  );

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        login,
        register,
        requestPasswordReset,
        saveOnboarding,
        updateUserProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
