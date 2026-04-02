export const CONSULTATION_STATUS = {
  WAITING: "waiting",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled"
} as const;

export const CONSULTATION_STATUSES = [
  CONSULTATION_STATUS.WAITING,
  CONSULTATION_STATUS.IN_PROGRESS,
  CONSULTATION_STATUS.COMPLETED,
  CONSULTATION_STATUS.CANCELLED
] as const;

export type ConsultationStatus = (typeof CONSULTATION_STATUSES)[number];
