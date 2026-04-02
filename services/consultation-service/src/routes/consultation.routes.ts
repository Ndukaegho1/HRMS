import { Router } from "express";
import { consultationController } from "../controllers/consultation.controller";

const router = Router();

router.post(
  "/",
  consultationController.createConsultation.bind(consultationController)
);
router.get("/", consultationController.getConsultations.bind(consultationController));
router.get(
  "/:consultationId",
  consultationController.getConsultationById.bind(consultationController)
);

router.patch(
  "/:consultationId/start",
  consultationController.startConsultation.bind(consultationController)
);

router.patch(
  "/:consultationId/end",
  consultationController.endConsultation.bind(consultationController)
);

router.patch(
  "/:consultationId/status",
  consultationController.updateConsultationStatus.bind(consultationController)
);

router.patch(
  "/:consultationId/summary",
  consultationController.updateConsultationSummary.bind(consultationController)
);

router.post(
  "/notes",
  consultationController.createConsultationNote.bind(consultationController)
);

router.get(
  "/:consultationId/notes",
  consultationController.getConsultationNotes.bind(consultationController)
);

export default router;
