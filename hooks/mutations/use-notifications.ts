'use client';

import {
  useMutation,
  useQueryClient,
  type UseMutationOptions,
} from '@tanstack/react-query';
import {
  createNotification,
  deleteNotification,
  updateNotification,
} from '@/api/notifications';
import { notificationsQueries } from '@/api/notifications/notifications';
import type { NotificationFormPayload } from '@/interfaces/notifications';

export function useCreateNotification(
  options?: UseMutationOptions<
    unknown,
    Error,
    NotificationFormPayload,
    unknown
  >,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationKey: [notificationsQueries.notifications.Key],
    mutationFn: (payload: NotificationFormPayload) =>
      createNotification(payload),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({
        queryKey: [notificationsQueries.notifications.Key],
      });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useUpdateNotification(
  id: string,
  options?: UseMutationOptions<
    unknown,
    Error,
    NotificationFormPayload,
    unknown
  >,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationKey: [notificationsQueries.notificationById(id).Key, id],
    mutationFn: (payload: NotificationFormPayload) =>
      updateNotification(id, payload),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({
        queryKey: [notificationsQueries.notifications.Key],
      });
      qc.invalidateQueries({
        queryKey: [notificationsQueries.notificationById(id).Key, id],
      });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}

export function useDeleteNotification(
  id: string,
  options?: UseMutationOptions<unknown, Error, void, unknown>,
) {
  const qc = useQueryClient();
  const { onSuccess, ...rest } = options || {};
  return useMutation({
    mutationFn: () => deleteNotification(id),
    onSuccess: (data, variables, context) => {
      qc.invalidateQueries({
        queryKey: [notificationsQueries.notifications.Key],
      });
      onSuccess?.(data, variables, context);
    },
    ...rest,
  });
}
