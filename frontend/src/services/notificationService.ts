import { apiClient } from "./apiClient";

export const notificationService = {
  list: async (recipientUserId?: string) => {
    const response = await apiClient.get("/notifications", {
      params: { recipientUserId }
    });
    return response.data.data;
  },
  markAsRead: async (id: string) => {
    const response = await apiClient.patch(`/notifications/${id}/read`);
    return response.data.data;
  }
};

