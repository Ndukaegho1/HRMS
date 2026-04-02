import { Router } from "express";
import { patientController } from "../controllers/patient.controller";

const router = Router();

router.post("/", patientController.createPatient.bind(patientController));
router.get("/", patientController.getPatients.bind(patientController));
router.get("/search", patientController.searchPatients.bind(patientController));
router.get("/:patientId", patientController.getPatientById.bind(patientController));
router.patch("/:patientId", patientController.updatePatient.bind(patientController));

export default router;

