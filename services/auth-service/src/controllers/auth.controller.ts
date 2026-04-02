import { NextFunction, Request, Response } from "express";
import { authService } from "../services/auth.service";
import {
  forgotPasswordSchema,
  loginSchema,
  registerAuthUserSchema,
  resetPasswordSchema
} from "../validators/auth.validator";

export class AuthController {
  async register(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = registerAuthUserSchema.parse(req.body);
      const authUser = await authService.registerAuthUser(payload);
      const authUserData = authUser.toObject();
      delete authUserData.passwordHash;

      return res.status(201).json({
        success: true,
        message: "Auth user registered successfully",
        data: authUserData
      });
    } catch (error) {
      next(error);
    }
  }

  async login(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = loginSchema.parse(req.body);
      const result = await authService.login(payload);

      return res.status(200).json({
        success: true,
        message: "Login successful",
        data: result
      });
    } catch (error) {
      next(error);
    }
  }

  async forgotPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = forgotPasswordSchema.parse(req.body);
      const resetToken = await authService.forgotPassword(payload);

      return res.status(200).json({
        success: true,
        message:
          "If the email exists, a password reset process has been initiated",
        data: resetToken
          ? {
              email: payload.email,
              token: resetToken.token,
              expiresAt: resetToken.expiresAt
            }
          : null
      });
    } catch (error) {
      next(error);
    }
  }

  async resetPassword(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = resetPasswordSchema.parse(req.body);
      await authService.resetPassword(payload);

      return res.status(200).json({
        success: true,
        message: "Password reset successful"
      });
    } catch (error) {
      next(error);
    }
  }

  async validateToken(req: Request, res: Response, next: NextFunction) {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({
          success: false,
          message: "Authorization token is required"
        });
      }

      const token = authHeader.split(" ")[1];
      const payload = await authService.validateToken(token);

      return res.status(200).json({
        success: true,
        message: "Token is valid",
        data: payload
      });
    } catch (error) {
      next(error);
    }
  }

  async me(req: Request, res: Response, next: NextFunction) {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader?.startsWith("Bearer ")) {
        return res.status(401).json({
          success: false,
          message: "Authorization token is required"
        });
      }

      const token = authHeader.split(" ")[1];
      const user = await authService.getCurrentUser(token);

      return res.status(200).json({
        success: true,
        message: "Current user fetched successfully",
        data: user
      });
    } catch (error) {
      next(error);
    }
  }
}

export const authController = new AuthController();
