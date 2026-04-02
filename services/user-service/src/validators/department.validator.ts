import { z } from "zod";

export const createDepartmentSchema = z.object({
  hospitalId: z.string().min(1, "hospitalId is required"),
  name: z.string().min(2, "name is required"),
  description: z.string().optional()
});

export const updateDepartmentSchema = z.object({
  name: z.string().min(2).optional(),
  description: z.string().optional()
});

export type CreateDepartmentInput = z.infer<typeof createDepartmentSchema>;
export type UpdateDepartmentInput = z.infer<typeof updateDepartmentSchema>;

