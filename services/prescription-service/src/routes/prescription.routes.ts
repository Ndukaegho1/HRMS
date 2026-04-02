import { Router } from "express";
import { prescriptionController } from "../controllers/prescription.controller";

const router = Router();

router.post(
  "/",
  prescriptionController.createPrescription.bind(prescriptionController)
);

router.get(
  "/patient/:patientId",
  prescriptionController.getPrescriptionsByPatientId.bind(prescriptionController)
);

router.get(
  "/consultation/:consultationId",
  prescriptionController.getPrescriptionByConsultationId.bind(prescriptionController)
);

router.patch("/:id", prescriptionController.updatePrescription.bind(prescriptionController));

router.delete("/:id", prescriptionController.deletePrescription.bind(prescriptionController));

export default router;
