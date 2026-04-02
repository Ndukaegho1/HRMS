import type { NextFunction, Request, Response } from "express";
import type { ZodSchema } from "zod";

export function validateMiddleware(schema: ZodSchema) {
  return function validate(req: Request, res: Response, next: NextFunction) {
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: parsed.error.flatten()
      });
      return;
    }
    req.body = parsed.data;
    next();
  };
}
