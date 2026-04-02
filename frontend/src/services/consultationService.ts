import { apiClient } from "./apiClient";
import { ApiResponse } from "../types/api";
import { Consultation, ConsultationNote } from "../types/consultation";

export const consultationService = {
  createConsultation: async (payload: Partial<Consultation>) => {
    const response = await apiClient.post<ApiResponse<Consultation>>(
      "/consultations",
      payload
    );
    return response.data.data;
  },

  getConsultations: async (hospitalId?: string, doctorId?: string) => {
    const response = await apiClient.get<ApiResponse<Consultation[]>>("/consultations", {
      params: { hospitalId, doctorId }
    });
    return response.data.data;
  },

  getConsultationById: async (consultationId: string) => {
    const response = await apiClient.get<ApiResponse<Consultation>>(
      `/consultations/${consultationId}`
    );
    return response.data.data;
  },

  startConsultation: async (
    consultationId: string,
    payload?: {
      startedAt?: string;
      videoProvider?: "agora" | "twilio";
      videoSessionId?: string;
    }
  ) => {
    const response = await apiClient.patch<ApiResponse<Consultation>>(
      `/consultations/${consultationId}/start`,
      payload || {}
    );
    return response.data.data;
  },

  endConsultation: async (
    consultationId: string,
    payload?: {
      endedAt?: string;
      summary?: string;
    }
  ) => {
    const response = await apiClient.patch<ApiResponse<Consultation>>(
      `/consultations/${consultationId}/end`,
      payload || {}
    );
    return response.data.data;
  },

  updateConsultationStatus: async (
    consultationId: string,
    status: Consultation["status"]
  ) => {
    const response = await apiClient.patch<ApiResponse<Consultation>>(
      `/consultations/${consultationId}/status`,
      { status }
    );
    return response.data.data;
  },

  updateConsultationSummary: async (consultationId: string, summary: string) => {
    const response = await apiClient.patch<ApiResponse<Consultation>>(
      `/consultations/${consultationId}/summary`,
      { summary }
    );
    return response.data.data;
  },

  createConsultationNote: async (payload: Partial<ConsultationNote>) => {
    const response = await apiClient.post<ApiResponse<ConsultationNote>>(
      "/consultations/notes",
      payload
    );
    return response.data.data;
  },

  getConsultationNotes: async (consultationId: string) => {
    const response = await apiClient.get<ApiResponse<ConsultationNote[]>>(
      `/consultations/${consultationId}/notes`
    );
    return response.data.data;
  },

  list: async (hospitalId?: string, doctorId?: string) => {
    return consultationService.getConsultations(hospitalId, doctorId);
  },

  create: async (payload: Partial<Consultation>) => {
    return consultationService.createConsultation(payload);
  },

  start: async (id: string) => {
    return consultationService.startConsultation(id);
  },

  end: async (id: string) => {
    return consultationService.endConsultation(id);
  },

  addNote: async (consultationId: string, payload: Partial<ConsultationNote>) => {
    const notePayload: Partial<ConsultationNote> = {
      ...payload,
      consultationId: payload.consultationId ?? consultationId
    };

    const response = await apiClient.post<ApiResponse<ConsultationNote>>(
      "/consultations/notes",
      notePayload
    );
    return response.data.data;
  }
};
