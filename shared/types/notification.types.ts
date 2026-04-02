import type { NotificationType } from "../constants/notificationTypes";

export interface Notification {
  _id?: string;
  hospitalId: string;
  recipientUserId: string;
  type: NotificationType;
  title: string;
  message: string;
  relatedEntityType?: "patient" | "consultation" | "queue" | "prescription";
  relatedEntityId?: string;
  isRead: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

