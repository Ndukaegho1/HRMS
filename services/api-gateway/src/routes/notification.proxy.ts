import { Router } from "express";
import { services } from "../config/services";
import { authMiddleware } from "../middlewares/auth.middleware";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  authMiddleware,
  buildServiceProxy(services.notification, "^/", "/api/v1/notifications/")
);

export default router;
