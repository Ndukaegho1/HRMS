import { Router } from "express";
import { fileController } from "../controllers/file.controller";
import { uploadMiddleware } from "../middlewares/upload.middleware";

const router = Router();

router.post(
  "/upload",
  uploadMiddleware,
  fileController.uploadPatientFile.bind(fileController)
);

router.get(
  "/patient/:patientId",
  fileController.getFilesByPatientId.bind(fileController)
);

router.get(
  "/consultation/:consultationId",
  fileController.getFilesByConsultationId.bind(fileController)
);

router.get("/visit/:visitId", fileController.getFilesByVisitId.bind(fileController));

router.get("/:id", fileController.getFileById.bind(fileController));

router.delete("/:id", fileController.deleteFile.bind(fileController));

export default router;
