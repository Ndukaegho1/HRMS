import { Router } from "express";
import { services } from "../config/services";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  buildServiceProxy(
    `${services.notification}/api/v1/notifications`,
    "^/api(?:/v1)?/notifications"
  )
);

export default router;
