import { create } from "zustand";
import type { Consultation } from "../types/consultation";

interface ConsultationStore {
  activeConsultation: Consultation | null;
  setActiveConsultation: (consultation: Consultation | null) => void;
}

export const useConsultationStore = create<ConsultationStore>((set) => ({
  activeConsultation: null,
  setActiveConsultation: (activeConsultation) => set({ activeConsultation })
}));

