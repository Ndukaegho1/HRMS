import { FilterQuery } from "mongoose";
import { PatientFileModel, IPatientFileDocument } from "../models/file.model";
import { cloudinaryService } from "./cloudinary.service";
import { CreatePatientFileInput, FileQueryFiltersInput } from "../validators/file.validator";
import { AppError } from "../utils/errors";

const ALLOWED_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  "text/plain",
  "application/zip",
  "application/x-zip-compressed"
]);

export class FileService {
  private ensureAllowedFile(file: Express.Multer.File) {
    const isImage = file.mimetype.startsWith("image/");
    if (!isImage && !ALLOWED_MIME_TYPES.has(file.mimetype)) {
      throw new AppError("Unsupported file type", 400);
    }
  }

  private getFolderPath(payload: CreatePatientFileInput): string {
    const base = `hospital-system/${payload.hospitalId}/patients/${payload.patientId}`;

    if (payload.consultationId) {
      return `${base}/consultations/${payload.consultationId}/${payload.fileCategory}`;
    }

    if (payload.visitId) {
      return `${base}/visits/${payload.visitId}/${payload.fileCategory}`;
    }

    return `${base}/${payload.fileCategory}`;
  }

  private getExtension(fileName: string): string | undefined {
    const index = fileName.lastIndexOf(".");
    if (index < 0 || index === fileName.length - 1) {
      return undefined;
    }
    return fileName.slice(index + 1).toLowerCase();
  }

  private buildBaseFilters(
    filters?: FileQueryFiltersInput
  ): FilterQuery<IPatientFileDocument> {
    const query: FilterQuery<IPatientFileDocument> = {
      isDeleted: { $ne: true }
    };

    if (filters?.fileCategory) {
      query.fileCategory = filters.fileCategory;
    }

    if (filters?.fromDate || filters?.toDate) {
      query.createdAt = {
        ...(filters.fromDate ? { $gte: filters.fromDate } : {}),
        ...(filters.toDate ? { $lte: filters.toDate } : {})
      };
    }

    return query;
  }

  async uploadPatientFile(
    payload: CreatePatientFileInput,
    file: Express.Multer.File
  ): Promise<IPatientFileDocument> {
    this.ensureAllowedFile(file);

    const folder = this.getFolderPath(payload);

    const uploaded = await cloudinaryService.uploadBuffer(file.buffer, {
      folder,
      resourceType: "auto",
      tags: payload.tags
    });

    const resourceType =
      uploaded.resource_type === "image" ||
      uploaded.resource_type === "raw" ||
      uploaded.resource_type === "video"
        ? uploaded.resource_type
        : "auto";

    const patientFile = await PatientFileModel.create({
      hospitalId: payload.hospitalId,
      patientId: payload.patientId,
      consultationId: payload.consultationId,
      visitId: payload.visitId,
      uploadedBy: payload.uploadedBy,
      uploaderRole: payload.uploaderRole,
      fileName: `${uploaded.original_filename}`,
      originalName: file.originalname,
      fileUrl: uploaded.secure_url,
      thumbnailUrl: resourceType === "image" ? uploaded.secure_url : undefined,
      publicId: uploaded.public_id,
      version: uploaded.version ? String(uploaded.version) : undefined,
      mimeType: file.mimetype,
      extension: this.getExtension(file.originalname),
      fileCategory: payload.fileCategory,
      fileSize: file.size,
      resourceType,
      tags: payload.tags ?? []
    });

    return patientFile;
  }

  async getFilesByPatientId(
    patientId: string,
    filters?: FileQueryFiltersInput
  ): Promise<IPatientFileDocument[]> {
    const base = this.buildBaseFilters(filters);

    return PatientFileModel.find({
      ...base,
      patientId
    })
      .sort({ createdAt: -1 })
      .lean<IPatientFileDocument[]>();
  }

  async getFilesByConsultationId(
    consultationId: string,
    filters?: FileQueryFiltersInput
  ): Promise<IPatientFileDocument[]> {
    const base = this.buildBaseFilters(filters);

    return PatientFileModel.find({
      ...base,
      consultationId
    })
      .sort({ createdAt: -1 })
      .lean<IPatientFileDocument[]>();
  }

  async getFilesByVisitId(
    visitId: string,
    filters?: FileQueryFiltersInput
  ): Promise<IPatientFileDocument[]> {
    const base = this.buildBaseFilters(filters);

    return PatientFileModel.find({
      ...base,
      visitId
    })
      .sort({ createdAt: -1 })
      .lean<IPatientFileDocument[]>();
  }

  async getFileById(id: string): Promise<IPatientFileDocument | null> {
    return PatientFileModel.findOne({ _id: id, isDeleted: { $ne: true } }).lean<
      IPatientFileDocument | null
    >();
  }

  async deleteFile(
    id: string,
    deletedBy?: string
  ): Promise<IPatientFileDocument | null> {
    const file = await PatientFileModel.findOne({ _id: id, isDeleted: { $ne: true } });

    if (!file) {
      return null;
    }

    if (file.publicId) {
      const resourceType =
        file.resourceType === "image" || file.resourceType === "video" ? file.resourceType : "raw";
      await cloudinaryService.destroy(file.publicId, resourceType).catch(async () => {
        await cloudinaryService.deleteFile(file.publicId);
      });
    }

    file.isDeleted = true;
    file.deletedAt = new Date();
    if (deletedBy) {
      file.deletedBy = deletedBy;
    }
    await file.save();

    return file.toObject() as IPatientFileDocument;
  }
}

export const fileService = new FileService();
