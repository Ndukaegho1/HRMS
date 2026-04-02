import { Schema, model, Document } from "mongoose";
import { IPrescription, IMedication } from "../types/prescription.types";

export interface IPrescriptionDocument extends IPrescription, Document {}

const medicationSchema = new Schema<IMedication>(
  {
    drugName: {
      type: String,
      required: true,
      trim: true
    },
    dosage: {
      type: String,
      required: true,
      trim: true
    },
    frequency: {
      type: String,
      required: true,
      trim: true
    },
    duration: {
      type: String,
      required: true,
      trim: true
    },
    instructions: {
      type: String,
      trim: true
    }
  },
  {
    _id: false
  }
);

const prescriptionSchema = new Schema<IPrescriptionDocument>(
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
      trim: true
    },
    doctorId: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    issuedAt: {
      type: Date,
      required: true,
      default: Date.now
    },
    notes: {
      type: String,
      trim: true
    },
    medications: {
      type: [medicationSchema],
      required: true,
      validate: {
        validator: (value: IMedication[]) => Array.isArray(value) && value.length > 0,
        message: "At least one medication is required."
      }
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

prescriptionSchema.index({ hospitalId: 1, patientId: 1, createdAt: -1 });
prescriptionSchema.index({ consultationId: 1 }, { unique: true });

export const PrescriptionModel = model<IPrescriptionDocument>(
  "Prescription",
  prescriptionSchema
);
