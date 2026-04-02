import { Schema, model } from "mongoose";
import type { Notification } from "@hrcs/shared";

const notificationSchema = new Schema<Notification>(
  {
    hospitalId: { type: String, required: true, index: true },
    recipientUserId: { type: String, required: true, index: true },
    type: {
      type: String,
      enum: ["queue_assigned", "consultation_started", "prescription_ready"],
      required: true
    },
    title: { type: String, required: true },
    message: { type: String, required: true },
    relatedEntityType: {
      type: String,
      enum: ["patient", "consultation", "queue", "prescription"]
    },
    relatedEntityId: { type: String },
    isRead: { type: Boolean, default: false }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

notificationSchema.index({ recipientUserId: 1, isRead: 1, createdAt: -1 });

export const NotificationModel = model<Notification>(
  "Notification",
  notificationSchema
);
