import { NotificationModel } from "../models/notification.model";
import type { CreateNotificationDto } from "../validators/notification.validator";

export const notificationService = {
  create: async (payload: CreateNotificationDto) => {
    return NotificationModel.create(payload);
  },
  list: async (recipientUserId?: string) => {
    return NotificationModel.find({
      ...(recipientUserId ? { recipientUserId } : {})
    }).sort({ createdAt: -1 });
  },
  findById: async (id: string) => {
    return NotificationModel.findById(id);
  },
  markAsRead: async (id: string) => {
    return NotificationModel.findByIdAndUpdate(
      id,
      { $set: { isRead: true } },
      { new: true }
    );
  }
};
