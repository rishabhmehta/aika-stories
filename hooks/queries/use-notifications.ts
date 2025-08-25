import { useQuery } from '@tanstack/react-query';
import { getNotifications, getNotificationsById } from '@/api/notifications';
import { notificationsQueries } from '@/api/notifications/notifications';

type Filters = Record<string, unknown>;

export const useNotifications = (filters: Filters, enabled: boolean = true) => {
  return useQuery({
    queryKey: [...notificationsQueries.notifications.Key, filters],
    queryFn: () => getNotifications(filters),
    enabled,
  });
};

export const useNotificationById = (id?: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: [...notificationsQueries.notificationById(id as string).Key],
    queryFn: () => getNotificationsById(id as string),
    enabled: enabled && !!id,
  });
};

export default useNotifications;
