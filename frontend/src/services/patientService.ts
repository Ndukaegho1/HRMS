import { apiClient } from "./apiClient";
import { ApiResponse } from "../types/api";
import { Patient, Visit } from "../types/patient";

export const patientService = {
  createPatient: async (payload: Partial<Patient>) => {
    const response = await apiClient.post<ApiResponse<Patient>>("/patients", payload);
    return response.data.data;
  },

  getPatients: async (hospitalId?: string) => {
    const response = await apiClient.get<ApiResponse<Patient[]>>("/patients", {
      params: { hospitalId }
    });
    return response.data.data;
  },

  getPatientById: async (patientId: string) => {
    const response = await apiClient.get<ApiResponse<Patient>>(`/patients/${patientId}`);
    return response.data.data;
  },

  updatePatient: async (patientId: string, payload: Partial<Patient>) => {
    const response = await apiClient.patch<ApiResponse<Patient>>(
      `/patients/${patientId}`,
      payload
    );
    return response.data.data;
  },

  searchPatients: async (hospitalId: string, q: string) => {
    const response = await apiClient.get<ApiResponse<Patient[]>>("/patients/search", {
      params: { hospitalId, q }
    });
    return response.data.data;
  },

  createVisit: async (payload: Partial<Visit>) => {
    const response = await apiClient.post<ApiResponse<Visit>>("/visits", payload);
    return response.data.data;
  },

  getVisitsByPatientId: async (patientId: string) => {
    const response = await apiClient.get<ApiResponse<Visit[]>>(`/visits/patient/${patientId}`);
    return response.data.data;
  },

  getVisitByConsultationId: async (consultationId: string) => {
    const response = await apiClient.get<ApiResponse<Visit>>(
      `/visits/consultation/${consultationId}`
    );
    return response.data.data;
  },

  updateVisit: async (consultationId: string, payload: Partial<Visit>) => {
    const response = await apiClient.patch<ApiResponse<Visit>>(
      `/visits/consultation/${consultationId}`,
      payload
    );
    return response.data.data;
  },

  list: async (hospitalId?: string) => {
    return patientService.getPatients(hospitalId);
  },

  create: async (payload: Partial<Patient>) => {
    return patientService.createPatient(payload);
  },

  search: async (hospitalId: string, query: string) => {
    return patientService.searchPatients(hospitalId, query);
  },

  getVisits: async (patientId: string) => {
    return patientService.getVisitsByPatientId(patientId);
  }
};
