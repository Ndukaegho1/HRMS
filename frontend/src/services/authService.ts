import { apiClient } from "./apiClient";
import { ApiResponse } from "../types/api";
import {
  CurrentUser,
  LoginPayload,
  LoginResponseData,
  UserRole
} from "../types/auth";

type ForgotPasswordInput = string | { email: string };
type ResetPasswordInput =
  | { token: string; newPassword: string }
  | { email?: string; token: string; newPassword: string };

export const authService = {
  register: async (payload: {
    userId: string;
    email: string;
    password: string;
    role: UserRole;
  }) => {
    const response = await apiClient.post<ApiResponse<unknown>>("/auth/register", payload);
    return response.data;
  },

  login: async (payload: LoginPayload) => {
    const response = await apiClient.post<ApiResponse<LoginResponseData>>(
      "/auth/login",
      payload
    );
    return response.data.data;
  },

  me: async () => {
    const response = await apiClient.get<ApiResponse<CurrentUser>>("/auth/me");
    return response.data.data;
  },

  forgotPassword: async (input: ForgotPasswordInput) => {
    const email = typeof input === "string" ? input : input.email;
    const response = await apiClient.post<ApiResponse<unknown>>("/auth/forgot-password", {
      email
    });
    return response.data;
  },

  resetPassword: async (input: ResetPasswordInput | string, newPassword?: string) => {
    const payload =
      typeof input === "string"
        ? { token: input, newPassword: newPassword ?? "" }
        : {
            token: input.token,
            newPassword: input.newPassword
          };

    const response = await apiClient.post<ApiResponse<unknown>>(
      "/auth/reset-password",
      payload
    );
    return response.data;
  }
};
