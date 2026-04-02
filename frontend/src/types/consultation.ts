export interface Consultation {
  _id?: string;
  hospitalId: string;
  consultationId: string;
  patientId: string;
  doctorId: string;
  nurseId?: string;
  departmentId?: string;
  queueId?: string;
  status: "waiting" | "in_progress" | "completed" | "cancelled";
  consultationType: "remote" | "onsite";
  startedAt?: string;
  endedAt?: string;
  videoProvider?: "agora" | "twilio";
  videoSessionId?: string;
  summary?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ConsultationNote {
  _id?: string;
  consultationId: string;
  patientId: string;
  doctorId: string;
  noteType: "note" | "diagnosis" | "instruction";
  content: string;
  createdAt?: string;
  updatedAt?: string;
}
