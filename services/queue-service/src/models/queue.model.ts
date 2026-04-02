import { Schema, model, Document } from "mongoose";
import { IQueueEntry } from "../types/queue.types";

export interface IQueueEntryDocument extends IQueueEntry, Document {}

const queueEntrySchema = new Schema<IQueueEntryDocument>(
  {
    hospitalId: {
      type: String,
      required: true,
      index: true,
      trim: true
    },
    patientId: {
      type: String,
      required: true,
      index: true,
      trim: true
    },
    doctorId: {
      type: String,
      trim: true,
      index: true
    },
    departmentId: {
      type: String,
      trim: true,
      index: true
    },
    assignedBy: {
      type: String,
      required: true,
      trim: true
    },
    priority: {
      type: String,
      enum: ["low", "normal", "urgent"],
      required: true,
      default: "normal",
      index: true
    },
    status: {
      type: String,
      enum: ["waiting", "assigned", "in_consultation", "completed", "cancelled"],
      required: true,
      default: "waiting",
      index: true
    },
    reasonForVisit: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

queueEntrySchema.index({ hospitalId: 1, status: 1, createdAt: 1 });
queueEntrySchema.index({ hospitalId: 1, doctorId: 1, status: 1 });
queueEntrySchema.index({ hospitalId: 1, patientId: 1, createdAt: -1 });

export const QueueEntryModel = model<IQueueEntryDocument>(
  "QueueEntry",
  queueEntrySchema
);
