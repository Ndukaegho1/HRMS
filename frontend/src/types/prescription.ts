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
  issuedAt: string;
  notes?: string;
  medications: Medication[];
  createdAt?: string;
  updatedAt?: string;
}
