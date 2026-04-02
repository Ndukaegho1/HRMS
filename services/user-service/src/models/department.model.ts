import { Document, Schema, model } from "mongoose";
import { IDepartment } from "../types/user.types";

export interface IDepartmentDocument extends IDepartment, Document {}

const departmentSchema = new Schema<IDepartmentDocument>(
  {
    hospitalId: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    name: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    description: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

departmentSchema.index({ hospitalId: 1, name: 1 }, { unique: true });

export const DepartmentModel = model<IDepartmentDocument>(
  "Department",
  departmentSchema
);

