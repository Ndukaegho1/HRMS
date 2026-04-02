import { z } from "zod";

export const createPatientSchema = z.object({
  hospitalId: z.string().min(1, "hospitalId is required"),
  fullName: z.string().min(2, "Full name is required"),
  gender: z.enum(["male", "female", "other"]),
  phoneNumber: z.string().optional(),
  address: z.string().optional(),
  age: z.number().int().min(0).optional(),
  dateOfBirth: z.coerce.date().optional(),
  maritalStatus: z.string().optional(),
  bloodGroup: z.string().optional(),
  genotype: z.string().optional(),
  emergencyContactName: z.string().optional(),
  emergencyContactPhone: z.string().optional(),
  allergies: z.array(z.string()).optional(),
  chronicConditions: z.array(z.string()).optional(),
  createdBy: z.string().min(1, "createdBy is required")
});

export const updatePatientSchema = z.object({
  fullName: z.string().min(2).optional(),
  phoneNumber: z.string().optional(),
  address: z.string().optional(),
  maritalStatus: z.string().optional(),
  bloodGroup: z.string().optional(),
  genotype: z.string().optional(),
  emergencyContactName: z.string().optional(),
  emergencyContactPhone: z.string().optional(),
  allergies: z.array(z.string()).optional(),
  chronicConditions: z.array(z.string()).optional()
});

export type CreatePatientInput = z.infer<typeof createPatientSchema>;
export type UpdatePatientInput = z.infer<typeof updatePatientSchema>;

