'use client';

import { useRouter } from 'next/navigation';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from '@/components/ui/toast';
import { AddNotificationFormPage } from '../_components/notification-form';
import type { NotificationFormPayload } from '@/interfaces/notifications';
import { createNotification } from '@/api/notifications';

export default function AddNotificationPage() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: addNotification, isPending } = useMutation<
    void,
    Error,
    NotificationFormPayload
  >({
    mutationKey: [],
    mutationFn: async (payload) => {
      return await createNotification(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [] });
      toast.success('Notification added successfully');
      router.push('/notifications');
    },
    onError: (error) => {
      toast.failed(error?.message ?? 'Failed to add notification');
    },
  });

  const onFormSubmit = (data: NotificationFormPayload) => {
    addNotification(data);
  };

  return (
    <AddNotificationFormPage
      onFormSubmit={onFormSubmit}
      isSubmitting={isPending}
      mode="add"
    />
  );
}
