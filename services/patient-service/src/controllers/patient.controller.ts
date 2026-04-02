import { Request, Response, NextFunction } from "express";
import { patientService } from "../services/patient.service";
import {
  createPatientSchema,
  updatePatientSchema
} from "../validators/patient.validator";

export class PatientController {
  async createPatient(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = createPatientSchema.parse(req.body);
      const patient = await patientService.createPatient(payload);

      return res.status(201).json({
        success: true,
        message: "Patient created successfully",
        data: patient
      });
    } catch (error) {
      next(error);
    }
  }

  async getPatients(req: Request, res: Response, next: NextFunction) {
    try {
      const hospitalId = req.query.hospitalId as string;

      const patients = await patientService.getPatientsByHospital(hospitalId);

      return res.status(200).json({
        success: true,
        message: "Patients fetched successfully",
        data: patients
      });
    } catch (error) {
      next(error);
    }
  }

  async getPatientById(req: Request, res: Response, next: NextFunction) {
    try {
      const patientId = String(req.params.patientId);
      const patient = await patientService.getPatientByPatientId(patientId);

      if (!patient) {
        return res.status(404).json({
          success: false,
          message: "Patient not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Patient fetched successfully",
        data: patient
      });
    } catch (error) {
      next(error);
    }
  }

  async updatePatient(req: Request, res: Response, next: NextFunction) {
    try {
      const patientId = String(req.params.patientId);
      const payload = updatePatientSchema.parse(req.body);

      const patient = await patientService.updatePatient(patientId, payload);

      if (!patient) {
        return res.status(404).json({
          success: false,
          message: "Patient not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Patient updated successfully",
        data: patient
      });
    } catch (error) {
      next(error);
    }
  }

  async searchPatients(req: Request, res: Response, next: NextFunction) {
    try {
      const hospitalId = req.query.hospitalId as string;
      const q = req.query.q as string;

      const patients = await patientService.searchPatients(hospitalId, q);

      return res.status(200).json({
        success: true,
        message: "Search completed successfully",
        data: patients
      });
    } catch (error) {
      next(error);
    }
  }
}

export const patientController = new PatientController();
