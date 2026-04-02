import { Request, Response, NextFunction } from "express";
import { visitService } from "../services/visit.service";
import { createVisitSchema, updateVisitSchema } from "../validators/visit.validator";

export class VisitController {
  async createVisit(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = createVisitSchema.parse(req.body);
      const visit = await visitService.createVisit(payload);

      return res.status(201).json({
        success: true,
        message: "Visit created successfully",
        data: visit
      });
    } catch (error) {
      next(error);
    }
  }

  async getVisitsByPatientId(req: Request, res: Response, next: NextFunction) {
    try {
      const patientId = String(req.params.patientId);
      const visits = await visitService.getVisitsByPatientId(patientId);

      return res.status(200).json({
        success: true,
        message: "Visits fetched successfully",
        data: visits
      });
    } catch (error) {
      next(error);
    }
  }

  async getVisitByConsultationId(req: Request, res: Response, next: NextFunction) {
    try {
      const consultationId = String(req.params.consultationId);
      const visit = await visitService.getVisitByConsultationId(consultationId);

      if (!visit) {
        return res.status(404).json({
          success: false,
          message: "Visit not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Visit fetched successfully",
        data: visit
      });
    } catch (error) {
      next(error);
    }
  }

  async updateVisit(req: Request, res: Response, next: NextFunction) {
    try {
      const consultationId = String(req.params.consultationId);
      const payload = updateVisitSchema.parse(req.body);

      const visit = await visitService.updateVisit(consultationId, payload);

      if (!visit) {
        return res.status(404).json({
          success: false,
          message: "Visit not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Visit updated successfully",
        data: visit
      });
    } catch (error) {
      next(error);
    }
  }
}

export const visitController = new VisitController();
