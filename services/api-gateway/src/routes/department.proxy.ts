import { Router } from "express";
import { services } from "../config/services";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  buildServiceProxy(`${services.user}/api/v1/departments`, "^/api(?:/v1)?/departments")
);

export default router;

