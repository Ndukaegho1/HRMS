import { Router } from "express";
import { services } from "../config/services";
import { authMiddleware } from "../middlewares/auth.middleware";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  authMiddleware,
  buildServiceProxy(services.prescription, "^/", "/api/v1/prescriptions/")
);

export default router;
