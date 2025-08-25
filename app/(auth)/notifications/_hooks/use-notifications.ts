import { useQuery } from '@tanstack/react-query';
import { getNotifications } from '@/api/notifications';
import { notificationsQueries } from '@/api/notifications/notifications';

type Filters = Record<string, unknown>;

export const useNotifications = (filters: Filters, enabled: boolean = true) => {
  return useQuery({
    queryKey: [notificationsQueries.notifications.Key, filters],
    queryFn: () => getNotifications(filters),
    enabled,
  });
};

export default useNotifications;
