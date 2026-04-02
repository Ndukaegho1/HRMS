import { Schema, model, Document } from "mongoose";
import { IConsultation } from "../types/consultation.types";

export interface IConsultationDocument extends IConsultation, Document {}

const consultationSchema = new Schema<IConsultationDocument>(
  {
    hospitalId: {
      type: String,
      required: true,
      index: true,
      trim: true
    },
    consultationId: {
      type: String,
      required: true,
      unique: true,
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
      required: true,
      index: true,
      trim: true
    },
    nurseId: {
      type: String,
      trim: true
    },
    departmentId: {
      type: String,
      trim: true
    },
    queueId: {
      type: String,
      trim: true
    },
    status: {
      type: String,
      enum: ["waiting", "in_progress", "completed", "cancelled"],
      required: true,
      default: "waiting",
      index: true
    },
    consultationType: {
      type: String,
      enum: ["remote", "onsite"],
      required: true,
      default: "remote"
    },
    startedAt: {
      type: Date
    },
    endedAt: {
      type: Date
    },
    videoProvider: {
      type: String,
      enum: ["agora", "twilio"]
    },
    videoSessionId: {
      type: String,
      trim: true
    },
    summary: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

consultationSchema.index({ hospitalId: 1, doctorId: 1, status: 1 });
consultationSchema.index({ hospitalId: 1, patientId: 1, createdAt: -1 });

export const ConsultationModel = model<IConsultationDocument>(
  "Consultation",
  consultationSchema
);
