export type UserRole = "admin" | "doctor" | "nurse";

export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthUser {
  userId: string;
  email: string;
  role: UserRole;
  isActive: boolean;
}

export interface LoginResponseData {
  token: string;
  user: AuthUser;
}

export interface CurrentUser {
  userId: string;
  email: string;
  role: UserRole;
}

export type AuthUserView = AuthUser;

export interface LoginResponse extends LoginResponseData {
  accessToken?: string;
}

export interface AuthState {
  token: string | null;
  accessToken: string | null;
  user: AuthUser | null;
}
