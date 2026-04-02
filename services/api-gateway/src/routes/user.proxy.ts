import { Router } from "express";
import { services } from "../config/services";
import { buildServiceProxy } from "../utils/createProxy";

const router = Router();

router.use(
  "/",
  buildServiceProxy(`${services.user}/api/v1/users`, "^/api(?:/v1)?/users")
);

export default router;
