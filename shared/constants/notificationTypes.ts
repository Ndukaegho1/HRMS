export const NOTIFICATION_TYPES = [
  "queue_assigned",
  "consultation_started",
  "prescription_ready"
] as const;

export type NotificationType = (typeof NOTIFICATION_TYPES)[number];

