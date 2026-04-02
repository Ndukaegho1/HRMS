import { apiClient } from "./apiClient";
import { ApiResponse } from "../types/api";
import { FileCategory, PatientFile } from "../types/file";

export const fileService = {
  uploadPatientFile: async (payload: {
    file: File;
    hospitalId: string;
    patientId: string;
    consultationId?: string;
    uploadedBy: string;
    fileCategory: FileCategory;
  }) => {
    const formData = new FormData();
    formData.append("file", payload.file);
    formData.append("hospitalId", payload.hospitalId);
    formData.append("patientId", payload.patientId);
    if (payload.consultationId) {
      formData.append("consultationId", payload.consultationId);
    }
    formData.append("uploadedBy", payload.uploadedBy);
    formData.append("fileCategory", payload.fileCategory);

    const response = await apiClient.post<ApiResponse<PatientFile>>("/files/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });

    return response.data.data;
  },

  getFilesByPatientId: async (patientId: string) => {
    const response = await apiClient.get<ApiResponse<PatientFile[]>>(
      `/files/patient/${patientId}`
    );
    return response.data.data;
  },

  getFilesByConsultationId: async (consultationId: string) => {
    const response = await apiClient.get<ApiResponse<PatientFile[]>>(
      `/files/consultation/${consultationId}`
    );
    return response.data.data;
  },

  getFileById: async (id: string) => {
    const response = await apiClient.get<ApiResponse<PatientFile>>(`/files/${id}`);
    return response.data.data;
  },

  deleteFile: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<PatientFile>>(`/files/${id}`);
    return response.data.data;
  },

  list: async (patientId: string) => {
    const response = await apiClient.get<ApiResponse<PatientFile[]>>(
      `/files/patient/${patientId}`
    );
    return response.data.data;
  },

  create: async (payload: {
    file: File;
    hospitalId: string;
    patientId: string;
    consultationId?: string;
    uploadedBy: string;
    fileCategory: FileCategory;
  }) => {
    const formData = new FormData();
    formData.append("file", payload.file);
    formData.append("hospitalId", payload.hospitalId);
    formData.append("patientId", payload.patientId);
    if (payload.consultationId) {
      formData.append("consultationId", payload.consultationId);
    }
    formData.append("uploadedBy", payload.uploadedBy);
    formData.append("fileCategory", payload.fileCategory);

    const response = await apiClient.post<ApiResponse<PatientFile>>("/files/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });
    return response.data.data;
  }
};
