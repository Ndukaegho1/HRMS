import { Request, Response, NextFunction } from "express";
import { fileService } from "../services/file.service";
import { createPatientFileSchema, fileQueryFiltersSchema } from "../validators/file.validator";

export class FileController {
  async uploadPatientFile(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = createPatientFileSchema.parse(req.body);

      if (!req.file) {
        return res.status(400).json({
          success: false,
          message: "No file uploaded"
        });
      }

      const fileRecord = await fileService.uploadPatientFile(payload, req.file);

      return res.status(201).json({
        success: true,
        message: "File uploaded successfully",
        data: fileRecord
      });
    } catch (error) {
      next(error);
    }
  }

  async getFilesByPatientId(req: Request, res: Response, next: NextFunction) {
    try {
      const patientId = String(req.params.patientId);
      const filters = fileQueryFiltersSchema.parse(req.query);
      const files = await fileService.getFilesByPatientId(patientId, filters);

      return res.status(200).json({
        success: true,
        message: "Patient files fetched successfully",
        data: files
      });
    } catch (error) {
      next(error);
    }
  }

  async getFilesByConsultationId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const consultationId = String(req.params.consultationId);
      const filters = fileQueryFiltersSchema.parse(req.query);
      const files = await fileService.getFilesByConsultationId(consultationId, filters);

      return res.status(200).json({
        success: true,
        message: "Consultation files fetched successfully",
        data: files
      });
    } catch (error) {
      next(error);
    }
  }

  async getFilesByVisitId(req: Request, res: Response, next: NextFunction) {
    try {
      const visitId = String(req.params.visitId);
      const filters = fileQueryFiltersSchema.parse(req.query);
      const files = await fileService.getFilesByVisitId(visitId, filters);

      return res.status(200).json({
        success: true,
        message: "Visit files fetched successfully",
        data: files
      });
    } catch (error) {
      next(error);
    }
  }

  async getFileById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = String(req.params.id);
      const file = await fileService.getFileById(id);

      if (!file) {
        return res.status(404).json({
          success: false,
          message: "File not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "File fetched successfully",
        data: file
      });
    } catch (error) {
      next(error);
    }
  }

  async deleteFile(req: Request, res: Response, next: NextFunction) {
    try {
      const id = String(req.params.id);
      const deletedBy =
        typeof req.query.deletedBy === "string" ? req.query.deletedBy : undefined;
      const file = await fileService.deleteFile(id, deletedBy);

      if (!file) {
        return res.status(404).json({
          success: false,
          message: "File not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "File deleted successfully",
        data: file
      });
    } catch (error) {
      next(error);
    }
  }
}

export const fileController = new FileController();
