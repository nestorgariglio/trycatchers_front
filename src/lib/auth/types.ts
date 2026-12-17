export type Role = "Admin" | "Operator" | "Client";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: Role;
}

export interface CurrentUser extends AuthUser {
  isActive: boolean;
}

export interface AuthResponse {
  token: string;
  user: AuthUser;
}

export type LoginPayload = {
  email: string;
  password: string;
};

export type RegisterPayload = {
  name: string;
  email: string;
  phone: string;
  password: string;
};
