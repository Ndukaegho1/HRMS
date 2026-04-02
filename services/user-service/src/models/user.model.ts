import { Schema, model, Document } from "mongoose";
import { IUser } from "../types/user.types";

export interface IUserDocument extends IUser, Document {}

const userSchema = new Schema<IUserDocument>(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true
    },
    hospitalId: {
      type: String,
      required: true,
      index: true,
      trim: true
    },
    fullName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    phoneNumber: {
      type: String,
      required: true,
      trim: true
    },
    role: {
      type: String,
      enum: ["admin", "doctor", "nurse"],
      required: true,
      index: true
    },
    gender: {
      type: String,
      enum: ["male", "female", "other"]
    },
    departmentId: {
      type: String,
      trim: true
    },
    specialization: {
      type: String,
      trim: true
    },
    licenseNumber: {
      type: String,
      trim: true
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true
    },
    isOnline: {
      type: Boolean,
      default: false,
      index: true
    },
    profilePhotoUrl: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

userSchema.index({ hospitalId: 1, role: 1 });
userSchema.index({ hospitalId: 1, fullName: 1 });
userSchema.index({ hospitalId: 1, email: 1 });

export const UserModel = model<IUserDocument>("User", userSchema);
