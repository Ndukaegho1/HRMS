import { Router } from "express";
import { services } from "../config/services";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  buildServiceProxy(`${services.patient}/api/v1/visits`, "^/api(?:/v1)?/visits")
);

export default router;
