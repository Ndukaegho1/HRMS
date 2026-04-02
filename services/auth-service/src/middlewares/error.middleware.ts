import { NextFunction, Request, Response } from "express";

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
): Response {
  console.error("Auth service error:", error);

  if (isErrorWithStatus(error)) {
    return res.status(error.status ?? 400).json({
      success: false,
      message: error.message ?? "Authentication error"
    });
  }

  return res.status(400).json({
    success: false,
    message: "Authentication error"
  });
}
