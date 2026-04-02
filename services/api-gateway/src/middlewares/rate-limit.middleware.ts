import type { NextFunction, Request, Response } from "express";

export const rateLimitMiddleware = (
  _req: Request,
  _res: Response,
  next: NextFunction
) => {
  // Later replace with express-rate-limit or Redis-based limiter
  next();
};
