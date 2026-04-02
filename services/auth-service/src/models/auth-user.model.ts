import { Document, Schema, model } from "mongoose";
import { IAuthUser } from "../types/auth.types";

export interface IAuthUserDocument extends IAuthUser, Document {}

const authUserSchema = new Schema<IAuthUserDocument>(
  {
    userId: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      index: true
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true
    },
    passwordHash: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["admin", "doctor", "nurse"],
      required: true,
      index: true
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true
    },
    lastLoginAt: {
      type: Date
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

export const AuthUserModel = model<IAuthUserDocument>("AuthUser", authUserSchema);

