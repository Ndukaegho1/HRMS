import { Router } from "express";
import { services } from "../config/services";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  buildServiceProxy(`${services.queue}/api/v1/queue`, "^/api(?:/v1)?/queue")
);

export default router;
