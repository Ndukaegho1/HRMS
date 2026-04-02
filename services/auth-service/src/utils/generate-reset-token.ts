import crypto from "crypto";

export const generateResetToken = (): string =>
  crypto.randomBytes(32).toString("hex");

