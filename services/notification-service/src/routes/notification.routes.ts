import { Router } from "express";
import { notificationController } from "../controllers/notification.controller";
import { validateMiddleware } from "../middlewares/validate.middleware";
import { createNotificationSchema } from "../validators/notification.validator";

export const notificationRouter = Router();

notificationRouter.post(
  "/",
  validateMiddleware(createNotificationSchema),
  notificationController.create
);
notificationRouter.get("/", notificationController.list);
notificationRouter.patch("/:id/read", notificationController.markAsRead);
notificationRouter.get("/:id", notificationController.getById);
