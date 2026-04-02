import { apiClient } from "./apiClient";
import { ApiResponse } from "../types/api";
import { Department } from "../types/user";

export const departmentService = {
  createDepartment: async (payload: Partial<Department>) => {
    const response = await apiClient.post<ApiResponse<Department>>("/departments", payload);
    return response.data.data;
  },

  getDepartments: async (hospitalId: string) => {
    const response = await apiClient.get<ApiResponse<Department[]>>("/departments", {
      params: { hospitalId }
    });
    return response.data.data;
  },

  updateDepartment: async (id: string, payload: Partial<Department>) => {
    const response = await apiClient.patch<ApiResponse<Department>>(
      `/departments/${id}`,
      payload
    );
    return response.data.data;
  },

  deleteDepartment: async (id: string) => {
    const response = await apiClient.delete<ApiResponse<Department>>(`/departments/${id}`);
    return response.data.data;
  }
};

