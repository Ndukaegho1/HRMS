import bcrypt from "bcryptjs";

export const comparePassword = async (
  plainPassword: string,
  passwordHash: string
): Promise<boolean> => bcrypt.compare(plainPassword, passwordHash);

