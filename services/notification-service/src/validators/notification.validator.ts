import { z } from "zod";

export const createNotificationSchema = z.object({
  hospitalId: z.string().min(1),
  recipientUserId: z.string().min(1),
  type: z.enum(["queue_assigned", "consultation_started", "prescription_ready"]),
  title: z.string().min(1),
  message: z.string().min(1),
  relatedEntityType: z.enum(["patient", "consultation", "queue", "prescription"]).optional(),
  relatedEntityId: z.string().optional()
});

export type CreateNotificationDto = z.infer<typeof createNotificationSchema>;
