export interface QueueEntry {
  _id?: string;
  hospitalId: string;
  patientId: string;
  doctorId?: string;
  departmentId?: string;
  assignedBy: string;
  priority: "low" | "normal" | "urgent";
  status:
    | "waiting"
    | "assigned"
    | "in_consultation"
    | "completed"
    | "cancelled";
  reasonForVisit?: string;
  createdAt?: string;
  updatedAt?: string;
}

