import type { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/errors";

export function errorMiddleware(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const statusCode = error instanceof AppError ? error.statusCode : 500;
  const message = error instanceof Error ? error.message : "Internal server error";
  res.status(statusCode).json({
    success: false,
    message
  });
}
