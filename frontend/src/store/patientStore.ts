import { create } from "zustand";
import type { Patient } from "../types/patient";

interface PatientStore {
  selectedPatient: Patient | null;
  setSelectedPatient: (patient: Patient | null) => void;
}

export const usePatientStore = create<PatientStore>((set) => ({
  selectedPatient: null,
  setSelectedPatient: (selectedPatient) => set({ selectedPatient })
}));

