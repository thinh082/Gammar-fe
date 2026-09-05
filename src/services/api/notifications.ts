import { request } from "./client";

export interface NotificationItem {
  id: number;
  title: string;
  content: string;
  type: string;
  targetUrl?: string;
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

export async function getUserNotifications(userId: number): Promise<NotificationItem[]> {
  return request<NotificationItem[]>(`/api/notifications/users/${userId}`);
}

export async function markNotificationAsRead(userId: number, notificationId: number): Promise<void> {
  return request<void>(`/api/notifications/users/${userId}/${notificationId}/read`, {
    method: "PUT",
  });
}

export async function markAllNotificationsAsRead(userId: number): Promise<void> {
  return request<void>(`/api/notifications/users/${userId}/read-all`, {
    method: "PUT",
  });
}
