export const QUEUE_STATUS = {
  WAITING: "waiting",
  ASSIGNED: "assigned",
  IN_CONSULTATION: "in_consultation",
  COMPLETED: "completed",
  CANCELLED: "cancelled"
} as const;

export const QUEUE_STATUSES = [
  QUEUE_STATUS.WAITING,
  QUEUE_STATUS.ASSIGNED,
  QUEUE_STATUS.IN_CONSULTATION,
  QUEUE_STATUS.COMPLETED,
  QUEUE_STATUS.CANCELLED
] as const;

export type QueueStatus = (typeof QUEUE_STATUSES)[number];

export const QUEUE_PRIORITY = {
  LOW: "low",
  NORMAL: "normal",
  URGENT: "urgent"
} as const;

export const QUEUE_PRIORITIES = [
  QUEUE_PRIORITY.LOW,
  QUEUE_PRIORITY.NORMAL,
  QUEUE_PRIORITY.URGENT
] as const;

export type QueuePriority = (typeof QUEUE_PRIORITIES)[number];
