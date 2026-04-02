import { Router } from "express";
import { queueController } from "../controllers/queue.controller";

const router = Router();

router.post("/", queueController.createQueueEntry.bind(queueController));
router.get("/", queueController.getQueue.bind(queueController));
router.get("/:id", queueController.getQueueEntryById.bind(queueController));

router.patch("/:id/assign-doctor", queueController.assignDoctor.bind(queueController));

router.patch("/:id/status", queueController.updateQueueStatus.bind(queueController));

router.delete("/:id", queueController.removeQueueEntry.bind(queueController));

export default router;
