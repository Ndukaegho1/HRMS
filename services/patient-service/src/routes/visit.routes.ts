import { Router } from "express";
import { visitController } from "../controllers/visit.controller";

const router = Router();

router.post("/", visitController.createVisit.bind(visitController));
router.get(
  "/patient/:patientId",
  visitController.getVisitsByPatientId.bind(visitController)
);
router.get(
  "/consultation/:consultationId",
  visitController.getVisitByConsultationId.bind(visitController)
);
router.patch(
  "/consultation/:consultationId",
  visitController.updateVisit.bind(visitController)
);

export default router;

