import { useQuery } from "@tanstack/react-query";
import { consultationService } from "../services/consultationService";

export function useConsultations() {
  return useQuery({
    queryKey: ["consultations"],
    queryFn: () => consultationService.list()
  });
}
