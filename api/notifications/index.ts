import { axiosInstance } from '@/services/api/api-service';
import { notificationsQueries } from '../react-query/notifications';
import {
  NotificationFormPayload,
  NotificationsParams,
  Notification as AppNotification,
} from '@/interfaces/notifications';
import { ApiResponse, PaginationResponse } from '@/interfaces';

export const getNotifications = async (
  params?: NotificationsParams,
): Promise<ApiResponse<PaginationResponse<AppNotification>>> => {
  const { data } = await axiosInstance.get(
    notificationsQueries.getNotifications.endpoint,
    {
      params,
    },
  );
  return data;
};

export const createNotification = async (payload: NotificationFormPayload) => {
  const { data } = await axiosInstance.post(
    notificationsQueries.getNotifications.endpoint,
    payload,
  );
  return data;
};

export const getNotificationsById = async (id: string) => {
  const { data } = await axiosInstance.get(
    `${notificationsQueries.getNotifications.endpoint}/${id}`,
  );
  return data;
};

export const updateNotification = async (
  id: string,
  payload: NotificationFormPayload,
) => {
  const { data } = await axiosInstance.patch(
    `${notificationsQueries.getNotifications.endpoint}/${id}`,
    payload,
  );
  return data;
};

export const deleteNotification = async (id: string) => {
  const { data } = await axiosInstance.delete(
    `${notificationsQueries.getNotifications.endpoint}/${id}`,
  );
  return data;
};
