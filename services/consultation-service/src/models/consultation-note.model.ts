import { Schema, model, Document } from "mongoose";
import { IConsultationNote } from "../types/consultation.types";

export interface IConsultationNoteDocument extends IConsultationNote, Document {}

const consultationNoteSchema = new Schema<IConsultationNoteDocument>(
  {
    consultationId: {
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
      required: true,
      trim: true
    },
    noteType: {
      type: String,
      enum: ["note", "diagnosis", "instruction"],
      required: true,
      index: true
    },
    content: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

consultationNoteSchema.index({ consultationId: 1, createdAt: -1 });

export const ConsultationNoteModel = model<IConsultationNoteDocument>(
  "ConsultationNote",
  consultationNoteSchema
);

