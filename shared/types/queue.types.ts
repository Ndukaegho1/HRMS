import type { QueuePriority, QueueStatus } from "../constants/queueStatus";

export interface QueueEntry {
  _id?: string;
  hospitalId: string;
  patientId: string;
  doctorId?: string;
  departmentId?: string;
  assignedBy: string;
  priority: QueuePriority;
  status: QueueStatus;
  reasonForVisit?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateQueueEntryDto {
  hospitalId: string;
  patientId: string;
  assignedBy: string;
  doctorId?: string;
  departmentId?: string;
  reasonForVisit?: string;
  priority?: QueuePriority;
}

