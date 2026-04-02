import { Schema, model, Document } from "mongoose";
import { IPatientFile } from "../types/file.types";

export interface IPatientFileDocument extends IPatientFile, Document {}

const patientFileSchema = new Schema<IPatientFileDocument>(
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
    consultationId: {
      type: String,
      trim: true,
      index: true
    },
    visitId: {
      type: String,
      trim: true,
      index: true
    },
    uploadedBy: {
      type: String,
      required: true,
      trim: true
    },
    uploaderRole: {
      type: String,
      enum: ["admin", "doctor", "nurse"]
    },
    fileName: {
      type: String,
      required: true,
      trim: true
    },
    originalName: {
      type: String,
      required: true,
      trim: true
    },
    fileUrl: {
      type: String,
      required: true,
      trim: true
    },
    thumbnailUrl: {
      type: String,
      trim: true
    },
    publicId: {
      type: String,
      required: true,
      trim: true
    },
    version: {
      type: String,
      trim: true
    },
    mimeType: {
      type: String,
      required: true,
      trim: true
    },
    extension: {
      type: String,
      trim: true
    },
    fileCategory: {
      type: String,
      enum: ["lab_result", "scan", "xray", "image", "document", "prescription"],
      required: true,
      index: true
    },
    fileSize: {
      type: Number,
      required: true,
      min: 0
    },
    resourceType: {
      type: String,
      enum: ["image", "raw", "video", "auto"],
      required: true,
      default: "auto",
      index: true
    },
    tags: {
      type: [String],
      default: []
    },
    isDeleted: {
      type: Boolean,
      default: false,
      index: true
    },
    deletedAt: {
      type: Date
    },
    deletedBy: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

patientFileSchema.index({ hospitalId: 1, patientId: 1, createdAt: -1 });
patientFileSchema.index({ consultationId: 1, createdAt: -1 });
patientFileSchema.index({ visitId: 1, createdAt: -1 });

export const PatientFileModel = model<IPatientFileDocument>(
  "PatientFile",
  patientFileSchema
);
