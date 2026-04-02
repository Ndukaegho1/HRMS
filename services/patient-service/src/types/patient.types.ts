export type Gender = "male" | "female" | "other";
export type VisitStatus = "pending" | "completed";

export interface IPatient {
  hospitalId: string;
  patientId: string;
  fullName: string;
  dateOfBirth?: Date;
  age?: number;
  gender: Gender;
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

export interface IVisitVitals {
  temperature?: number;
  bloodPressure?: string;
  heartRate?: number;
  oxygenSaturation?: number;
  respiratoryRate?: number;
  weight?: number;
  height?: number;
}

export interface IVisit {
  hospitalId: string;
  patientId: string;
  consultationId: string;
  doctorId?: string;
  nurseId?: string;
  visitDate: Date;
  symptoms: string[];
  diagnosis?: string;
  notes?: string;
  vitals?: IVisitVitals;
  status: VisitStatus;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreatePatientDto {
  hospitalId: string;
  fullName: string;
  gender: Gender;
  phoneNumber?: string;
  address?: string;
  age?: number;
  dateOfBirth?: Date;
  createdBy: string;
}

export interface UpdatePatientDto {
  fullName?: string;
  phoneNumber?: string;
  address?: string;
  maritalStatus?: string;
  bloodGroup?: string;
  genotype?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  allergies?: string[];
  chronicConditions?: string[];
}

