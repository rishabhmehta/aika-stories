import { deleteNotification } from '@/api/notifications';
import { notificationsQueries } from '@/api/notifications/notifications';
import ActionMenu from '@/components/ui/action-menu';
import { toast } from '@/components/ui/toast';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';

export const NotificationsActions = ({
  notificationId,
}: {
  notificationId: string;
}) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { mutate: deleteMutation, isPending: isDeleting } = useMutation({
    mutationFn: () => deleteNotification(notificationId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [notificationsQueries.getNotifications.Key],
      });
      toast.success('Notification deleted successfully');
    },
    onError: (error: Error) => {
      toast.failed(error?.message || 'Failed to delete Notification');
    },
  });

  const menuItems = [
    {
      id: 1,
      label: 'Edit',
      onClick: () => {
        router.push(`/notifications/edit-notifications?id=${notificationId}`);
      },
      tooltip: 'Edit Notification',
      disabled: isDeleting,
    },
    {
      id: 2,
      label: <span className="text-failed">Delete</span>,
      onClick: () => deleteMutation(),
      tooltip: 'Delete',
      disabled: isDeleting,
    },
  ];

  return <ActionMenu items={menuItems} alignment="horizontal" />;
};
