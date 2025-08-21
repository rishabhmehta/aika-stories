'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from '@/components/ui/toast';
import { AddNotificationFormPage } from '../_components/notification-form';
import { NotificationFormPayload } from '@/interfaces/notifications';
import { getNotificationsById, updateNotification } from '@/api/notifications';

export default function EditNotificationPage() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const queryClient = useQueryClient();

  const notificationId = searchParams.get('id');

  const { data: notificationData, isLoading } = useQuery({
    queryKey: ['notifications', notificationId],
    queryFn: () => getNotificationsById(notificationId as string),
    enabled: !!notificationId,
  });

  const rawNotification = notificationData?.data;

  const formattedNotification = rawNotification
    ? {
        ...rawNotification,
        ...(rawNotification.scheduledAt && {
          scheduleDate: new Date(rawNotification.scheduledAt),
          scheduleTimeHour: new Date(rawNotification.scheduledAt)
            .toLocaleTimeString('en-US', { hour: '2-digit', hour12: true })
            .split(':')[0],
          scheduleTimeMinute: new Date(rawNotification.scheduledAt)
            .toLocaleTimeString('en-US', { minute: '2-digit' })
            .split(' ')[0],
          scheduleTimePeriod: new Date(rawNotification.scheduledAt)
            .toLocaleTimeString('en-US', { hour12: true })
            .slice(-2),
        }),
      }
    : undefined;

  const { mutate: updateNotificationMutation, isPending: isUpdating } =
    useMutation({
      mutationFn: (data: NotificationFormPayload) =>
        updateNotification(notificationId as string, data),
      onSuccess: () => {
        toast.success('Notification updated successfully');
        router.push('/notifications');
        queryClient.invalidateQueries({ queryKey: ['notifications'] });
        queryClient.invalidateQueries({
          queryKey: ['notifications', notificationId],
        });
      },
      onError: (error: Error) => {
        toast.failed(error.message ?? 'Failed to update notification');
      },
    });

  const onFormSubmit = (data: NotificationFormPayload) => {
    updateNotificationMutation(data);
  };

  if (isLoading) {
    return <div className="p-6">Loading notification data...</div>;
  }

  return (
    <AddNotificationFormPage
      key={`notification-${notificationId}`}
      mode="edit"
      defaultValues={formattedNotification}
      onFormSubmit={onFormSubmit}
      isSubmitting={isUpdating}
    />
  );
}
