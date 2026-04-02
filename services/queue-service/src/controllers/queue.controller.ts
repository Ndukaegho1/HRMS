import { Request, Response, NextFunction } from "express";
import { queueService } from "../services/queue.service";
import {
  createQueueEntrySchema,
  assignDoctorSchema,
  updateQueueStatusSchema
} from "../validators/queue.validator";

export class QueueController {
  async createQueueEntry(req: Request, res: Response, next: NextFunction) {
    try {
      const payload = createQueueEntrySchema.parse(req.body);
      const entry = await queueService.createQueueEntry(payload);

      return res.status(201).json({
        success: true,
        message: "Patient added to queue successfully",
        data: entry
      });
    } catch (error) {
      next(error);
    }
  }

  async getQueue(req: Request, res: Response, next: NextFunction) {
    try {
      const hospitalId = req.query.hospitalId as string;
      const doctorId = req.query.doctorId as string | undefined;

      const queue = doctorId
        ? await queueService.getQueueByDoctor(doctorId)
        : await queueService.getQueueByHospital(hospitalId);

      return res.status(200).json({
        success: true,
        message: "Queue fetched successfully",
        data: queue
      });
    } catch (error) {
      next(error);
    }
  }

  async getQueueEntryById(req: Request, res: Response, next: NextFunction) {
    try {
      const id = String(req.params.id);
      const entry = await queueService.getQueueEntryById(id);

      if (!entry) {
        return res.status(404).json({
          success: false,
          message: "Queue entry not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Queue entry fetched successfully",
        data: entry
      });
    } catch (error) {
      next(error);
    }
  }

  async assignDoctor(req: Request, res: Response, next: NextFunction) {
    try {
      const id = String(req.params.id);
      const payload = assignDoctorSchema.parse(req.body);

      const entry = await queueService.assignDoctor(id, payload);

      if (!entry) {
        return res.status(404).json({
          success: false,
          message: "Queue entry not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Doctor assigned successfully",
        data: entry
      });
    } catch (error) {
      next(error);
    }
  }

  async updateQueueStatus(req: Request, res: Response, next: NextFunction) {
    try {
      const id = String(req.params.id);
      const payload = updateQueueStatusSchema.parse(req.body);

      const entry = await queueService.updateQueueStatus(id, payload);

      if (!entry) {
        return res.status(404).json({
          success: false,
          message: "Queue entry not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Queue status updated successfully",
        data: entry
      });
    } catch (error) {
      next(error);
    }
  }

  async removeQueueEntry(req: Request, res: Response, next: NextFunction) {
    try {
      const id = String(req.params.id);
      const entry = await queueService.removeQueueEntry(id);

      if (!entry) {
        return res.status(404).json({
          success: false,
          message: "Queue entry not found"
        });
      }

      return res.status(200).json({
        success: true,
        message: "Queue entry removed successfully",
        data: entry
      });
    } catch (error) {
      next(error);
    }
  }
}

export const queueController = new QueueController();
