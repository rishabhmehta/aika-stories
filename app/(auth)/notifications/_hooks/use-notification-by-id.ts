import { useQuery } from '@tanstack/react-query';
import { getNotificationsById } from '@/api/notifications';

export const useNotificationById = (id?: string, enabled: boolean = true) => {
  return useQuery({
    queryKey: ['notifications', id],
    queryFn: () => getNotificationsById(id as string),
    enabled: enabled && !!id,
  });
};

export default useNotificationById;
