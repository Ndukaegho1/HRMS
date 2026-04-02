import { z } from "zod";

export const createQueueEntrySchema = z.object({
  hospitalId: z.string().min(1, "hospitalId is required"),
  patientId: z.string().min(1, "patientId is required"),
  doctorId: z.string().optional(),
  departmentId: z.string().optional(),
  assignedBy: z.string().min(1, "assignedBy is required"),
  priority: z.enum(["low", "normal", "urgent"]).optional(),
  reasonForVisit: z.string().optional()
});

export const assignDoctorSchema = z.object({
  doctorId: z.string().min(1, "doctorId is required")
});

export const updateQueueStatusSchema = z.object({
  status: z.enum([
    "waiting",
    "assigned",
    "in_consultation",
    "completed",
    "cancelled"
  ])
});

export type CreateQueueEntryInput = z.infer<typeof createQueueEntrySchema>;
export type AssignDoctorInput = z.infer<typeof assignDoctorSchema>;
export type UpdateQueueStatusInput = z.infer<typeof updateQueueStatusSchema>;
