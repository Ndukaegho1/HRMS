export type FileCategory =
  | "lab_result"
  | "scan"
  | "xray"
  | "image"
  | "document"
  | "prescription";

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
  createdAt?: string;
  updatedAt?: string;
}
