import { Document, Schema, model } from "mongoose";
import { IPasswordResetToken } from "../types/auth.types";

export interface IPasswordResetTokenDocument
  extends IPasswordResetToken,
    Document {}

const passwordResetTokenSchema = new Schema<IPasswordResetTokenDocument>(
  {
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      index: true
    },
    token: {
      type: String,
      required: true,
      unique: true,
      index: true
    },
    expiresAt: {
      type: Date,
      required: true,
      index: true
    },
    used: {
      type: Boolean,
      default: false,
      index: true
    }
  },
  {
    timestamps: { createdAt: true, updatedAt: false },
    versionKey: false
  }
);

export const PasswordResetTokenModel = model<IPasswordResetTokenDocument>(
  "PasswordResetToken",
  passwordResetTokenSchema
);

