import { AuthUserModel, IAuthUserDocument } from "../models/auth-user.model";
import {
  IPasswordResetTokenDocument,
  PasswordResetTokenModel
} from "../models/password-reset-token.model";
import {
  ForgotPasswordInput,
  LoginInput,
  RegisterAuthUserInput,
  ResetPasswordInput
} from "../validators/auth.validator";
import { comparePassword } from "../utils/compare-password";
import { generateResetToken } from "../utils/generate-reset-token";
import { generateToken, verifyToken } from "../utils/generate-token";
import { hashPassword } from "../utils/hash-password";

type UserSession = {
  userId: string;
  email: string;
  role: string;
};

type ServiceError = Error & { status?: number };

const createServiceError = (message: string, status: number): ServiceError => {
  const error = new Error(message) as ServiceError;
  error.status = status;
  return error;
};

export class AuthService {
  async registerAuthUser(
    payload: RegisterAuthUserInput
  ): Promise<IAuthUserDocument> {
    const existing = await AuthUserModel.findOne({ email: payload.email });

    if (existing) {
      throw createServiceError("Auth user with this email already exists", 409);
    }

    const passwordHash = await hashPassword(payload.password);

    const authUser = await AuthUserModel.create({
      userId: payload.userId,
      email: payload.email,
      passwordHash,
      role: payload.role,
      isActive: true
    });

    return authUser;
  }

  async login(payload: LoginInput): Promise<{
    token: string;
    user: Pick<IAuthUserDocument, "userId" | "email" | "role" | "isActive">;
  }> {
    const authUser = await AuthUserModel.findOne({ email: payload.email });

    if (!authUser) {
      throw createServiceError("Incorrect email or password", 401);
    }

    if (!authUser.isActive) {
      throw createServiceError("This account is inactive", 403);
    }

    const isPasswordValid = await comparePassword(
      payload.password,
      authUser.passwordHash
    );

    if (!isPasswordValid) {
      throw createServiceError("Incorrect email or password", 401);
    }

    authUser.lastLoginAt = new Date();
    await authUser.save();

    const token = generateToken({
      userId: authUser.userId,
      email: authUser.email,
      role: authUser.role
    });

    return {
      token,
      user: {
        userId: authUser.userId,
        email: authUser.email,
        role: authUser.role,
        isActive: authUser.isActive
      }
    };
  }

  async forgotPassword(
    payload: ForgotPasswordInput
  ): Promise<IPasswordResetTokenDocument | null> {
    const authUser = await AuthUserModel.findOne({ email: payload.email });

    if (!authUser) {
      return null;
    }

    await PasswordResetTokenModel.updateMany(
      { email: payload.email, used: false },
      { $set: { used: true } }
    );

    const token = generateResetToken();
    const expiresAt = new Date(Date.now() + 1000 * 60 * 30);

    await PasswordResetTokenModel.create({
      email: payload.email,
      token,
      expiresAt,
      used: false
    });

    return PasswordResetTokenModel.findOne({ token });
  }

  async resetPassword(payload: ResetPasswordInput): Promise<boolean> {
    const resetToken = await PasswordResetTokenModel.findOne({
      token: payload.token,
      used: false
    });

    if (!resetToken) {
      throw createServiceError("Invalid or expired reset token", 400);
    }

    if (resetToken.expiresAt.getTime() < Date.now()) {
      throw createServiceError("Reset token has expired", 400);
    }

    const authUser = await AuthUserModel.findOne({ email: resetToken.email });

    if (!authUser) {
      throw createServiceError("User not found", 404);
    }

    authUser.passwordHash = await hashPassword(payload.newPassword);
    await authUser.save();

    resetToken.used = true;
    await resetToken.save();

    return true;
  }

  async validateToken(token: string): Promise<UserSession> {
    let payload: UserSession;

    try {
      const decoded = verifyToken(token);
      payload = {
        userId: decoded.userId,
        email: decoded.email,
        role: decoded.role
      };
    } catch (_error) {
      throw createServiceError("Invalid or expired authorization token", 401);
    }

    return payload;
  }

  async getCurrentUser(token: string): Promise<UserSession> {
    return this.validateToken(token);
  }
}

export const authService = new AuthService();
