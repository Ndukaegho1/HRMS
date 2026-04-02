import { Router } from "express";
import { services } from "../config/services";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  buildServiceProxy(`${services.auth}/api/v1/auth`, "^/api(?:/v1)?/auth")
);

export default router;
