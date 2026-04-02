import { Request, Response, NextFunction } from "express";
import { consultationService } from "../services/consultation.service";
import {
  createConsultationSchema,
  updateConsultationStatusSchema,
  startConsultationSchema,
  endConsultationSchema,
  updateConsultationSummarySchema,
  createConsultationNoteSchema
} from "../validators/consultation.validator";

export class ConsultationController {
  async createConsultation(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = createConsultationSchema.parse(req.body);
      const consultation = await consultationService.createConsultation(payload);

      return res.status(201).json({
        success: true,
        message: "Consultation created successfully",
        data: consultation
      });
    } catch (error) {
      next(error);
    }
  }

  async getConsultations(req: Request, res: Response, next: NextFunction) {
    try {
      const hospitalId = req.query.hospitalId as string;
      const doctorId = req.query.doctorId as string | undefined;

      const consultations = doctorId
        ? await consultationService.getConsultationsByDoctorId(doctorId)
        : await consultationService.getConsultationsByHospital(hospitalId);

      return res.status(200).json({
        success: true,
        message: "Consultations fetched successfully",
        data: consultations
      });
    } catch (error) {
      next(error);
    }
  }

  async getConsultationById(req: Request, res: Response, next: NextFunction) {
    try {
      const consultationId = String(req.params.consultationId);
      const consultation =
        await consultationService.getConsultationByConsultationId(consultationId);

      if (!consultation) {
        return res.status(404).json({
          success: false,
          message: "Consultation not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Consultation fetched successfully",
        data: consultation
      });
    } catch (error) {
      next(error);
    }
  }

  async startConsultation(req: Request, res: Response, next: NextFunction) {
    try {
      const consultationId = String(req.params.consultationId);
      const payload = startConsultationSchema.parse(req.body);

      const consultation = await consultationService.startConsultation(
        consultationId,
        payload
      );

      if (!consultation) {
        return res.status(404).json({
          success: false,
          message: "Consultation not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Consultation started successfully",
        data: consultation
      });
    } catch (error) {
      next(error);
    }
  }

  async endConsultation(req: Request, res: Response, next: NextFunction) {
    try {
      const consultationId = String(req.params.consultationId);
      const payload = endConsultationSchema.parse(req.body);

      const consultation = await consultationService.endConsultation(
        consultationId,
        payload
      );

      if (!consultation) {
        return res.status(404).json({
          success: false,
          message: "Consultation not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Consultation ended successfully",
        data: consultation
      });
    } catch (error) {
      next(error);
    }
  }

  async updateConsultationStatus(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const consultationId = String(req.params.consultationId);
      const payload = updateConsultationStatusSchema.parse(req.body);

      const consultation = await consultationService.updateConsultationStatus(
        consultationId,
        payload
      );

      if (!consultation) {
        return res.status(404).json({
          success: false,
          message: "Consultation not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Consultation status updated successfully",
        data: consultation
      });
    } catch (error) {
      next(error);
    }
  }

  async updateConsultationSummary(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const consultationId = String(req.params.consultationId);
      const payload = updateConsultationSummarySchema.parse(req.body);

      const consultation = await consultationService.updateConsultationSummary(
        consultationId,
        payload
      );

      if (!consultation) {
        return res.status(404).json({
          success: false,
          message: "Consultation not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Consultation summary updated successfully",
        data: consultation
      });
    } catch (error) {
      next(error);
    }
  }

  async createConsultationNote(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const payload = createConsultationNoteSchema.parse(req.body);
      const note = await consultationService.createConsultationNote(payload);

      return res.status(201).json({
        success: true,
        message: "Consultation note created successfully",
        data: note
      });
    } catch (error) {
      next(error);
    }
  }

  async getConsultationNotes(req: Request, res: Response, next: NextFunction) {
    try {
      const consultationId = String(req.params.consultationId);
      const notes = await consultationService.getConsultationNotes(consultationId);

      return res.status(200).json({
        success: true,
        message: "Consultation notes fetched successfully",
        data: notes
      });
    } catch (error) {
      next(error);
    }
  }
}

export const consultationController = new ConsultationController();
