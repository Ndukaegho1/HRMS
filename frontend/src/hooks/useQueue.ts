import { useQuery } from "@tanstack/react-query";
import { queueService } from "../services/queueService";

export function useQueue(filters?: { doctorId?: string; status?: string }) {
  return useQuery({
    queryKey: ["queue", filters],
    queryFn: () => queueService.list(filters)
  });
}

