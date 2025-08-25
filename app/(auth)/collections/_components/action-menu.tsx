import ActionMenu from '@/components/ui/action-menu';
import { toast } from '@/components/ui/toast';
import { useDeleteCollection } from '@/hooks/mutations/use-collections';
import { useRouter } from 'next/navigation';

export const CollectionActions = ({
  collectionId,
}: {
  collectionId: string;
  currentStatus: string;
}) => {
  const router = useRouter();

  const { mutate: deleteMutation } = useDeleteCollection(collectionId, {
    onSuccess: () => {
      toast.success('Collection deleted successfully');
    },
    onError: (error: Error) => {
      toast.failed(error?.message || 'Failed to delete collection');
    },
  });

  const menuItems = [
    {
      id: 1,
      label: 'Edit',
      onClick: () => {
        router.push(`/collections/edit-collection?id=${collectionId}`);
      },
    },
    {
      id: 2,
      label: <span className="text-failed">Delete</span>,
      onClick: () => deleteMutation(),
    },
  ];

  return <ActionMenu items={menuItems} alignment="horizontal" />;
};
