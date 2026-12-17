"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { apiClient, ApiError, clearAuthToken, setAuthToken } from "@/lib/http/api-client";

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  phone?: string | null;
  role: "Client" | "Operator" | "Admin" | string;
  isActive?: boolean;
};

type AuthContextValue = {
  user: AuthUser | null;
  isLoading: boolean;
  signIn: (email: string, password: string) => Promise<AuthUser>;
  register: (input: { name: string; email: string; phone: string; password: string }) => Promise<AuthUser>;
  signOut: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    const token = window.localStorage.getItem("trycatchers.authToken");
    if (!token) {
      setIsLoading(false);
      return () => { active = false; };
    }

    apiClient.get<AuthUser>("/auth/me", { token }).then((currentUser) => {
      if (active) setUser(currentUser);
    }).catch((error: unknown) => {
      if (active) {
        clearAuthToken();
        if (error instanceof ApiError && error.code === "ACCOUNT_DISABLED") {
          window.sessionStorage.setItem("trycatchers.authNotice", error.userMessage);
        }
      }
    }).finally(() => {
      if (active) setIsLoading(false);
    });

    return () => { active = false; };
  }, []);

  const signIn = useCallback(async (email: string, password: string) => {
    const response = await apiClient.post<{ token: string; user: AuthUser }>("/auth/login", { email, password }, { token: null });
    setAuthToken(response.token);
    setUser(response.user);
    return response.user;
  }, []);

  const register = useCallback(async (input: { name: string; email: string; phone: string; password: string }) => {
    const response = await apiClient.post<{ token: string; user: AuthUser }>("/auth/register", input, { token: null });
    setAuthToken(response.token);
    setUser(response.user);
    return response.user;
  }, []);

  const signOut = useCallback(() => {
    clearAuthToken();
    setUser(null);
  }, []);

  return <AuthContext.Provider value={{ user, isLoading, signIn, register, signOut }}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth debe usarse dentro de AuthProvider.");
  return value;
}

