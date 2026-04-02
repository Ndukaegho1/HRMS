import type { NextFunction, Request, Response } from "express";

type ErrorWithStatus = {
  status?: number;
  message?: string;
};

const isErrorWithStatus = (error: unknown): error is ErrorWithStatus =>
  typeof error === "object" && error !== null;

export function errorMiddleware(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  console.error("User service error:", error);

  if (isErrorWithStatus(error)) {
    return res.status(error.status ?? 400).json({
      success: false,
      message: error.message ?? "User service error"
    });
  }

  return res.status(400).json({
    success: false,
    message: "User service error"
  });
}
