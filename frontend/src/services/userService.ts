import { apiClient } from "./apiClient";
import { ApiResponse } from "../types/api";
import { User } from "../types/user";

export const userService = {
  createUser: async (payload: Partial<User>) => {
    const response = await apiClient.post<ApiResponse<User>>("/users", payload);
    return response.data.data;
  },

  getUsers: async (hospitalId: string, role?: "admin" | "doctor" | "nurse") => {
    const response = await apiClient.get<ApiResponse<User[]>>("/users", {
      params: { hospitalId, role }
    });
    return response.data.data;
  },

  getUserById: async (userId: string) => {
    const response = await apiClient.get<ApiResponse<User>>(`/users/${userId}`);
    return response.data.data;
  },

  updateUser: async (userId: string, payload: Partial<User>) => {
    const response = await apiClient.patch<ApiResponse<User>>(`/users/${userId}`, payload);
    return response.data.data;
  },

  updateAvailability: async (userId: string, isOnline: boolean) => {
    const response = await apiClient.patch<ApiResponse<User>>(
      `/users/${userId}/availability`,
      { isOnline }
    );
    return response.data.data;
  },

  list: async (hospitalId: string, role?: "admin" | "doctor" | "nurse") => {
    return userService.getUsers(hospitalId, role);
  },

  create: async (payload: Partial<User>) => {
    return userService.createUser(payload);
  }
};
