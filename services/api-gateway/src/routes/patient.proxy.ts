import { Router } from "express";
import { services } from "../config/services";
import { authMiddleware } from "../middlewares/auth.middleware";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  authMiddleware,
  buildServiceProxy(services.patient, "^/", "/api/v1/patients/")
);

export default router;
