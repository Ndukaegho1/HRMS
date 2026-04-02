import type { Role } from "../constants/roles";

export interface AuthUser {
  _id?: string;
  userId: string;
  email: string;
  passwordHash: string;
  role: Role;
  isActive: boolean;
  lastLoginAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface PasswordResetToken {
  _id?: string;
  email: string;
  token: string;
  expiresAt: Date;
  used: boolean;
  createdAt?: Date;
}

export interface LoginDto {
  email: string;
  password: string;
}

export interface JwtPayload {
  sub: string;
  email: string;
  role: Role;
  hospitalId?: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken?: string;
}

