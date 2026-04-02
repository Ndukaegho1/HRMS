import { apiClient } from "./apiClient";
import { ApiResponse } from "../types/api";
import { Prescription } from "../types/prescription";

export const prescriptionService = {
  createPrescription: async (payload: Partial<Prescription>) => {
    const response = await apiClient.post<ApiResponse<Prescription>>(
      "/prescriptions",
      payload
    );
    return response.data.data;
  },

  getPrescriptionsByPatientId: async (patientId: string) => {
    const response = await apiClient.get<ApiResponse<Prescription[]>>(
      `/prescriptions/patient/${patientId}`
    );
    return response.data.data;
  },

  getPrescriptionByConsultationId: async (consultationId: string) => {
    const response = await apiClient.get<ApiResponse<Prescription>>(
      `/prescriptions/consultation/${consultationId}`
    );
    return response.data.data;
  },

  updatePrescription: async (id: string, payload: Partial<Prescription>) => {
    const response = await apiClient.patch<ApiResponse<Prescription>>(
      `/prescriptions/${id}`,
      payload
    );
    return response.data.data;
  },

  deletePrescription: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<Prescription>>(
      `/prescriptions/${id}`
    );
    return response.data.data;
  },

  list: async (patientId: string) => {
    const response = await apiClient.get<ApiResponse<Prescription[]>>(
      `/prescriptions/patient/${patientId}`
    );
    return response.data.data;
  },

  create: async (payload: Partial<Prescription>) => {
    const response = await apiClient.post<ApiResponse<Prescription>>(
      "/prescriptions",
      payload
    );
    return response.data.data;
  }
};
