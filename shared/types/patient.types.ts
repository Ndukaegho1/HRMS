export interface Patient {
  _id?: string;
  hospitalId: string;
  patientId: string;
  fullName: string;
  dateOfBirth?: Date;
  age?: number;
  gender: "male" | "female" | "other";
  phoneNumber?: string;
  address?: string;
  maritalStatus?: string;
  bloodGroup?: string;
  genotype?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  allergies?: string[];
  chronicConditions?: string[];
  createdBy: string;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface VisitVitals {
  temperature?: number;
  bloodPressure?: string;
  heartRate?: number;
  oxygenSaturation?: number;
  respiratoryRate?: number;
  weight?: number;
  height?: number;
}

export interface Visit {
  _id?: string;
  hospitalId: string;
  patientId: string;
  consultationId: string;
  doctorId?: string;
  nurseId?: string;
  visitDate: Date;
  symptoms: string[];
  diagnosis?: string;
  notes?: string;
  vitals?: VisitVitals;
  status: "pending" | "completed";
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreatePatientDto {
  hospitalId: string;
  fullName: string;
  gender: "male" | "female" | "other";
  phoneNumber?: string;
  age?: number;
  createdBy: string;
}

export interface UpdatePatientDto {
  fullName?: string;
  phoneNumber?: string;
  address?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  allergies?: string[];
  chronicConditions?: string[];
}

