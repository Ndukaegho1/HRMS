import type { ConsultationStatus } from "../constants/consultationStatus";

export interface Consultation {
  _id?: string;
  hospitalId: string;
  consultationId: string;
  patientId: string;
  doctorId: string;
  nurseId?: string;
  departmentId?: string;
  queueId?: string;
  status: ConsultationStatus;
  consultationType: "remote" | "onsite";
  startedAt?: Date;
  endedAt?: Date;
  videoProvider?: "agora" | "twilio";
  videoSessionId?: string;
  summary?: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface ConsultationNote {
  _id?: string;
  consultationId: string;
  patientId: string;
  doctorId: string;
  noteType: "note" | "diagnosis" | "instruction";
  content: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreateConsultationDto {
  hospitalId: string;
  consultationId: string;
  patientId: string;
  doctorId: string;
  nurseId?: string;
  queueId?: string;
  consultationType: "remote" | "onsite";
}

