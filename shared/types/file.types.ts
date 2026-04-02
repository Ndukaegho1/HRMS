import type { FileCategory } from "../constants/fileTypes";

export interface PatientFile {
  _id?: string;
  hospitalId: string;
  patientId: string;
  consultationId?: string;
  uploadedBy: string;
  fileName: string;
  originalName: string;
  fileUrl: string;
  publicId: string;
  mimeType: string;
  fileCategory: FileCategory;
  fileSize: number;
  createdAt?: Date;
  updatedAt?: Date;
}

