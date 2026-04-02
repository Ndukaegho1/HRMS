import type { NextFunction, Response } from "express";
import type { Role } from "../constants/roles";
import type { AuthenticatedRequest } from "./authGuard";

export function roleGuard(allowedRoles: Role[]) {
  return function roleGuardHandler(
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ) {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: "Forbidden"
      });
      return;
    }
    next();
  };
}

