export interface IMedication {
  drugName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

export interface IPrescription {
  hospitalId: string;
  patientId: string;
  consultationId: string;
  doctorId: string;
  issuedAt: Date;
  notes?: string;
  medications: IMedication[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreatePrescriptionDto {
  hospitalId: string;
  patientId: string;
  consultationId: string;
  doctorId: string;
  issuedAt?: Date;
  notes?: string;
  medications: IMedication[];
}

export interface UpdatePrescriptionDto {
  notes?: string;
  medications?: IMedication[];
}
