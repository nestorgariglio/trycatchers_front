import { apiClient } from "@/lib/http/api-client";
import type { AuthResponse, CurrentUser, LoginPayload, RegisterPayload } from "./types";

export function loginRequest(payload: LoginPayload): Promise<AuthResponse> {
  return apiClient.post<AuthResponse>("/auth/login", payload, { token: null });
}

export function registerRequest(payload: RegisterPayload): Promise<AuthResponse> {
  return apiClient.post<AuthResponse>("/auth/register", payload, { token: null });
}

export function fetchCurrentUser(token?: string): Promise<CurrentUser> {
  return apiClient.get<CurrentUser>("/auth/me", token ? { token } : undefined);
}
