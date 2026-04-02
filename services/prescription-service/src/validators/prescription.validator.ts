import { z } from "zod";

const medicationSchema = z.object({
  drugName: z.string().min(1, "drugName is required"),
  dosage: z.string().min(1, "dosage is required"),
  frequency: z.string().min(1, "frequency is required"),
  duration: z.string().min(1, "duration is required"),
  instructions: z.string().optional()
});

export const createPrescriptionSchema = z.object({
  hospitalId: z.string().min(1, "hospitalId is required"),
  patientId: z.string().min(1, "patientId is required"),
  consultationId: z.string().min(1, "consultationId is required"),
  doctorId: z.string().min(1, "doctorId is required"),
  issuedAt: z.coerce.date().optional(),
  notes: z.string().optional(),
  medications: z.array(medicationSchema).min(1, "At least one medication is required")
});

export const updatePrescriptionSchema = z.object({
  notes: z.string().optional(),
  medications: z.array(medicationSchema).min(1).optional()
});

export type CreatePrescriptionInput = z.infer<typeof createPrescriptionSchema>;
export type UpdatePrescriptionInput = z.infer<typeof updatePrescriptionSchema>;
