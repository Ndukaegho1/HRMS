import type { Request, Response, NextFunction } from "express";
import { notificationService } from "../services/notification.service";

export const notificationController = {
  create: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data = await notificationService.create(req.body);
      res.status(201).json({ success: true, message: "Notification created", data });
    } catch (error) {
      next(error);
    }
  },
  list: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const recipientUserId =
        typeof req.query.recipientUserId === "string"
          ? req.query.recipientUserId
          : undefined;
      const data = await notificationService.list(recipientUserId);
      res.json({ success: true, message: "Notification list", data });
    } catch (error) {
      next(error);
    }
  },
  getById: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const data = await notificationService.findById(id);
      if (!data) {
        res.status(404).json({ success: false, message: "Notification not found" });
        return;
      }
      res.json({ success: true, message: "Notification found", data });
    } catch (error) {
      next(error);
    }
  },
  markAsRead: async (req: Request, res: Response, next: NextFunction) => {
    try {
      const id = String(req.params.id);
      const data = await notificationService.markAsRead(id);
      if (!data) {
        res.status(404).json({ success: false, message: "Notification not found" });
        return;
      }
      res.json({ success: true, message: "Notification marked as read", data });
    } catch (error) {
      next(error);
    }
  }
};
