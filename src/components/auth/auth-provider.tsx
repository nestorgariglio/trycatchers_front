"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { fetchCurrentUser } from "@/lib/auth/auth-api";
import type { AuthResponse, AuthUser, CurrentUser } from "@/lib/auth/types";
import { ApiError, clearAuthToken, getAuthToken, setAuthToken } from "@/lib/http/api-client";

export type AuthStatus = "loading" | "authenticated" | "unauthenticated" | "error";

interface AuthState {
  status: AuthStatus;
  user: CurrentUser | AuthUser | null;
  token: string | null;
  error: string | null;
  notice: string | null;
  logoutCount: number;
}

export interface AuthContextValue extends AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  setSession: (response: AuthResponse) => void;
  logout: () => void;
  refreshSession: () => Promise<void>;
  clearNotice: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function resolveNetworkErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.userMessage;
  }

  if (error instanceof Error && error.message.startsWith("Falta configurar")) {
    return error.message;
  }

  return "No pudimos verificar tu sesión con el servidor. Intentá nuevamente.";
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    status: "loading",
    user: null,
    token: null,
    error: null,
    notice: null,
    logoutCount: 0,
  });

  const requestVersionRef = useRef(0);

  const runSessionVerification = useCallback(async () => {
    const requestVersion = ++requestVersionRef.current;
    await Promise.resolve();
    if (requestVersionRef.current !== requestVersion) {
      return;
    }

    const storedToken = getAuthToken();
    if (!storedToken) {
      setState((prev) => ({
        ...prev,
        status: "unauthenticated",
        user: null,
        token: null,
        error: null,
      }));
      return;
    }

    try {
      const currentUser = await fetchCurrentUser(storedToken);
      if (requestVersionRef.current !== requestVersion) {
        return;
      }

      setState((prev) => ({
        ...prev,
        status: "authenticated",
        user: currentUser,
        token: storedToken,
        error: null,
        notice: null,
      }));
    } catch (error) {
      if (requestVersionRef.current !== requestVersion) {
        return;
      }

      if (error instanceof ApiError && error.status === 401) {
        clearAuthToken();
        setState((prev) => ({
          ...prev,
          status: "unauthenticated",
          user: null,
          token: null,
          error: null,
          notice: null,
        }));
        return;
      }

      if (error instanceof ApiError && error.code === "ACCOUNT_DISABLED") {
        clearAuthToken();
        setState((prev) => ({
          ...prev,
          status: "unauthenticated",
          user: null,
          token: null,
          error: null,
          notice: error.userMessage,
        }));
        return;
      }

      setState((prev) => ({
        ...prev,
        status: "error",
        user: null,
        token: storedToken,
        error: resolveNetworkErrorMessage(error),
        notice: null,
      }));
    }
  }, []);

  useEffect(() => {
    void runSessionVerification();
    return () => {
      requestVersionRef.current += 1;
    };
  }, [runSessionVerification]);

  const setSession = useCallback((response: AuthResponse) => {
    requestVersionRef.current += 1;
    setAuthToken(response.token);
    setState((prev) => ({
      ...prev,
      status: "authenticated",
      user: response.user,
      token: response.token,
      error: null,
      notice: null,
    }));
  }, []);

  const logout = useCallback(() => {
    requestVersionRef.current += 1;
    clearAuthToken();
    setState((prev) => ({
      status: "unauthenticated",
      user: null,
      token: null,
      error: null,
      notice: null,
      logoutCount: prev.logoutCount + 1,
    }));
  }, []);

  const refreshSession = useCallback(async () => {
    setState((prev) => ({
      ...prev,
      status: "loading",
      error: null,
    }));
    await runSessionVerification();
  }, [runSessionVerification]);

  const clearNotice = useCallback(() => {
    setState((prev) => (prev.notice === null ? prev : { ...prev, notice: null }));
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      ...state,
      isAuthenticated: state.status === "authenticated" && state.user !== null,
      isLoading: state.status === "loading",
      setSession,
      logout,
      refreshSession,
      clearNotice,
    }),
    [state, setSession, logout, refreshSession, clearNotice],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth debe utilizarse dentro de AuthProvider.");
  }

  return context;
}
