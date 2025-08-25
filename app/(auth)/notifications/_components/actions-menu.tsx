import ActionMenu from '@/components/ui/action-menu';
import { toast } from '@/components/ui/toast';
import { useDeleteNotification } from '@/hooks/mutations/use-notifications';
import { useRouter } from 'next/navigation';

export const NotificationsActions = ({
  notificationId,
}: {
  notificationId: string;
}) => {
  const router = useRouter();
  const { mutate: deleteMutation, isPending: isDeleting } =
    useDeleteNotification(notificationId, {
      onSuccess: () => {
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
