import { Router } from "express";
import { services } from "../config/services";
import { authMiddleware } from "../middlewares/auth.middleware";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();
const authProxy = buildServiceProxy(
  services.auth,
  "^/",
  "/api/v1/auth/"
);

router.use("/me", authMiddleware);
router.use("/validate-token", authMiddleware);

router.use("/", authProxy);

export default router;
