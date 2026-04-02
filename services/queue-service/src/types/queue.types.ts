export type QueuePriority = "low" | "normal" | "urgent";

export type QueueStatus =
  | "waiting"
  | "assigned"
  | "in_consultation"
  | "completed"
  | "cancelled";

export interface IQueueEntry {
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
  doctorId?: string;
  departmentId?: string;
  assignedBy: string;
  priority?: QueuePriority;
  reasonForVisit?: string;
}

export interface AssignDoctorDto {
  doctorId: string;
}

export interface UpdateQueueStatusDto {
  status: QueueStatus;
}
