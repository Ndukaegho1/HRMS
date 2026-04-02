export type UserRole = "admin" | "doctor" | "nurse";

export interface IAuthUser {
  userId: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  isActive: boolean;
  lastLoginAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IPasswordResetToken {
  email: string;
  token: string;
  expiresAt: Date;
  used: boolean;
  createdAt?: Date;
}

export interface JwtPayload {
  userId: string;
  email: string;
  role: UserRole;
}

