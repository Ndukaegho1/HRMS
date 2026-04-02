import { create } from "zustand";

interface QueueStore {
  activeDoctorIdFilter: string | null;
  setActiveDoctorIdFilter: (doctorId: string | null) => void;
}

export const useQueueStore = create<QueueStore>((set) => ({
  activeDoctorIdFilter: null,
  setActiveDoctorIdFilter: (activeDoctorIdFilter) => set({ activeDoctorIdFilter })
}));

