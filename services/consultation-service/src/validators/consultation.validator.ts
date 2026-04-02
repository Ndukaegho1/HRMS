import { z } from "zod";

export const createConsultationSchema = z.object({
  hospitalId: z.string().min(1, "hospitalId is required"),
  patientId: z.string().min(1, "patientId is required"),
  doctorId: z.string().min(1, "doctorId is required"),
  nurseId: z.string().optional(),
  departmentId: z.string().optional(),
  queueId: z.string().optional(),
  consultationType: z.enum(["remote", "onsite"]).optional(),
  videoProvider: z.enum(["agora", "twilio"]).optional(),
  videoSessionId: z.string().optional()
});

export const updateConsultationStatusSchema = z.object({
  status: z.enum(["waiting", "in_progress", "completed", "cancelled"])
});

export const startConsultationSchema = z.object({
  startedAt: z.coerce.date().optional(),
  videoProvider: z.enum(["agora", "twilio"]).optional(),
  videoSessionId: z.string().optional()
});

export const endConsultationSchema = z.object({
  endedAt: z.coerce.date().optional(),
  summary: z.string().optional()
});

export const updateConsultationSummarySchema = z.object({
  summary: z.string().min(1, "summary is required")
});

export const createConsultationNoteSchema = z.object({
  consultationId: z.string().min(1, "consultationId is required"),
  patientId: z.string().min(1, "patientId is required"),
  doctorId: z.string().min(1, "doctorId is required"),
  noteType: z.enum(["note", "diagnosis", "instruction"]),
  content: z.string().min(1, "content is required")
});

export type CreateConsultationInput = z.infer<typeof createConsultationSchema>;
export type UpdateConsultationStatusInput = z.infer<typeof updateConsultationStatusSchema>;
export type StartConsultationInput = z.infer<typeof startConsultationSchema>;
export type EndConsultationInput = z.infer<typeof endConsultationSchema>;
export type UpdateConsultationSummaryInput = z.infer<typeof updateConsultationSummarySchema>;
export type CreateConsultationNoteInput = z.infer<typeof createConsultationNoteSchema>;
