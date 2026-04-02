import { z } from "zod";

export const createUserSchema = z.object({
  userId: z.string().min(1, "userId is required"),
  hospitalId: z.string().min(1, "hospitalId is required"),
  fullName: z.string().min(2, "fullName is required"),
  email: z.string().email("Valid email is required"),
  phoneNumber: z.string().min(1, "phoneNumber is required"),
  role: z.enum(["admin", "doctor", "nurse"]),
  gender: z.enum(["male", "female", "other"]).optional(),
  departmentId: z.string().optional(),
  specialization: z.string().optional(),
  licenseNumber: z.string().optional(),
  profilePhotoUrl: z.string().url().optional()
});

export const updateUserSchema = z.object({
  fullName: z.string().min(2).optional(),
  phoneNumber: z.string().optional(),
  gender: z.enum(["male", "female", "other"]).optional(),
  departmentId: z.string().optional(),
  specialization: z.string().optional(),
  licenseNumber: z.string().optional(),
  isActive: z.boolean().optional(),
  isOnline: z.boolean().optional(),
  profilePhotoUrl: z.string().url().optional()
});

export const updateAvailabilitySchema = z.object({
  isOnline: z.boolean()
});

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
export type UpdateAvailabilityInput = z.infer<typeof updateAvailabilitySchema>;
