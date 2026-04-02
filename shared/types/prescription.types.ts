export interface Medication {
  drugName: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions?: string;
}

export interface Prescription {
  _id?: string;
  hospitalId: string;
  patientId: string;
  consultationId: string;
  doctorId: string;
  issuedAt: Date;
  notes?: string;
  medications: Medication[];
  createdAt?: Date;
  updatedAt?: Date;
}

export interface CreatePrescriptionDto {
  hospitalId: string;
  patientId: string;
  consultationId: string;
  doctorId: string;
  notes?: string;
  medications: Medication[];
}

