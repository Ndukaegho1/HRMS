import { Router } from "express";
import { services } from "../config/services";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  buildServiceProxy(
    `${services.consultation}/api/v1/consultations`,
    "^/api(?:/v1)?/consultations"
  )
);

export default router;
