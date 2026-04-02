import { z } from "zod";

const fileCategorySchema = z.enum([
  "lab_result",
  "scan",
  "xray",
  "image",
  "document",
  "prescription"
]);

const tagsSchema = z.preprocess((value) => {
  if (Array.isArray(value)) {
    return value;
  }

  if (typeof value === "string") {
    const trimmed = value.trim();
    if (!trimmed) {
      return undefined;
    }

    try {
      const parsed = JSON.parse(trimmed);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    } catch {
      return trimmed
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);
    }
  }

  return undefined;
}, z.array(z.string().min(1)).max(20).optional());

export const createPatientFileSchema = z.object({
  hospitalId: z.string().min(1, "hospitalId is required"),
  patientId: z.string().min(1, "patientId is required"),
  consultationId: z.string().optional(),
  visitId: z.string().optional(),
  uploadedBy: z.string().min(1, "uploadedBy is required"),
  uploaderRole: z.enum(["admin", "doctor", "nurse"]).optional(),
  fileCategory: fileCategorySchema,
  tags: tagsSchema
});

export type CreatePatientFileInput = z.infer<typeof createPatientFileSchema>;

export const fileQueryFiltersSchema = z.object({
  fileCategory: fileCategorySchema.optional(),
  fromDate: z.coerce.date().optional(),
  toDate: z.coerce.date().optional()
});

export type FileQueryFiltersInput = z.infer<typeof fileQueryFiltersSchema>;
