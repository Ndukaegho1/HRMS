import { Request, Response, NextFunction } from "express";
import { prescriptionService } from "../services/prescription.service";
import {
  createPrescriptionSchema,
  updatePrescriptionSchema
} from "../validators/prescription.validator";

export class PrescriptionController {
  async createPrescription(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = createPrescriptionSchema.parse(req.body);
      const prescription = await prescriptionService.createPrescription(payload);

      return res.status(201).json({
        success: true,
        message: "Prescription created successfully",
        data: prescription
      });
    } catch (error) {
      next(error);
    }
  }

  async getPrescriptionsByPatientId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const patientId = String(req.params.patientId);
      const prescriptions =
        await prescriptionService.getPrescriptionsByPatientId(patientId);

      return res.status(200).json({
        success: true,
        message: "Prescriptions fetched successfully",
        data: prescriptions
      });
    } catch (error) {
      next(error);
    }
  }

  async getPrescriptionByConsultationId(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const consultationId = String(req.params.consultationId);
      const prescription =
        await prescriptionService.getPrescriptionByConsultationId(consultationId);

      if (!prescription) {
        return res.status(404).json({
          success: false,
          message: "Prescription not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Prescription fetched successfully",
        data: prescription
      });
    } catch (error) {
      next(error);
    }
  }

  async updatePrescription(req: Request, res: Response, next: NextFunction) {
    try {
      const id = String(req.params.id);
      const payload = updatePrescriptionSchema.parse(req.body);

      const prescription = await prescriptionService.updatePrescription(id, payload);

      if (!prescription) {
        return res.status(404).json({
          success: false,
          message: "Prescription not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Prescription updated successfully",
        data: prescription
      });
    } catch (error) {
      next(error);
    }
  }

  async deletePrescription(req: Request, res: Response, next: NextFunction) {
    try {
      const id = String(req.params.id);
      const prescription = await prescriptionService.deletePrescription(id);

      if (!prescription) {
        return res.status(404).json({
          success: false,
          message: "Prescription not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Prescription deleted successfully",
        data: prescription
      });
    } catch (error) {
      next(error);
    }
  }
}

export const prescriptionController = new PrescriptionController();
