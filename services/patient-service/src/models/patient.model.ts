import { Schema, model, Document } from "mongoose";
import { IPatient } from "../types/patient.types";

export interface IPatientDocument extends IPatient, Document {}

const patientSchema = new Schema<IPatientDocument>(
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
      unique: true,
      index: true,
      trim: true
    },
    fullName: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    dateOfBirth: {
      type: Date
    },
    age: {
      type: Number,
      min: 0
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"],
      required: true
    },
    phoneNumber: {
      type: String,
      trim: true
    },
    address: {
      type: String,
      trim: true
    },
    maritalStatus: {
      type: String,
      trim: true
    },
    bloodGroup: {
      type: String,
      trim: true
    },
    genotype: {
      type: String,
      trim: true
    },
    emergencyContactName: {
      type: String,
      trim: true
    },
    emergencyContactPhone: {
      type: String,
      trim: true
    },
    allergies: {
      type: [String],
      default: []
    },
    chronicConditions: {
      type: [String],
      default: []
    },
    createdBy: {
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

patientSchema.index({ hospitalId: 1, fullName: 1 });
patientSchema.index({ hospitalId: 1, patientId: 1 });

export const PatientModel = model<IPatientDocument>("Patient", patientSchema);
