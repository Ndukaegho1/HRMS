import type { NextFunction, Request, Response } from "express";

export const authMiddleware = (
  req: Request,
  _res: Response,
  next: NextFunction
) => {
  // Later:
  // 1. Read Authorization header
  // 2. Validate token via auth-service
  // 3. Attach user to request
  void req;
  next();
};
