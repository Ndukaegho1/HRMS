import { apiClient } from "./apiClient";
import { ApiResponse } from "../types/api";
import { QueueEntry } from "../types/queue";

export const queueService = {
  createQueueEntry: async (payload: Partial<QueueEntry>) => {
    const response = await apiClient.post<ApiResponse<QueueEntry>>("/queue", payload);
    return response.data.data;
  },

  getQueue: async (hospitalId?: string, doctorId?: string) => {
    const response = await apiClient.get<ApiResponse<QueueEntry[]>>("/queue", {
      params: { hospitalId, doctorId }
    });
    return response.data.data;
  },

  getQueueEntryById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<QueueEntry>>(`/queue/${id}`);
    return response.data.data;
  },

  assignDoctor: async (id: string, doctorId: string) => {
    const response = await apiClient.patch<ApiResponse<QueueEntry>>(
      `/queue/${id}/assign-doctor`,
      { doctorId }
    );
    return response.data.data;
  },

  updateQueueStatus: async (id: string, status: QueueEntry["status"]) => {
    const response = await apiClient.patch<ApiResponse<QueueEntry>>(
      `/queue/${id}/status`,
      { status }
    );
    return response.data.data;
  },

  removeQueueEntry: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<QueueEntry>>(`/queue/${id}`);
    return response.data.data;
  },

  list: async (filters?: { hospitalId?: string; doctorId?: string; status?: string }) => {
    const response = await apiClient.get<ApiResponse<QueueEntry[]>>("/queue", {
      params: {
        hospitalId: filters?.hospitalId,
        doctorId: filters?.doctorId,
        status: filters?.status
      }
    });
    return response.data.data;
  },

  create: async (payload: Partial<QueueEntry>) => {
    return queueService.createQueueEntry(payload);
  },

  updateStatus: async (id: string, status: QueueEntry["status"]) => {
    const response = await apiClient.patch<ApiResponse<QueueEntry>>(
      `/queue/${id}/status`,
      { status }
    );
    return response.data.data;
  }
};
