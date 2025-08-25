'use client';

import { useRouter } from 'next/navigation';
import { toast } from '@/components/ui/toast';
import { AddNotificationFormPage } from '../_components/notification-form';
import type { NotificationFormPayload } from '@/interfaces/notifications';
import { useCreateNotification } from '@/hooks/mutations/use-notifications';

export default function AddNotificationPage() {
  const router = useRouter();
  const { mutate: addNotification, isPending } = useCreateNotification({
    onSuccess: () => {
      toast.success('Notification added successfully');
      router.push('/notifications');
    },
    onError: (error: Error) => {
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
