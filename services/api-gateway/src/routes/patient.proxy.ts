import { Router } from "express";
import { services } from "../config/services";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  buildServiceProxy(`${services.patient}/api/v1/patients`, "^/api(?:/v1)?/patients")
);

export default router;
