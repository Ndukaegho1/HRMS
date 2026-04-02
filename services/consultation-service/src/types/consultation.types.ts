export type ConsultationStatus =
  | "waiting"
  | "in_progress"
  | "completed"
  | "cancelled";

export type ConsultationType = "remote" | "onsite";
export type VideoProvider = "agora" | "twilio";
export type ConsultationNoteType = "note" | "diagnosis" | "instruction";

export interface IConsultation {
  hospitalId: string;
  consultationId: string;
  patientId: string;
  doctorId: string;
  nurseId?: string;
  departmentId?: string;
  queueId?: string;
  status: ConsultationStatus;
  consultationType: ConsultationType;
  startedAt?: Date;
  endedAt?: Date;
  videoProvider?: VideoProvider;
  videoSessionId?: string;
  summary?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface IConsultationNote {
  consultationId: string;
  patientId: string;
  doctorId: string;
  noteType: ConsultationNoteType;
  content: string;
  createdAt?: Date;
  updatedAt?: Date;
}

