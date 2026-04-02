import { Router } from "express";
import { departmentController } from "../controllers/department.controller";

const router = Router();

router.post("/", departmentController.createDepartment.bind(departmentController));
router.get("/", departmentController.getDepartments.bind(departmentController));
router.patch("/:id", departmentController.updateDepartment.bind(departmentController));
router.delete("/:id", departmentController.deleteDepartment.bind(departmentController));

export default router;

