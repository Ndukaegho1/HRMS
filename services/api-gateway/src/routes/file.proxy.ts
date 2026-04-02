import { Router } from "express";
import { services } from "../config/services";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  buildServiceProxy(`${services.file}/api/v1/files`, "^/api(?:/v1)?/files")
);

export default router;
