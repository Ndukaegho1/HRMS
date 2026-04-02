import { Router } from "express";
import { services } from "../config/services";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  buildServiceProxy(
    `${services.prescription}/api/v1/prescriptions`,
    "^/api(?:/v1)?/prescriptions"
  )
);

export default router;
