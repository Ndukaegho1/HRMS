import { Schema, model, Document } from "mongoose";
import { IVisit, IVisitVitals } from "../types/patient.types";

export interface IVisitDocument extends IVisit, Document {}

const visitVitalsSchema = new Schema<IVisitVitals>(
  {
    temperature: { type: Number },
    bloodPressure: { type: String, trim: true },
    heartRate: { type: Number },
    oxygenSaturation: { type: Number },
    respiratoryRate: { type: Number },
    weight: { type: Number },
    height: { type: Number }
  },
  {
    _id: false
  }
);

const visitSchema = new Schema<IVisitDocument>(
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
      required: true,
      index: true,
      trim: true
    },
    doctorId: {
      type: String,
      trim: true
    },
    nurseId: {
      type: String,
      trim: true
    },
    visitDate: {
      type: Date,
      required: true,
      default: Date.now,
      index: true
    },
    symptoms: {
      type: [String],
      default: []
    },
    diagnosis: {
      type: String,
      trim: true
    },
    notes: {
      type: String,
      trim: true
    },
    vitals: {
      type: visitVitalsSchema,
      default: {}
    },
    status: {
      type: String,
      enum: ["pending", "completed"],
      required: true,
      default: "pending",
      index: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

visitSchema.index({ hospitalId: 1, patientId: 1, visitDate: -1 });

export const VisitModel = model<IVisitDocument>("Visit", visitSchema);

