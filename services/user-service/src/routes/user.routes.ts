import { Router } from "express";
import { userController } from "../controllers/user.controller";

const router = Router();

router.post("/", userController.createUser.bind(userController));
router.get("/", userController.getUsers.bind(userController));
router.get("/:userId", userController.getUserById.bind(userController));
router.patch("/:userId", userController.updateUser.bind(userController));
router.patch(
  "/:userId/availability",
  userController.updateAvailability.bind(userController)
);

export default router;
