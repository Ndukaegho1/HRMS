import { z } from "zod";

export const createVisitSchema = z.object({
  hospitalId: z.string().min(1, "hospitalId is required"),
  patientId: z.string().min(1, "patientId is required"),
  consultationId: z.string().min(1, "consultationId is required"),
  doctorId: z.string().optional(),
  nurseId: z.string().optional(),
  visitDate: z.coerce.date().optional(),
  symptoms: z.array(z.string()).default([]),
  diagnosis: z.string().optional(),
  notes: z.string().optional(),
  vitals: z
    .object({
      temperature: z.number().optional(),
      bloodPressure: z.string().optional(),
      heartRate: z.number().optional(),
      oxygenSaturation: z.number().optional(),
      respiratoryRate: z.number().optional(),
      weight: z.number().optional(),
      height: z.number().optional()
    })
    .optional(),
  status: z.enum(["pending", "completed"]).optional()
});

export const updateVisitSchema = z.object({
  symptoms: z.array(z.string()).optional(),
  diagnosis: z.string().optional(),
  notes: z.string().optional(),
  vitals: z
    .object({
      temperature: z.number().optional(),
      bloodPressure: z.string().optional(),
      heartRate: z.number().optional(),
      oxygenSaturation: z.number().optional(),
      respiratoryRate: z.number().optional(),
      weight: z.number().optional(),
      height: z.number().optional()
    })
    .optional(),
  status: z.enum(["pending", "completed"]).optional()
});

export type CreateVisitInput = z.infer<typeof createVisitSchema>;
export type UpdateVisitInput = z.infer<typeof updateVisitSchema>;

