export type FileCategory =
  | "lab_result"
  | "scan"
  | "xray"
  | "image"
  | "document"
  | "prescription";

export type UploaderRole = "admin" | "doctor" | "nurse";
export type FileResourceType = "image" | "raw" | "video" | "auto";

export interface IPatientFile {
  hospitalId: string;
  patientId: string;
  consultationId?: string;
  visitId?: string;
  uploadedBy: string;
  uploaderRole?: UploaderRole;
  fileName: string;
  originalName: string;
  fileUrl: string;
  thumbnailUrl?: string;
  publicId: string;
  version?: string;
  mimeType: string;
  extension?: string;
  fileCategory: FileCategory;
  fileSize: number;
  resourceType: FileResourceType;
  tags?: string[];
  isDeleted?: boolean;
  deletedAt?: Date;
  deletedBy?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreatePatientFileDto {
  hospitalId: string;
  patientId: string;
  consultationId?: string;
  visitId?: string;
  uploadedBy: string;
  uploaderRole?: UploaderRole;
  fileName: string;
  originalName: string;
  fileUrl: string;
  thumbnailUrl?: string;
  publicId: string;
  version?: string;
  mimeType: string;
  extension?: string;
  fileCategory: FileCategory;
  fileSize: number;
  resourceType: FileResourceType;
  tags?: string[];
}

export interface FileQueryFilters {
  fileCategory?: FileCategory;
  fromDate?: Date;
  toDate?: Date;
}
